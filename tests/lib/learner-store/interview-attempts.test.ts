import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  INTERVIEW_ANSWER_MAX_CHARS,
  INTERVIEW_ATTEMPTS_MAX_CHARS,
  INTERVIEW_PRACTISED_KEY,
  INTERVIEW_PRACTISED_MAX_CHARS,
  __resetRecordsForTests,
  __resetStorageForTests,
  interviewPractisedRecord,
  mergeInterviewPractised,
  parseInterviewPractised,
  setInterviewAttempt,
  setQuestionPractised,
  type InterviewAttempt,
} from '@/lib/learner-store';
import { exportLearnerData, importLearnerData, previewLearnerData, serializeLearnerData } from '@/lib/learner-store/backup';

const NOW = Date.UTC(2026, 11, 24, 12);
const MARK = { bank: 'uvm', level: 'junior' };

const attempt = (text: string, savedAt = NOW, points: string[] = []): InterviewAttempt => ({ savedAt, text, points });
const stored = () => JSON.parse(window.localStorage.getItem(INTERVIEW_PRACTISED_KEY) ?? 'null');

/** Saves full-length answers until the store refuses one; returns how many were kept. */
function fillWithAnswers(): number {
  for (let index = 0; index < 100; index += 1) {
    if (setInterviewAttempt(`q-${index}`, { text: 'x'.repeat(INTERVIEW_ANSWER_MAX_CHARS), points: [] }, NOW) !== 'saved') return index;
  }
  throw new Error('the cap was never reached');
}

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => {
  window.localStorage.clear();
});

describe('interview attempts', () => {
  it('saves an answer and its ticks beside the marks, and reads them back after a reload', () => {
    setQuestionPractised('uvm-a', MARK, NOW);
    expect(setInterviewAttempt('uvm-a', { text: 'It decouples.\nTwice.', points: ['k1', 'k2'] }, NOW)).toBe('saved');
    expect(stored()).toEqual({
      v: 1,
      data: { questions: { 'uvm-a': { at: NOW, ...MARK } }, attempts: { 'uvm-a': attempt('It decouples.\nTwice.', NOW, ['k1', 'k2']) } },
    });
    __resetRecordsForTests();
    expect(interviewPractisedRecord.read().attempts?.['uvm-a']).toEqual(attempt('It decouples.\nTwice.', NOW, ['k1', 'k2']));
  });

  it('loads a record saved before attempts existed, unchanged', () => {
    const old = { questions: { 'uvm-a': { at: NOW, ...MARK } } };
    window.localStorage.setItem(INTERVIEW_PRACTISED_KEY, JSON.stringify({ v: 1, data: old }));
    expect(interviewPractisedRecord.read()).toStrictEqual(old);
    setInterviewAttempt('uvm-a', { text: 'Now answered', points: [] }, NOW);
    expect(interviewPractisedRecord.read().questions).toEqual(old.questions);
  });

  it('keeps answers when a mark is set or cleared', () => {
    setInterviewAttempt('uvm-a', { text: 'Mine', points: [] }, NOW);
    setQuestionPractised('uvm-a', MARK, NOW);
    setQuestionPractised('uvm-a', null);
    expect(interviewPractisedRecord.read()).toEqual({ questions: {}, attempts: { 'uvm-a': attempt('Mine') } });
  });

  it('resets one answer and leaves the rest, the mark included', () => {
    setQuestionPractised('uvm-a', MARK, NOW);
    setInterviewAttempt('uvm-a', { text: 'Mine', points: ['k1'] }, NOW);
    setInterviewAttempt('uvm-b', { text: '', points: ['k1'] }, NOW);
    expect(setInterviewAttempt('uvm-a', null)).toBe('saved');
    expect(Object.keys(interviewPractisedRecord.read().attempts ?? {})).toEqual(['uvm-b']);
    expect(interviewPractisedRecord.read().questions['uvm-a']).toBeDefined();
    // An answer emptied by hand is a reset too, and the last one leaves no empty field behind.
    setInterviewAttempt('uvm-b', { text: '  ', points: [] }, NOW);
    expect(stored().data).not.toHaveProperty('attempts');
  });

  it('drops malformed attempts when parsing and cuts text that is too long', () => {
    expect(
      parseInterviewPractised({
        questions: {},
        attempts: {
          good: { savedAt: NOW, text: 'ok', points: ['k1', 7, '<b>', 'k1'] },
          long: { savedAt: NOW, text: 'y'.repeat(INTERVIEW_ANSWER_MAX_CHARS + 5) },
          empty: { savedAt: NOW, text: ' ', points: [] },
          'no-time': { text: 'x', points: [] },
          'Bad Id': attempt('x'),
          text: 'not an object',
        },
      }),
    ).toEqual({ questions: {}, attempts: { good: attempt('ok', NOW, ['k1']), long: attempt('y'.repeat(INTERVIEW_ANSWER_MAX_CHARS)) } });
  });

  it('refuses an answer past the cap without losing one, and always leaves room for the marks', () => {
    const kept = fillWithAnswers();
    expect(kept).toBeGreaterThan(15);
    expect(Object.keys(interviewPractisedRecord.read().attempts ?? {})).toHaveLength(kept);
    for (let index = 0; index < 200; index += 1) {
      expect(setQuestionPractised(`a-question-with-a-long-enough-id-${index}`, { bank: 'amba-protocols', level: 'senior-staff' }, NOW)).toBe('saved');
    }
    expect(window.localStorage.getItem(INTERVIEW_PRACTISED_KEY)!.length).toBeLessThanOrEqual(INTERVIEW_PRACTISED_MAX_CHARS);
    // Resetting one makes room again.
    setInterviewAttempt('q-0', null);
    expect(setInterviewAttempt('q-new', { text: 'x'.repeat(INTERVIEW_ANSWER_MAX_CHARS), points: [] }, NOW)).toBe('saved');
  });
});

describe('merging attempts', () => {
  it('keeps both sides, the later answer winning for the same question', () => {
    const local = { questions: {}, attempts: { a: attempt('local a', 5), b: attempt('local b', 9) } };
    const incoming = { questions: {}, attempts: { a: attempt('newer a', 6), b: attempt('older b', 8), c: attempt('c', 1) } };
    expect(mergeInterviewPractised(local, incoming).attempts).toEqual({ a: incoming.attempts.a, b: local.attempts.b, c: incoming.attempts.c });
    expect(mergeInterviewPractised({ questions: {} }, { questions: {} })).toStrictEqual({ questions: {} });
  });

  it("keeps this browser's answers and the newest incoming ones that fit", () => {
    fillWithAnswers();
    setInterviewAttempt('q-0', null);
    const local = interviewPractisedRecord.read();
    const long = 'z'.repeat(3_000);
    const merged = mergeInterviewPractised(local, { questions: { m: { at: 1, ...MARK } }, attempts: { old: attempt(long, 1), new: attempt(long, 2) } });
    expect(merged.attempts).toMatchObject(local.attempts!);
    expect(merged.attempts).toHaveProperty('new');
    expect(JSON.stringify(merged.attempts).length).toBeLessThanOrEqual(INTERVIEW_ATTEMPTS_MAX_CHARS);
    expect(merged.questions).toHaveProperty('m');
  });

  it('counts typed answers in the preview of a backup, and a question with a mark and an answer once', () => {
    setInterviewAttempt('uvm-a', { text: 'Only an answer', points: [] }, NOW);
    const interviewItems = () => {
      const preview = previewLearnerData(serializeLearnerData(exportLearnerData({ now: NOW })), { now: NOW });
      if (!preview.ok) throw new Error(preview.error);
      return preview.areas.interview.items;
    };
    expect(interviewItems()).toBe(1);
    setQuestionPractised('uvm-a', MARK, NOW);
    setQuestionPractised('uvm-b', MARK, NOW);
    expect(interviewItems()).toBe(2);
  });

  it('counts the answers a merge left out for lack of room as skipped', () => {
    const long = 'z'.repeat(3_000);
    setInterviewAttempt('new', { text: long, points: [] }, 2);
    setInterviewAttempt('old', { text: long, points: [] }, 1);
    const bundle = exportLearnerData({ now: NOW });
    window.localStorage.clear();
    __resetRecordsForTests();
    fillWithAnswers();
    setInterviewAttempt('q-0', null);

    const report = importLearnerData(bundle, 'merge', { now: NOW });
    if (!report.ok) throw new Error(report.error);
    expect(interviewPractisedRecord.read().attempts).toHaveProperty('new');
    expect(interviewPractisedRecord.read().attempts).not.toHaveProperty('old');
    expect(report.areas.interview).toMatchObject({ imported: 1, skipped: 1 });

    // A backup whose only answer has no room brought nothing in.
    const onlyOld = { ...bundle, records: { [INTERVIEW_PRACTISED_KEY]: { v: 1, data: { questions: {}, attempts: { old: attempt(long, 1) } } } } };
    const second = importLearnerData(onlyOld, 'merge', { now: NOW });
    if (!second.ok) throw new Error(second.error);
    expect(second.areas.interview).toMatchObject({ imported: 0, skipped: 1 });
  });

  it("does not call an answer skipped when this browser's own later answer is kept", () => {
    setInterviewAttempt('uvm-a', { text: 'Earlier', points: [] }, 1);
    const bundle = exportLearnerData({ now: NOW });
    setInterviewAttempt('uvm-a', { text: 'Later', points: [] }, 2);
    const report = importLearnerData(bundle, 'merge', { now: NOW });
    if (!report.ok) throw new Error(report.error);
    expect(report.areas.interview).toMatchObject({ imported: 1, skipped: 0 });
    expect(interviewPractisedRecord.read().attempts?.['uvm-a'].text).toBe('Later');
  });

  it('travels in a backup file, and a time far in the future is set to now', () => {
    setInterviewAttempt('uvm-a', { text: 'From the laptop', points: ['k1'] }, NOW);
    const bundle = JSON.parse(JSON.stringify(exportLearnerData({ now: NOW })));
    bundle.records[INTERVIEW_PRACTISED_KEY].data.attempts['uvm-a'].savedAt = NOW + 1e10;
    window.localStorage.clear();
    __resetRecordsForTests();
    setInterviewAttempt('uvm-b', { text: 'From here', points: [] }, NOW);
    importLearnerData(bundle, 'merge', { now: NOW });
    expect(interviewPractisedRecord.read().attempts).toEqual({
      'uvm-a': attempt('From the laptop', NOW, ['k1']),
      'uvm-b': attempt('From here'),
    });
  });
});
