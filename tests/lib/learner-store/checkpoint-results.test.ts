import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  ASSESSMENTS_KEY,
  __resetRecordsForTests,
  __resetStorageForTests,
  assessmentRecord,
  mergeAssessmentData,
  parseAssessmentData,
  recordCheckpointResult,
  recordQuizAnswer,
  recordQuizResult,
  type AssessmentData,
  type CheckpointResult,
} from '@/lib/learner-store';
import { exportLearnerData, importLearnerData } from '@/lib/learner-store/backup';

const A = '/curriculum/T1_Foundational/F3A_Simulation_Semantics/index';
const B = '/curriculum/T1_Foundational/F2A_Core_Data_Types/index';
const answers = (...pairs: [string, boolean][]) => pairs.map(([lessonPath, correct]) => ({ lessonPath, correct }));
const saved = () => assessmentRecord.read().checkpoints;
const RESULT: CheckpointResult = { best: 2, last: 1, total: 3, attempts: 2, lastAt: 20, lessons: { [A]: [1, 2], [B]: [0, 1] } };
const withCheckpoint = (result: unknown, tier = '1') =>
  ({ placement: [], quizzes: {}, checkpoints: { [tier]: result } }) as unknown as AssessmentData;

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => window.localStorage.clear());

describe('checkpoint results', () => {
  it('keeps the latest attempt per lesson and the best score, one result per tier', () => {
    recordCheckpointResult(1, answers([A, true], [B, false], [A, true]), 10);
    recordCheckpointResult(1, answers([A, true], [B, false], [A, false]), 20);
    recordCheckpointResult(2, answers([B, true]), 30);
    __resetRecordsForTests();
    expect(saved()).toEqual({ 1: RESULT, 2: { best: 1, last: 1, total: 1, attempts: 1, lastAt: 30, lessons: { [B]: [1, 1] } } });
  });

  it('starts the best score over when the number of questions changed', () => {
    recordCheckpointResult(1, answers([A, true], [B, true]), 10);
    recordCheckpointResult(1, answers([A, true], [B, false], [B, false]), 20);
    expect(saved()?.[1]).toMatchObject({ best: 1, last: 1, total: 3, attempts: 2 });
  });

  it('loads an older record unchanged, and survives the writes of the other quizzes', () => {
    const old = { placement: [], quizzes: { [`${A}#aaaaaaaa`]: { lessonPath: A, best: 1, last: 1, total: 2, attempts: 1, lastAt: 5 } } };
    window.localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify({ v: 1, data: old }));
    expect(assessmentRecord.read()).toStrictEqual(old);
    recordCheckpointResult(1, answers([A, true]), 10);
    const before = saved();
    recordQuizAnswer(A, '0000000a', false, 11);
    recordQuizResult(B, 'bbbbbbbb', 1, 1, 12);
    __resetRecordsForTests();
    expect(saved()).toEqual(before);
    expect(assessmentRecord.read().quizzes[`${A}#aaaaaaaa`]).toEqual(old.quizzes[`${A}#aaaaaaaa`]);
  });

  it('drops malformed results and lesson scores', () => {
    const lessons = { ...RESULT.lessons, 'javascript:alert(1)': [1, 1], [`${A}x`]: [2, 1] };
    expect(parseAssessmentData(withCheckpoint({ ...RESULT, lessons }))?.checkpoints).toEqual({ 1: RESULT });
    for (const bad of [{ ...RESULT, last: 4 }, { ...RESULT, total: 0 }, 'x', null]) {
      expect(parseAssessmentData(withCheckpoint(bad))).not.toHaveProperty('checkpoints');
    }
    expect(parseAssessmentData(withCheckpoint(RESULT, '5'))).not.toHaveProperty('checkpoints');
  });

  it('merges to the later attempt with the best score of both, whichever side is newer', () => {
    const later = { ...RESULT, best: 1, attempts: 1, lastAt: 90, lessons: { [A]: [1, 3] as [number, number] } };
    const expected = { 1: { ...later, best: 2, attempts: 2 } };
    expect(mergeAssessmentData(withCheckpoint(RESULT), withCheckpoint(later)).checkpoints).toEqual(expected);
    expect(mergeAssessmentData(withCheckpoint(later), withCheckpoint(RESULT)).checkpoints).toEqual(expected);
  });

  it('travels in a backup', () => {
    recordCheckpointResult(1, answers([A, true]), 10);
    const before = saved();
    const bundle = JSON.parse(JSON.stringify(exportLearnerData()));
    assessmentRecord.clear();
    expect(importLearnerData(bundle, 'replace', { now: 50 }).ok).toBe(true);
    expect(saved()).toEqual(before);
  });
});
