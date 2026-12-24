/**
 * Placement attempts, lesson quiz results and tier checkpoint results.
 *
 * Quiz results are keyed `${lessonPath}#${quizId}`, where quizId is an 8-hex
 * FNV-1a hash of the question texts (quizIdFromQuestions), so a lesson with
 * two quizzes keeps both. lessonPath is always a canonical lesson path
 * (canonicalLessonPath), so a stored or imported result never holds another
 * kind of link.
 *
 * The quiz map is bounded: editing a quiz's questions gives it a new quizId and
 * leaves the old result behind, so only the newest QUIZ_RESULTS_PER_LESSON_MAX
 * results per lesson and the newest QUIZ_RESULTS_MAX overall are kept (by
 * lastAt). recordQuizResult and mergeAssessmentData both apply it, so neither
 * stale results nor an import can fill the record up.
 *
 * A result also holds the latest attempt's score per lesson objective, as
 * [correct, total] pairs: spelled out as objects they would take the full
 * record past its limit. Results saved before that have no such field.
 *
 * Missed questions are kept beside the quiz results, per lesson and question
 * id (quizQuestionId, a hash of the question's text), not inside a result: an
 * edit to one question gives the quiz a new quizId, but the learner's other
 * missed questions are still on the page. A question leaves the list after a
 * right answer on two different local days. It then stays as a cleared entry,
 * so that merging an older backup cannot bring it back; cleared entries are
 * the first to go when MISSED_QUESTIONS_MAX is reached.
 *
 * A tier checkpoint (a mixed quiz over every module of a tier) keeps one result
 * per tier: the latest score, the best one, and the latest attempt's
 * [correct, total] per lesson, from which the module scores are added up.
 */
import { isRouteId, type RouteId } from '@/lib/learning-route-state';

import { ASSESSMENTS_KEY, fnv1a32Hex } from '../keys';
import {
  defineRecord,
  isFiniteNumber,
  isNonEmptyString,
  isNonNegativeInteger,
  isPlainObject,
  isTimestamp,
  recordOf,
  timestampOr,
  type WriteOutcome,
} from '../record';
import { startOfLocalDay } from '../time';
import { canonicalLessonPath } from './lessons';

/** Room for every cap below reached at once, the four checkpoint results included. */
export const ASSESSMENTS_MAX_CHARS = 220_000;
export const PLACEMENT_MAX_ATTEMPTS = 10;
/** Quiz results kept per lesson, newest first: a lesson has at most two quizzes, plus one left by an edit. */
export const QUIZ_RESULTS_PER_LESSON_MAX = 3;
/** Quiz results kept in all, newest first. The curriculum has fewer quizzes than this. */
export const QUIZ_RESULTS_MAX = 400;
/** Missed questions kept in all, cleared ones included. With every other cap reached, the record still fits its limit. */
export const MISSED_QUESTIONS_MAX = 500;
/** The highest objective number a result keeps a score for. Lessons list at most five objectives. */
export const QUIZ_OBJECTIVE_MAX = 6;
const PLACEMENT_MAX_RESPONSES = 100;
/** Lessons a checkpoint result keeps a score for; the largest checkpoint asks fewer questions than this. */
export const CHECKPOINT_LESSONS_MAX = 40;

export interface PlacementResponse {
  questionId: string;
  optionId: string;
}

export interface PlacementCategoryResult {
  id: string;
  /** Fraction correct, from 0 to 1. */
  percent: number;
}

export interface PlacementAttempt {
  assessmentVersion: string;
  scoringVersion: string;
  responses: PlacementResponse[];
  /** Recommended curriculum tier, 1 to 4. */
  tier: number;
  routeId: RouteId;
  /** Overall fraction correct, from 0 to 1 (PlacementResults.overallPercent). */
  percent: number;
  categories: PlacementCategoryResult[];
  /** Epoch ms. */
  completedAt: number;
}

/** Lesson objective number, from 1 -> [questions answered correctly, questions asked]. */
export type ObjectiveScores = Record<string, [correct: number, total: number]>;

export interface QuizResult {
  lessonPath: string;
  /** Best number of correct answers. */
  best: number;
  /** Correct answers in the latest attempt. */
  last: number;
  /** Questions in the quiz. */
  total: number;
  attempts: number;
  /** Epoch ms of the latest attempt. */
  lastAt: number;
  /** The latest attempt per lesson objective. Absent in older results, and when no question names an objective. */
  objectives?: ObjectiveScores;
}

/** A quiz question the learner got wrong. All times are epoch ms. */
export interface MissedQuestion {
  /** The latest wrong answer. */
  missedAt: number;
  /** The first right answer since then. */
  correctAt?: number;
  /** The right answer on a later day that took the question off the list. */
  clearedAt?: number;
}

/** Lesson path -> question id (quizQuestionId) -> entry. */
export type MissedQuestions = Record<string, Record<string, MissedQuestion>>;

/** The result of one tier's checkpoint. */
export interface CheckpointResult {
  /** Best number of correct answers. */
  best: number;
  /** Correct answers in the latest attempt. */
  last: number;
  /** Questions in the latest attempt. */
  total: number;
  attempts: number;
  /** Epoch ms of the latest attempt. */
  lastAt: number;
  /** Lesson path -> [correct, asked] in the latest attempt. */
  lessons: Record<string, [correct: number, total: number]>;
}

export interface AssessmentData {
  /** Newest first, at most PLACEMENT_MAX_ATTEMPTS. */
  placement: PlacementAttempt[];
  /** Keyed `${lessonPath}#${quizId}`. */
  quizzes: Record<string, QuizResult>;
  /** Absent in records saved before missed questions were kept, and while there are none. */
  missed?: MissedQuestions;
  /** Tier number, '1' to '4' -> its checkpoint result. Absent in older records, and until a checkpoint is finished. */
  checkpoints?: Record<string, CheckpointResult>;
}

const EMPTY_ASSESSMENTS: AssessmentData = Object.freeze({
  placement: Object.freeze([]) as unknown as PlacementAttempt[],
  quizzes: Object.freeze({}) as Record<string, QuizResult>,
});

function isFraction(value: unknown): value is number {
  return isFiniteNumber(value) && value >= 0 && value <= 1;
}

function parseResponses(value: unknown): PlacementResponse[] {
  if (!Array.isArray(value)) return [];
  const responses: PlacementResponse[] = [];
  for (const item of value) {
    if (!isPlainObject(item) || !isNonEmptyString(item.questionId) || !isNonEmptyString(item.optionId)) continue;
    responses.push({ questionId: item.questionId, optionId: item.optionId });
    if (responses.length === PLACEMENT_MAX_RESPONSES) break;
  }
  return responses;
}

function parseCategories(value: unknown): PlacementCategoryResult[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is Record<string, unknown> => isPlainObject(item) && isNonEmptyString(item.id) && isFraction(item.percent))
    .map((item) => ({ id: item.id as string, percent: item.percent as number }));
}

export function parsePlacementAttempt(value: unknown): PlacementAttempt | null {
  if (!isPlainObject(value)) return null;
  if (!isNonEmptyString(value.assessmentVersion) || !isNonEmptyString(value.scoringVersion)) return null;
  if (!isNonNegativeInteger(value.tier) || value.tier < 1 || value.tier > 4) return null;
  if (!isRouteId(value.routeId) || !isFraction(value.percent)) return null;
  if (!isTimestamp(value.completedAt)) return null;
  return {
    assessmentVersion: value.assessmentVersion,
    scoringVersion: value.scoringVersion,
    responses: parseResponses(value.responses),
    tier: value.tier,
    routeId: value.routeId,
    percent: value.percent,
    categories: parseCategories(value.categories),
    completedAt: value.completedAt,
  };
}

/** A [correct, total] pair with at least one question. */
function parseScore(value: unknown): [number, number] | null {
  if (!Array.isArray(value) || value.length !== 2) return null;
  const [correct, total] = value as unknown[];
  if (!isNonNegativeInteger(correct) || !isNonNegativeInteger(total) || total === 0 || correct > total) return null;
  return [correct, total];
}

function parseObjectiveScore(value: unknown, objective: string): [number, number] | null {
  const number = Number(objective);
  if (String(number) !== objective || !Number.isInteger(number) || number < 1 || number > QUIZ_OBJECTIVE_MAX) return null;
  return parseScore(value);
}

/** `result` with the scores that are well formed, or without the field when there are none. */
function withObjectives(result: QuizResult, objectives: unknown): QuizResult {
  const scores: ObjectiveScores = recordOf(objectives, parseObjectiveScore);
  return Object.keys(scores).length > 0 ? { ...result, objectives: scores } : result;
}

function parseQuizResult(value: unknown, key: string): QuizResult | null {
  if (!isPlainObject(value) || !isNonEmptyString(value.lessonPath)) return null;
  if (canonicalLessonPath(value.lessonPath) !== value.lessonPath) return null;
  if (!key.startsWith(`${value.lessonPath}#`)) return null;
  if (!isNonNegativeInteger(value.total) || !isNonNegativeInteger(value.best) || !isNonNegativeInteger(value.last)) return null;
  if (value.best > value.total || value.last > value.total) return null;
  const result: QuizResult = {
    lessonPath: value.lessonPath,
    best: value.best,
    last: value.last,
    total: value.total,
    attempts: isNonNegativeInteger(value.attempts) && value.attempts > 0 ? value.attempts : 1,
    lastAt: timestampOr(value.lastAt, 0),
  };
  return withObjectives(result, value.objectives);
}

/** Newer first by lastAt; ties by key, so the order is stable. */
function newerQuizFirst([keyA, a]: [string, QuizResult], [keyB, b]: [string, QuizResult]): number {
  if (a.lastAt !== b.lastAt) return b.lastAt - a.lastAt;
  return keyA < keyB ? -1 : keyA > keyB ? 1 : 0;
}

/**
 * The quiz results to keep: the newest QUIZ_RESULTS_PER_LESSON_MAX per lesson,
 * then the newest QUIZ_RESULTS_MAX overall. `keepKey` (the result just
 * recorded) is always kept, even when a device clock makes it look older. The
 * kept results stay in their original order; the same object comes back when
 * nothing is dropped.
 */
export function boundQuizResults(quizzes: Record<string, QuizResult>, keepKey?: string): Record<string, QuizResult> {
  const entries = Object.entries(quizzes);
  // No lesson can be over its cap, and nothing is over the total.
  if (entries.length <= QUIZ_RESULTS_PER_LESSON_MAX) return quizzes;
  const ranked = [...entries].sort((a, b) => {
    if (a[0] === keepKey) return -1;
    if (b[0] === keepKey) return 1;
    return newerQuizFirst(a, b);
  });
  const perLesson = new Map<string, number>();
  const kept = new Set<string>();
  for (const [key, result] of ranked) {
    if (kept.size >= QUIZ_RESULTS_MAX) break;
    const count = perLesson.get(result.lessonPath) ?? 0;
    if (count >= QUIZ_RESULTS_PER_LESSON_MAX) continue;
    perLesson.set(result.lessonPath, count + 1);
    kept.add(key);
  }
  if (kept.size === entries.length) return quizzes;
  const bounded: Record<string, QuizResult> = {};
  for (const [key, result] of entries) {
    if (kept.has(key)) bounded[key] = result;
  }
  return bounded;
}

/** Newest first, one per completedAt, at most PLACEMENT_MAX_ATTEMPTS. */
function normalizePlacement(attempts: readonly PlacementAttempt[]): PlacementAttempt[] {
  const seen = new Set<number>();
  return [...attempts]
    .sort((a, b) => b.completedAt - a.completedAt)
    .filter((attempt) => {
      if (seen.has(attempt.completedAt)) return false;
      seen.add(attempt.completedAt);
      return true;
    })
    .slice(0, PLACEMENT_MAX_ATTEMPTS);
}

const QUESTION_ID = /^[0-9a-f]{8}$/;

function parseMissedQuestion(value: unknown, questionId: string): MissedQuestion | null {
  if (!QUESTION_ID.test(questionId) || !isPlainObject(value) || !isTimestamp(value.missedAt)) return null;
  const entry: MissedQuestion = { missedAt: value.missedAt };
  if (isTimestamp(value.correctAt)) entry.correctAt = value.correctAt;
  if (isTimestamp(value.clearedAt)) entry.clearedAt = value.clearedAt;
  return entry;
}

function parseMissedLesson(value: unknown, lessonPath: string): Record<string, MissedQuestion> | null {
  if (canonicalLessonPath(lessonPath) !== lessonPath) return null;
  const questions = recordOf(value, parseMissedQuestion);
  return Object.keys(questions).length > 0 ? questions : null;
}

/** When the entry last changed. */
function lastAnswerAt(entry: MissedQuestion): number {
  return Math.max(entry.missedAt, entry.correctAt ?? 0, entry.clearedAt ?? 0);
}

/** At most MISSED_QUESTIONS_MAX entries: cleared ones are dropped first, then the ones answered longest ago. */
export function boundMissedQuestions(missed: MissedQuestions): MissedQuestions {
  const entries = Object.entries(missed).flatMap(([lessonPath, questions]) =>
    Object.entries(questions).map(([questionId, entry]) => ({ lessonPath, questionId, entry })),
  );
  if (entries.length <= MISSED_QUESTIONS_MAX) return missed;
  const kept = entries
    .sort(
      (a, b) =>
        Number(a.entry.clearedAt !== undefined) - Number(b.entry.clearedAt !== undefined) ||
        lastAnswerAt(b.entry) - lastAnswerAt(a.entry),
    )
    .slice(0, MISSED_QUESTIONS_MAX);
  const bounded: MissedQuestions = {};
  for (const { lessonPath, questionId, entry } of kept) (bounded[lessonPath] ??= {})[questionId] = entry;
  return bounded;
}

/** `data` with `missed`, or without the field when there are no missed questions. */
function withMissed(data: AssessmentData, missed: MissedQuestions): AssessmentData {
  const next: AssessmentData = { ...data, missed };
  if (Object.keys(missed).length === 0) delete next.missed;
  return next;
}

function parseCheckpointResult(value: unknown, tier: string): CheckpointResult | null {
  if (!/^[1-4]$/.test(tier) || !isPlainObject(value)) return null;
  const { best, last, total } = value;
  if (!isNonNegativeInteger(total) || !isNonNegativeInteger(best) || !isNonNegativeInteger(last)) return null;
  if (total === 0 || best > total || last > total) return null;
  const lessons = recordOf(value.lessons, (score, path) => (canonicalLessonPath(path) === path ? parseScore(score) : null));
  return {
    best,
    last,
    total,
    attempts: isNonNegativeInteger(value.attempts) && value.attempts > 0 ? value.attempts : 1,
    lastAt: timestampOr(value.lastAt, 0),
    lessons: Object.fromEntries(Object.entries(lessons).slice(0, CHECKPOINT_LESSONS_MAX)),
  };
}

/** `data` with `checkpoints`, or without the field when no checkpoint was finished. */
function withCheckpoints(data: AssessmentData, checkpoints: Record<string, CheckpointResult>): AssessmentData {
  const next: AssessmentData = { ...data, checkpoints };
  if (Object.keys(checkpoints).length === 0) delete next.checkpoints;
  return next;
}

/** Per tier, the latest attempt, with the best score of both when they have as many questions. */
function mergeCheckpoints(
  local: Record<string, CheckpointResult>,
  incoming: Record<string, CheckpointResult>,
): Record<string, CheckpointResult> {
  const merged = { ...local };
  for (const [tier, theirs] of Object.entries(incoming)) {
    const ours = merged[tier];
    if (!ours) {
      merged[tier] = theirs;
      continue;
    }
    const [latest, other] = theirs.lastAt > ours.lastAt ? [theirs, ours] : [ours, theirs];
    merged[tier] = {
      ...latest,
      best: latest.total === other.total ? Math.max(latest.best, other.best) : latest.best,
      attempts: Math.max(latest.attempts, other.attempts),
    };
  }
  return merged;
}

export function parseAssessmentData(data: unknown): AssessmentData | null {
  if (!isPlainObject(data)) return null;
  const placement = Array.isArray(data.placement)
    ? normalizePlacement(
        data.placement.map(parsePlacementAttempt).filter((attempt): attempt is PlacementAttempt => attempt !== null),
      )
    : [];
  const parsed: AssessmentData = { placement, quizzes: recordOf(data.quizzes, parseQuizResult) };
  return withCheckpoints(
    withMissed(parsed, recordOf(data.missed, parseMissedLesson)),
    recordOf(data.checkpoints, parseCheckpointResult),
  );
}

function mergeQuizResult(local: QuizResult, incoming: QuizResult): QuizResult {
  const latest = incoming.lastAt > local.lastAt ? incoming : local;
  const merged: QuizResult = {
    lessonPath: local.lessonPath,
    best: Math.max(local.best, incoming.best),
    last: latest.last,
    total: latest.total,
    attempts: Math.max(local.attempts, incoming.attempts),
    lastAt: Math.max(local.lastAt, incoming.lastAt),
  };
  return withObjectives(merged, latest.objectives);
}

/** Per question, the entry with the latest answer wins, so a question cleared since an older backup stays cleared. */
function mergeMissed(local: MissedQuestions, incoming: MissedQuestions): MissedQuestions {
  const merged: MissedQuestions = { ...local };
  for (const [lessonPath, questions] of Object.entries(incoming)) {
    const lesson = { ...merged[lessonPath] };
    for (const [questionId, entry] of Object.entries(questions)) {
      const existing = lesson[questionId];
      if (!existing || lastAnswerAt(entry) > lastAnswerAt(existing)) lesson[questionId] = entry;
    }
    merged[lessonPath] = lesson;
  }
  return boundMissedQuestions(merged);
}

/**
 * Placement attempts are combined (duplicates by completedAt dropped); quiz
 * results keep the best score and the latest attempt, bounded as
 * boundQuizResults says; missed questions keep their latest answer, and
 * checkpoints their latest attempt and best score.
 */
export function mergeAssessmentData(local: AssessmentData, incoming: AssessmentData): AssessmentData {
  const quizzes: Record<string, QuizResult> = { ...local.quizzes };
  for (const [key, result] of Object.entries(incoming.quizzes)) {
    const existing = quizzes[key];
    quizzes[key] = existing ? mergeQuizResult(existing, result) : result;
  }
  const merged: AssessmentData = {
    placement: normalizePlacement([...local.placement, ...incoming.placement]),
    quizzes: boundQuizResults(quizzes),
  };
  return withCheckpoints(
    withMissed(merged, mergeMissed(local.missed ?? {}, incoming.missed ?? {})),
    mergeCheckpoints(local.checkpoints ?? {}, incoming.checkpoints ?? {}),
  );
}

export const assessmentRecord = defineRecord<AssessmentData>({
  key: ASSESSMENTS_KEY,
  version: 1,
  empty: EMPTY_ASSESSMENTS,
  parse: parseAssessmentData,
  maxChars: ASSESSMENTS_MAX_CHARS,
  merge: mergeAssessmentData,
});

/** Adds a placement attempt (newest first, at most 10 kept). An attempt with an existing completedAt is ignored. */
export function addPlacementAttempt(attempt: PlacementAttempt): WriteOutcome {
  return assessmentRecord.update((data) => {
    if (data.placement.some((existing) => existing.completedAt === attempt.completedAt)) return data;
    return { ...data, placement: normalizePlacement([attempt, ...data.placement]) };
  });
}

/** The newest placement attempt, or null. */
export function latestPlacementAttempt(data: AssessmentData): PlacementAttempt | null {
  return data.placement[0] ?? null;
}

/** 8 hex digits identifying a quiz by its question texts. */
export function quizIdFromQuestions(questionTexts: readonly string[]): string {
  return fnv1a32Hex(questionTexts.join('\n'));
}

export function quizResultKey(lessonPath: string, quizId: string): string {
  return `${lessonPath}#${quizId}`;
}

/** The score per objective of one attempt, from its answers. Questions with no objective number are left out. */
export function scoreObjectives(answers: readonly { objective?: number; correct: boolean }[]): ObjectiveScores {
  const scores: ObjectiveScores = {};
  for (const { objective, correct } of answers) {
    if (objective === undefined) continue;
    const [right, asked] = scores[objective] ?? [0, 0];
    scores[objective] = [right + (correct ? 1 : 0), asked + 1];
  }
  return scores;
}

/**
 * Records one quiz attempt: `correct` of `total` questions, with its score per
 * objective (scoreObjectives), which replaces the previous attempt's. Older results are
 * dropped as boundQuizResults says, so stale results (from quizzes whose
 * questions changed) never stop a new one from being saved. Pass a canonical
 * lesson path (canonicalLessonPath): reads drop a result under any other path.
 */
export function recordQuizResult(
  lessonPath: string,
  quizId: string,
  correct: number,
  total: number,
  now: number = Date.now(),
  objectives: ObjectiveScores = {},
): WriteOutcome {
  const safeTotal = Math.max(0, Math.trunc(total));
  const safeCorrect = Math.min(safeTotal, Math.max(0, Math.trunc(correct)));
  const key = quizResultKey(lessonPath, quizId);
  return assessmentRecord.update((data) => {
    const existing = data.quizzes[key];
    const result: QuizResult = existing
      ? {
          lessonPath,
          best: Math.max(existing.total === safeTotal ? existing.best : 0, safeCorrect),
          last: safeCorrect,
          total: safeTotal,
          attempts: existing.attempts + 1,
          lastAt: now,
        }
      : { lessonPath, best: safeCorrect, last: safeCorrect, total: safeTotal, attempts: 1, lastAt: now };
    return { ...data, quizzes: boundQuizResults({ ...data.quizzes, [key]: withObjectives(result, objectives) }, key) };
  });
}

/** The result of one finished checkpoint attempt, from its answers. `previous` is the tier's saved result. */
export function checkpointResultOf(
  answers: readonly { lessonPath: string; correct: boolean }[],
  now: number,
  previous?: CheckpointResult,
): CheckpointResult {
  const lessons: CheckpointResult['lessons'] = {};
  for (const { lessonPath, correct } of answers) {
    const [right, asked] = lessons[lessonPath] ?? [0, 0];
    lessons[lessonPath] = [right + (correct ? 1 : 0), asked + 1];
  }
  const last = answers.filter((answer) => answer.correct).length;
  return {
    // A best score out of another number of questions does not compare.
    best: previous?.total === answers.length ? Math.max(previous.best, last) : last,
    last,
    total: answers.length,
    attempts: (previous?.attempts ?? 0) + 1,
    lastAt: now,
    lessons,
  };
}

/** Records a finished checkpoint of `tier` (1 to 4). Pass canonical lesson paths: reads drop any other. */
export function recordCheckpointResult(
  tier: number,
  answers: readonly { lessonPath: string; correct: boolean }[],
  now: number = Date.now(),
): WriteOutcome {
  return assessmentRecord.update((data) =>
    answers.length === 0
      ? data
      : withCheckpoints(data, { ...data.checkpoints, [tier]: checkpointResultOf(answers, now, data.checkpoints?.[tier]) }),
  );
}

// ---------------------------------------------------------------------------
// Missed questions
// ---------------------------------------------------------------------------

/** 8 hex digits identifying a question by its text: a reworded question is a new question. */
export function quizQuestionId(questionText: string): string {
  return fnv1a32Hex(questionText);
}

/**
 * Records one answer to a quiz question, in a lesson or on the review page. A
 * wrong answer puts the question on the missed list, or starts it over. A right
 * one counts only for a question on the list: the first keeps it for a later
 * day, and one on a later day clears it. Other right answers write nothing.
 */
export function recordQuizAnswer(
  lessonPath: string,
  questionId: string,
  correct: boolean,
  now: number = Date.now(),
): WriteOutcome {
  return assessmentRecord.update((data) => {
    const entry = data.missed?.[lessonPath]?.[questionId];
    let next: MissedQuestion;
    if (!correct) next = { missedAt: now };
    else if (!entry || !isMissedQuestionDue(entry, now)) return data;
    else if (entry.correctAt === undefined) next = { ...entry, correctAt: now };
    else next = { ...entry, clearedAt: now };
    const lesson = { ...data.missed?.[lessonPath], [questionId]: next };
    return withMissed(data, boundMissedQuestions({ ...data.missed, [lessonPath]: lesson }));
  });
}

/** True when the question is on the list and was not already answered correctly today. */
export function isMissedQuestionDue(entry: MissedQuestion, now: number): boolean {
  if (entry.clearedAt !== undefined) return false;
  return entry.correctAt === undefined || entry.correctAt < startOfLocalDay(now);
}

export interface OpenMissedQuestion {
  lessonPath: string;
  questionId: string;
  entry: MissedQuestion;
}

/** The questions still on the list, due or not, the one answered longest ago first. */
export function openMissedQuestions(data: AssessmentData): OpenMissedQuestion[] {
  return Object.entries(data.missed ?? {})
    .flatMap(([lessonPath, questions]) =>
      Object.entries(questions).map(([questionId, entry]) => ({ lessonPath, questionId, entry })),
    )
    .filter(({ entry }) => entry.clearedAt === undefined)
    .sort((a, b) => lastAnswerAt(a.entry) - lastAnswerAt(b.entry));
}

/** Drops a lesson's missed questions that its quizzes no longer ask (reworded or removed). */
export function dropChangedMissedQuestions(lessonPath: string, currentIds: ReadonlySet<string>): WriteOutcome {
  return assessmentRecord.update((data) => {
    const questions = data.missed?.[lessonPath];
    if (!questions || Object.keys(questions).every((id) => currentIds.has(id))) return data;
    const missed = { ...data.missed };
    const kept = Object.fromEntries(Object.entries(questions).filter(([id]) => currentIds.has(id)));
    if (Object.keys(kept).length > 0) missed[lessonPath] = kept;
    else delete missed[lessonPath];
    return withMissed(data, missed);
  });
}
