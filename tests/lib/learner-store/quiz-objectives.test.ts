import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  ASSESSMENTS_KEY,
  __resetRecordsForTests,
  __resetStorageForTests,
  assessmentRecord,
  mergeAssessmentData,
  parseAssessmentData,
  recordQuizResult,
  scoreObjectives,
  type QuizResult,
} from '@/lib/learner-store';

const LESSON = '/curriculum/T1_Foundational/F3A_Simulation_Semantics/index';
const KEY = `${LESSON}#aaaaaaaa`;
const OLD: QuizResult = { lessonPath: LESSON, best: 1, last: 1, total: 4, attempts: 1, lastAt: 5 };
const withResult = (result: unknown) => ({ placement: [], quizzes: { [KEY]: result as QuizResult } });
const saved = () => assessmentRecord.read().quizzes[KEY];

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => window.localStorage.clear());

describe('quiz scores per objective', () => {
  it('counts right answers and questions per objective, leaving out questions without one', () => {
    expect(
      scoreObjectives([
        { objective: 1, correct: true },
        { objective: 3, correct: false },
        { objective: 3, correct: true },
        { correct: false },
      ]),
    ).toEqual({ 1: [1, 1], 3: [1, 2] });
  });

  it('saves the latest attempt, not the best one', () => {
    recordQuizResult(LESSON, 'aaaaaaaa', 2, 2, 10, { 1: [1, 1], 2: [1, 1] });
    recordQuizResult(LESSON, 'aaaaaaaa', 1, 2, 20, { 1: [1, 1], 2: [0, 1] });
    __resetRecordsForTests();
    expect(saved()).toEqual({
      lessonPath: LESSON,
      best: 2,
      last: 1,
      total: 2,
      attempts: 2,
      lastAt: 20,
      objectives: { 1: [1, 1], 2: [0, 1] },
    });
  });

  it('loads a result saved before objectives were scored unchanged, and scores the next attempt', () => {
    window.localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify({ v: 1, data: withResult(OLD) }));
    expect(saved()).toStrictEqual(OLD);
    recordQuizResult(LESSON, 'aaaaaaaa', 3, 4, 9, { 2: [3, 4] });
    expect(saved()).toEqual({ ...OLD, best: 3, last: 3, attempts: 2, lastAt: 9, objectives: { 2: [3, 4] } });
  });

  it('drops malformed scores and keeps the result', () => {
    const objectives = { 1: [1, 2], 2: [3, 2], 3: [0, 0], 4: 'x', 5: [1], 0: [1, 1], 7: [1, 1], '01': [1, 1], x: [1, 1] };
    expect(parseAssessmentData(withResult({ ...OLD, objectives }))?.quizzes[KEY]).toEqual({ ...OLD, objectives: { 1: [1, 2] } });
    expect(parseAssessmentData(withResult({ ...OLD, objectives: [[1, 2]] }))?.quizzes[KEY]).toStrictEqual(OLD);
  });

  it('merges a backup by taking the scores of the newer attempt', () => {
    const older = withResult({ ...OLD, objectives: { 1: [0, 1] } });
    const newer = withResult({ ...OLD, lastAt: 9, objectives: { 1: [1, 1] } });
    expect(mergeAssessmentData(older, newer).quizzes[KEY].objectives).toEqual({ 1: [1, 1] });
    expect(mergeAssessmentData(newer, older).quizzes[KEY].objectives).toEqual({ 1: [1, 1] });
    expect(mergeAssessmentData(older, withResult({ ...OLD, lastAt: 9 })).quizzes[KEY]).not.toHaveProperty('objectives');
  });
});
