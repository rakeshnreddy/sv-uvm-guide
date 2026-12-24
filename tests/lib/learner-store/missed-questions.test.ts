import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  ASSESSMENTS_KEY,
  ASSESSMENTS_MAX_CHARS,
  CHECKPOINT_LESSONS_MAX,
  MISSED_QUESTIONS_MAX,
  PLACEMENT_MAX_ATTEMPTS,
  QUIZ_OBJECTIVE_MAX,
  QUIZ_RESULTS_MAX,
  __resetRecordsForTests,
  __resetStorageForTests,
  addPlacementAttempt,
  assessmentRecord,
  dropChangedMissedQuestions,
  isMissedQuestionDue,
  mergeAssessmentData,
  openMissedQuestions,
  parseAssessmentData,
  quizQuestionId,
  recordQuizAnswer,
  recordQuizResult,
  type MissedQuestion,
  type ObjectiveScores,
} from '@/lib/learner-store';
import { exportLearnerData, importLearnerData } from '@/lib/learner-store/backup';

const LESSON = '/curriculum/T1_Foundational/F3A_Simulation_Semantics/index';
const Q1 = quizQuestionId('First question?');
const Q2 = quizQuestionId('Second question?');
const at = (day: number, hour = 9) => new Date(2026, 11, day, hour).getTime();

const entry = (id: string) => assessmentRecord.read().missed?.[LESSON]?.[id];
const listed = () => openMissedQuestions(assessmentRecord.read()).map((item) => item.questionId);

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => window.localStorage.clear());

describe('missed quiz questions', () => {
  it('lists a wrong answer, and writes nothing for a right answer to a question that is not listed', () => {
    expect(recordQuizAnswer(LESSON, Q1, true, at(1))).toBe('saved');
    expect(window.localStorage.getItem(ASSESSMENTS_KEY)).toBeNull();
    expect(recordQuizAnswer(LESSON, Q1, false, at(1))).toBe('saved');
    __resetRecordsForTests();
    expect(entry(Q1)).toEqual({ missedAt: at(1) });
    expect(listed()).toEqual([Q1]);
  });

  it('clears a question after right answers on two different days', () => {
    recordQuizAnswer(LESSON, Q1, false, at(1, 9));
    recordQuizAnswer(LESSON, Q1, true, at(1, 10));
    // Again the same day: not a second day.
    recordQuizAnswer(LESSON, Q1, true, at(1, 23));
    expect(entry(Q1)).toEqual({ missedAt: at(1, 9), correctAt: at(1, 10) });
    expect(isMissedQuestionDue(entry(Q1)!, at(1, 23))).toBe(false);
    expect(isMissedQuestionDue(entry(Q1)!, at(2, 0))).toBe(true);
    expect(listed()).toEqual([Q1]);

    recordQuizAnswer(LESSON, Q1, true, at(2));
    expect(listed()).toEqual([]);
    expect(isMissedQuestionDue(entry(Q1)!, at(9))).toBe(false);
  });

  it('starts a question over when it is missed again, cleared or not', () => {
    recordQuizAnswer(LESSON, Q1, false, at(1));
    recordQuizAnswer(LESSON, Q1, true, at(2));
    recordQuizAnswer(LESSON, Q1, false, at(3));
    expect(entry(Q1)).toEqual({ missedAt: at(3) });
    recordQuizAnswer(LESSON, Q1, true, at(4));
    recordQuizAnswer(LESSON, Q1, true, at(5));
    recordQuizAnswer(LESSON, Q1, false, at(6));
    expect(listed()).toEqual([Q1]);
  });

  it('orders the list by the last answer, oldest first', () => {
    recordQuizAnswer(LESSON, Q1, false, at(1));
    recordQuizAnswer(LESSON, Q2, false, at(2));
    expect(listed()).toEqual([Q1, Q2]);
    recordQuizAnswer(LESSON, Q1, false, at(3));
    expect(listed()).toEqual([Q2, Q1]);
  });

  it('drops only the questions whose text changed, and survives a new quiz id', () => {
    recordQuizResult(LESSON, 'aaaaaaaa', 0, 2, at(1));
    recordQuizAnswer(LESSON, Q1, false, at(1));
    recordQuizAnswer(LESSON, Q2, false, at(1));
    recordQuizResult(LESSON, 'bbbbbbbb', 2, 2, at(2));
    expect(listed().sort()).toEqual([Q1, Q2].sort());

    const edited = new Set([Q1, quizQuestionId('Second question, reworded?')]);
    expect(dropChangedMissedQuestions(LESSON, edited)).toBe('saved');
    expect(listed()).toEqual([Q1]);
    dropChangedMissedQuestions(LESSON, new Set());
    expect(assessmentRecord.read()).not.toHaveProperty('missed');
    expect(Object.keys(assessmentRecord.read().quizzes)).toHaveLength(2);
  });

  it('loads a record saved before missed questions existed, unchanged', () => {
    const old = { placement: [], quizzes: { [`${LESSON}#aaaaaaaa`]: { lessonPath: LESSON, best: 1, last: 1, total: 2, attempts: 1, lastAt: 5 } } };
    window.localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify({ v: 1, data: old }));
    expect(assessmentRecord.read()).toStrictEqual(old);
    recordQuizAnswer(LESSON, Q1, false, at(1));
    expect(assessmentRecord.read().quizzes).toEqual(old.quizzes);
  });

  it('drops malformed entries when parsing', () => {
    expect(
      parseAssessmentData({
        placement: [],
        quizzes: {},
        missed: {
          [LESSON]: { [Q1]: { missedAt: 5, correctAt: 'x', extra: 1 }, [Q2]: { correctAt: 5 }, 'not-an-id': { missedAt: 5 } },
          'javascript:alert(1)': { [Q1]: { missedAt: 5 } },
          '/curriculum/a/b/c': 'nope',
        },
      })?.missed,
    ).toEqual({ [LESSON]: { [Q1]: { missedAt: 5 } } });
  });

  it('merges per question, the latest answer first, so a cleared question stays cleared', () => {
    const cleared: MissedQuestion = { missedAt: 1, correctAt: 2, clearedAt: 3 };
    const base = { placement: [], quizzes: {} };
    const now = { ...base, missed: { [LESSON]: { [Q1]: cleared } } };
    const older = { ...base, missed: { [LESSON]: { [Q1]: { missedAt: 1 }, [Q2]: { missedAt: 1 } } } };
    const expected = { [LESSON]: { [Q1]: cleared, [Q2]: { missedAt: 1 } } };
    expect(mergeAssessmentData(now, older).missed).toEqual(expected);
    expect(mergeAssessmentData(older, now).missed).toEqual(expected);
    expect(mergeAssessmentData(now, { ...base, missed: { [LESSON]: { [Q1]: { missedAt: 9 } } } }).missed).toEqual({
      [LESSON]: { [Q1]: { missedAt: 9 } },
    });
    expect(mergeAssessmentData(base, base)).not.toHaveProperty('missed');
  });

  it('travels in a backup, by replace and by merge', () => {
    recordQuizAnswer(LESSON, Q1, false, at(1));
    recordQuizAnswer(LESSON, Q2, false, at(1));
    const bundle = JSON.parse(JSON.stringify(exportLearnerData()));

    recordQuizAnswer(LESSON, Q1, true, at(2));
    recordQuizAnswer(LESSON, Q1, true, at(3));
    expect(importLearnerData(bundle, 'merge', { now: at(4) }).ok).toBe(true);
    expect(listed()).toEqual([Q2]);

    assessmentRecord.clear();
    expect(importLearnerData(bundle, 'replace', { now: at(4) }).ok).toBe(true);
    expect(listed().sort()).toEqual([Q1, Q2].sort());
  });

  it('keeps the newest entries past the cap, dropping cleared ones first, within the record limit', () => {
    const id = (index: number) => index.toString(16).padStart(8, '0');
    const longLesson = (index: number) => `/curriculum/T3_Advanced/A-UVM-4B_Advanced_RAL_Techniques/a-long-lesson-name-${index}`;
    const start = at(1);
    // The other caps reached first: quiz results, each with every objective scored, and placement attempts.
    const objectives: ObjectiveScores = Object.fromEntries(
      Array.from({ length: QUIZ_OBJECTIVE_MAX }, (_, index) => [String(index + 1), [2, 3]]),
    );
    const quizzes = Object.fromEntries(
      Array.from({ length: QUIZ_RESULTS_MAX }, (_, index) => [
        `${longLesson(index)}#${id(index)}`,
        { lessonPath: longLesson(index), best: 10, last: 10, total: 12, attempts: 10, lastAt: start, objectives },
      ]),
    );
    const missed: Record<string, Record<string, MissedQuestion>> = {};
    for (let index = 0; index < MISSED_QUESTIONS_MAX; index += 1) {
      const entryAt = start + index;
      // The very newest entry is the cleared one, and it still goes first.
      (missed[longLesson(index % 112)] ??= {})[id(index)] =
        index === MISSED_QUESTIONS_MAX - 1
          ? { missedAt: entryAt, correctAt: entryAt, clearedAt: entryAt }
          : { missedAt: entryAt, correctAt: entryAt };
    }
    const checkpoint = {
      best: 40,
      last: 40,
      total: 40,
      attempts: 100,
      lastAt: start,
      lessons: Object.fromEntries(
        Array.from({ length: CHECKPOINT_LESSONS_MAX }, (_, index) => [longLesson(index), [1, 2] as [number, number]]),
      ),
    };
    const checkpoints = { 1: checkpoint, 2: checkpoint, 3: checkpoint, 4: checkpoint };
    expect(assessmentRecord.write({ placement: [], quizzes, missed, checkpoints })).toBe('saved');
    for (let index = 0; index < PLACEMENT_MAX_ATTEMPTS; index += 1) {
      const outcome = addPlacementAttempt({
        assessmentVersion: 'placement-v5',
        scoringVersion: 'placement-scoring-v4',
        responses: Array.from({ length: 18 }, (_, n) => ({ questionId: `methodology-question-${n}`, optionId: 'an-option-id' })),
        tier: 2,
        routeId: 'practitioner',
        percent: 0.5,
        categories: ['foundations', 'methodology', 'debug', 'amba'].map((name) => ({ id: name, percent: 0.5 })),
        completedAt: start + index,
      });
      expect(outcome).toBe('saved');
    }

    expect(recordQuizAnswer(LESSON, Q1, false, start + 10_000)).toBe('saved');
    const open = openMissedQuestions(assessmentRecord.read());
    expect(open).toHaveLength(MISSED_QUESTIONS_MAX);
    expect(open[0].questionId).toBe(id(0));
    // No cleared entry is left, so the oldest goes next.
    expect(recordQuizAnswer(LESSON, Q2, false, start + 20_000)).toBe('saved');
    const after = openMissedQuestions(assessmentRecord.read());
    expect(after).toHaveLength(MISSED_QUESTIONS_MAX);
    expect(after[0].questionId).toBe(id(1));
    expect(after.slice(-2).map((item) => item.questionId)).toEqual([Q1, Q2]);
    expect(assessmentRecord.read().checkpoints).toEqual(checkpoints);
    expect(window.localStorage.getItem(ASSESSMENTS_KEY)!.length).toBeLessThan(ASSESSMENTS_MAX_CHARS);
  });
});
