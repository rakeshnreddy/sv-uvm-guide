/**
 * Interview questions the learner marked as practised, and the answers the
 * learner typed, in one record:
 * 'sv-uvm-guide:interview-practised' → {"v":1,"data":{"questions":{...},"attempts":{...}}}.
 *
 * Only the learner sets or clears a mark (the toggle inside an opened
 * question); opening, expanding or time spent never does. Each mark keeps the
 * bank and level the question had when it was marked, so the index page and
 * the dashboard can count marks without the question data; a bank page counts
 * from its own rows instead (src/components/interview/practised-marks.ts).
 *
 * An attempt is the learner's own answer to one question and the rubric points
 * the learner ticked after reading the model answer. Attempts are optional (a
 * record saved before they existed has none, and still loads) and have their
 * own budget inside the record's cap, so saved answers can never leave too
 * little room to mark a question as practised.
 *
 * The pre-paint script on the interview pages reads this key directly, so
 * the stored shape is part of its contract: keep it in step with
 * practisedBootScript.
 */
import { INTERVIEW_PRACTISED_KEY } from '../keys';
import { defineRecord, isPlainObject, isTimestamp, recordOf, stringArray, type WriteOutcome } from '../record';

export const INTERVIEW_PRACTISED_MAX_CHARS = 100_000;
/** Longest answer kept for one question, in characters (the text box stops there). */
export const INTERVIEW_ANSWER_MAX_CHARS = 4_000;
/** Room for every attempt together, serialized. The rest of the record is for the practised marks (about 110 characters each). */
export const INTERVIEW_ATTEMPTS_MAX_CHARS = 75_000;
/** Most ticks kept for one question; the longest rubric has under 20 points. */
const MAX_POINTS = 40;

/** Question ids, bank slugs and level values are plain slugs (they become attribute values and element ids). */
const SLUG = /^[a-z0-9][a-z0-9-]*$/;

export function isInterviewSlug(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 120 && SLUG.test(value);
}

export interface PractisedMark {
  /** Epoch ms the learner marked it. */
  at: number;
  /** The bank's page slug ('systemverilog'). */
  bank: string;
  /** The question's level ('junior'). */
  level: string;
}

export interface InterviewAttempt {
  /** Epoch ms of the last change (the name ends in "At", so an import checks the time). */
  savedAt: number;
  /** The learner's answer; empty when only points are ticked (an answer given out loud). */
  text: string;
  /** Keys of the rubric points ticked (src/components/interview/rubric-points.ts, pointKey). */
  points: string[];
}

export interface InterviewPractisedData {
  /** Question id → its mark. */
  questions: Record<string, PractisedMark>;
  /** Question id → the learner's answer. Left out when there is none. */
  attempts?: Record<string, InterviewAttempt>;
}

const EMPTY_PRACTISED: InterviewPractisedData = Object.freeze({
  questions: Object.freeze({}) as Record<string, PractisedMark>,
});

function parseMark(value: unknown, id: string): PractisedMark | null {
  if (!isInterviewSlug(id) || !isPlainObject(value)) return null;
  if (!isTimestamp(value.at) || !isInterviewSlug(value.bank) || !isInterviewSlug(value.level)) return null;
  return { at: value.at, bank: value.bank, level: value.level };
}

const POINT_KEY = /^[a-z0-9]{1,16}$/;

function parsePoints(value: unknown): string[] {
  return stringArray(value).filter((key) => POINT_KEY.test(key)).slice(0, MAX_POINTS);
}

function parseAttempt(value: unknown, id: string): InterviewAttempt | null {
  if (!isInterviewSlug(id) || !isPlainObject(value) || !isTimestamp(value.savedAt)) return null;
  const text = typeof value.text === 'string' ? value.text.slice(0, INTERVIEW_ANSWER_MAX_CHARS) : '';
  const points = parsePoints(value.points);
  return text.trim() || points.length > 0 ? { savedAt: value.savedAt, text, points } : null;
}

/** The record's data, with `attempts` left out when empty. */
function withAttempts(questions: Record<string, PractisedMark>, attempts: Record<string, InterviewAttempt> | undefined): InterviewPractisedData {
  return attempts && Object.keys(attempts).length > 0 ? { questions, attempts } : { questions };
}

function attemptsSize(attempts: Record<string, InterviewAttempt>): number {
  return JSON.stringify(attempts).length;
}

export function parseInterviewPractised(data: unknown): InterviewPractisedData | null {
  if (!isPlainObject(data)) return null;
  return withAttempts(recordOf(data.questions, parseMark), recordOf(data.attempts, parseAttempt));
}

/**
 * Attempts from both sides, the later one winning for the same question. When
 * they do not all fit, this browser's answers stay and the newest incoming
 * ones that fit are added; the rest are still in the backup file.
 */
function mergeAttempts(
  local: Record<string, InterviewAttempt> = {},
  incoming: Record<string, InterviewAttempt> = {},
): Record<string, InterviewAttempt> {
  let merged = local;
  const newestFirst = Object.entries(incoming).sort(([, a], [, b]) => b.savedAt - a.savedAt);
  for (const [id, attempt] of newestFirst) {
    const existing = merged[id];
    if (existing && existing.savedAt >= attempt.savedAt) continue;
    const next = { ...merged, [id]: attempt };
    if (attemptsSize(next) <= INTERVIEW_ATTEMPTS_MAX_CHARS) merged = next;
  }
  return merged;
}

/** Marks from both sides are kept; for a question marked on both, the later mark wins. Attempts: mergeAttempts. */
export function mergeInterviewPractised(local: InterviewPractisedData, incoming: InterviewPractisedData): InterviewPractisedData {
  const questions: Record<string, PractisedMark> = { ...local.questions };
  for (const [id, mark] of Object.entries(incoming.questions)) {
    const existing = questions[id];
    questions[id] = existing && existing.at >= mark.at ? existing : mark;
  }
  return withAttempts(questions, mergeAttempts(local.attempts, incoming.attempts));
}

export const interviewPractisedRecord = defineRecord<InterviewPractisedData>({
  key: INTERVIEW_PRACTISED_KEY,
  version: 1,
  empty: EMPTY_PRACTISED,
  parse: parseInterviewPractised,
  maxChars: INTERVIEW_PRACTISED_MAX_CHARS,
  merge: mergeInterviewPractised,
});

/**
 * Sets (with the question's bank and level) or clears one mark, on a fresh
 * read so marks from another tab are kept. Called only from the learner's
 * own toggle.
 */
export function setQuestionPractised(
  id: string,
  mark: { bank: string; level: string } | null,
  now: number = Date.now(),
): WriteOutcome {
  return interviewPractisedRecord.update((data) => {
    const existing = data.questions[id];
    if (!mark) {
      if (!existing) return data;
      const questions = { ...data.questions };
      delete questions[id];
      return withAttempts(questions, data.attempts);
    }
    if (!isInterviewSlug(id) || !isInterviewSlug(mark.bank) || !isInterviewSlug(mark.level)) return data;
    if (existing && existing.bank === mark.bank && existing.level === mark.level) return data;
    return withAttempts({ ...data.questions, [id]: { at: now, bank: mark.bank, level: mark.level } }, data.attempts);
  });
}

/**
 * Saves the learner's answer to one question, or removes it (null, or an
 * attempt with no text and no ticks), on a fresh read. Returns 'too-large',
 * changing nothing, when the saved answers have no room for it.
 */
export function setInterviewAttempt(
  id: string,
  attempt: { text: string; points: readonly string[] } | null,
  now: number = Date.now(),
): WriteOutcome {
  let full = false;
  const outcome = interviewPractisedRecord.update((data) => {
    const existing = data.attempts?.[id];
    const next = attempt ? parseAttempt({ savedAt: now, text: attempt.text, points: [...attempt.points] }, id) : null;
    if (!next) {
      if (!existing) return data;
      const attempts = { ...data.attempts };
      delete attempts[id];
      return withAttempts(data.questions, attempts);
    }
    if (existing && existing.text === next.text && existing.points.join() === next.points.join()) return data;
    const attempts = { ...data.attempts, [id]: next };
    if (attemptsSize(attempts) > INTERVIEW_ATTEMPTS_MAX_CHARS) {
      full = true;
      return data;
    }
    return withAttempts(data.questions, attempts);
  });
  return full && outcome !== 'not-in-browser' ? 'too-large' : outcome;
}

/** How many questions are marked (every bank). */
export function practisedCount(data: InterviewPractisedData): number {
  return Object.keys(data.questions).length;
}
