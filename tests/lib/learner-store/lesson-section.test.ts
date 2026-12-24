/** The section saved on a lesson visit: round trip, records from before it existed, damaged values and merging. */
import { beforeEach, describe, expect, it } from 'vitest';

import { resumeSection } from '@/lib/continue-lesson';
import { LESSONS_KEY } from '@/lib/learner-store/keys';
import { __resetRecordsForTests } from '@/lib/learner-store/record';
import {
  LESSON_SECTION_TEXT_MAX_CHARS,
  lessonLogRecord,
  logLessonVisit,
  mergeLessonLog,
  parseLessonLog,
  saveLessonSection,
} from '@/lib/learner-store/repositories/lessons';
import { __resetStorageForTests } from '@/lib/learner-store/storage';

const PATH = '/curriculum/T1_Foundational/F1A_The_Cost_of_Bugs/index';
const visit = { firstVisitedAt: 1, lastVisitedAt: 5, visits: 2 };
const section = { id: 'common-mistakes', text: 'Common mistakes', at: 7 };

beforeEach(() => {
  __resetStorageForTests();
  __resetRecordsForTests();
  localStorage.clear();
});

describe('the saved section of a lesson', () => {
  it('is stored with the visit, survives a reload and the next visit', () => {
    logLessonVisit(PATH, 1);
    expect(saveLessonSection(PATH, { id: section.id, text: section.text }, 7)).toBe('saved');
    __resetRecordsForTests();
    expect(lessonLogRecord.read().lessons[PATH].section).toEqual(section);
    logLessonVisit(PATH, 9);
    expect(lessonLogRecord.read().lessons[PATH]).toEqual({ firstVisitedAt: 1, lastVisitedAt: 9, visits: 2, section });
    saveLessonSection(PATH, null, 10);
    expect(lessonLogRecord.read().lessons[PATH]).toEqual({ firstVisitedAt: 1, lastVisitedAt: 9, visits: 2 });
  });

  it('creates no visit of its own, and writes nothing when the section is already saved', () => {
    saveLessonSection(PATH, section, 7);
    expect(localStorage.getItem(LESSONS_KEY)).toBeNull();
    logLessonVisit(PATH, 1);
    saveLessonSection(PATH, section, 7);
    const raw = localStorage.getItem(LESSONS_KEY);
    saveLessonSection(PATH, section, 8);
    expect(localStorage.getItem(LESSONS_KEY)).toBe(raw);
  });

  it('cuts a very long heading short instead of losing the place', () => {
    logLessonVisit(PATH, 1);
    saveLessonSection(PATH, { id: 'long', text: 'x'.repeat(500) }, 7);
    expect(lessonLogRecord.read().lessons[PATH].section?.text).toHaveLength(LESSON_SECTION_TEXT_MAX_CHARS);
  });

  it('loads a record saved before sections existed', () => {
    localStorage.setItem(LESSONS_KEY, JSON.stringify({ v: 1, data: { lessons: { [PATH]: visit } } }));
    expect(lessonLogRecord.read()).toEqual({ lessons: { [PATH]: visit } });
    expect(resumeSection(lessonLogRecord.read(), {}, PATH)).toBeNull();
  });

  it.each([
    ['no object', 'common-mistakes'],
    ['an empty id', { ...section, id: '' }],
    ['an id with a space', { ...section, id: 'a b' }],
    ['no text', { id: 'a', at: 7 }],
    ['no time', { id: 'a', text: 'A' }],
  ])('drops a damaged section and keeps the visit: %s', (_name, damaged) => {
    expect(parseLessonLog({ lessons: { [PATH]: { ...visit, section: damaged } } })).toEqual({ lessons: { [PATH]: visit } });
  });

  it('keeps the section saved last when two records are combined', () => {
    const older = { lessons: { [PATH]: { ...visit, section } } };
    const newer = { lessons: { [PATH]: { ...visit, section: { id: 'later', text: 'Later', at: 20 } } } };
    const without = { lessons: { [PATH]: visit } };
    expect(mergeLessonLog(older, newer).lessons[PATH].section?.id).toBe('later');
    expect(mergeLessonLog(newer, older).lessons[PATH].section?.id).toBe('later');
    expect(mergeLessonLog(older, without).lessons[PATH].section).toEqual(section);
    expect(mergeLessonLog(without, without).lessons[PATH]).toEqual(visit);
  });

  it('is not offered for a lesson marked done', () => {
    const log = { lessons: { [PATH]: { ...visit, section } } };
    expect(resumeSection(log, {}, PATH)).toEqual(section);
    expect(resumeSection(log, { F1A_The_Cost_of_Bugs: { completedLessons: ['index'] } }, PATH)).toBeNull();
  });
});
