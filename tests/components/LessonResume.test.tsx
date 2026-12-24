/**
 * Resume inside a long lesson: the lesson saves the section being read and
 * offers it on the next visit, without scrolling by itself; Continue on the
 * dashboard and the curriculum page offers the same section; the inline
 * scripts keep the row's space exactly when the page will draw it.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DashboardPage from '@/app/(learning)/dashboard/page';
import CurriculumOverview from '@/components/curriculum/CurriculumOverview';
import LessonToc from '@/components/curriculum/LessonToc';
import LessonResume, { RESUME_ROW_BEFORE_READY } from '@/components/curriculum/LessonResume';
import { LESSON_RESUME_ATTRIBUTE, lessonResumeScript } from '@/components/curriculum/lesson-resume-script';
import { SECTION_DWELL_MS, SETTLED_DWELL_MS, dwellToReplace, resumeIndex } from '@/components/curriculum/lesson-reading';
import { RESUME_SECTION_BEFORE_READY } from '@/components/curriculum/Recommendations';
import { RESUME_SECTION_ATTRIBUTE, recentScriptLessons, resumeRecentScript } from '@/components/curriculum/resume-recent-script';
import { continueLessons } from '@/lib/continue-lesson-data';
import { curriculumData } from '@/lib/curriculum-data';
import { buildCurriculumOverview } from '@/lib/curriculum-overview';
import { readManifestTiers } from '@/lib/curriculum-scan';
import type { TocEntry } from '@/lib/curriculum/remark-heading-ids';
import { CURRICULUM_PROGRESS_KEY, LESSONS_KEY } from '@/lib/learner-store/keys';
import { __resetRecordsForTests } from '@/lib/learner-store/record';
import { lessonLogRecord, logLessonVisit } from '@/lib/learner-store/repositories/lessons';
import { __resetStorageForTests } from '@/lib/learner-store/storage';

(globalThis as typeof globalThis & { React?: typeof React }).React = React;

vi.mock('next/link', async () => {
  const { forwardRef } = await import('react');
  const MockLink = forwardRef<HTMLAnchorElement, React.ComponentProps<'a'>>(({ children, ...rest }, ref) => (
    <a ref={ref} {...rest}>
      {children}
    </a>
  ));
  MockLink.displayName = 'MockLink';
  return { __esModule: true, default: MockLink };
});

vi.mock('@/lib/persistence/target', () => ({
  usePersistenceTarget: () => ({ target: 'local', ready: true }),
  useAccountSession: () => ({ status: 'disabled', userId: null }),
  useServerFeature: () => false,
}));

const LESSONS = continueLessons();
const LESSON = LESSONS[5];
const PATH = LESSON.href;
const [MODULE, SLUG] = PATH.split('/').slice(-2);

const entries: TocEntry[] = [
  { id: 'quick-take', text: 'Quick Take', depth: 2, expert: false },
  { id: 'mental-model', text: 'Build Your Mental Model', depth: 2, expert: false },
  { id: 'corner-cases', text: 'Expert: corner cases', depth: 3, expert: true },
  { id: 'references', text: 'References', depth: 2, expert: false },
];

const tops: Record<string, number> = {};
const scrollIntoView = vi.fn();

/** Puts the reader in a section: it and every section before it are past the reading line. Null is above the first. */
function readerAt(id: string | null) {
  const current = entries.findIndex((entry) => entry.id === id);
  entries.forEach((entry, index) => {
    tops[entry.id] = index <= current ? -10 : 5000;
  });
}

function scrollTo(id: string | null) {
  readerAt(id);
  act(() => {
    window.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(20);
  });
}

const dwell = () => act(() => void vi.advanceTimersByTime(SECTION_DWELL_MS));
const saved = () => lessonLogRecord.read().lessons[PATH]?.section?.id;

function seed(section?: { id: string; text: string }, done = false) {
  const visit = { firstVisitedAt: 1_000, lastVisitedAt: 1_000, visits: 1, ...(section ? { section: { ...section, at: 1_000 } } : {}) };
  localStorage.setItem(LESSONS_KEY, JSON.stringify({ v: 1, data: { lessons: { [PATH]: visit } } }));
  localStorage.setItem(CURRICULUM_PROGRESS_KEY, JSON.stringify({ [MODULE]: { completedLessons: done ? [SLUG] : [], lastVisitedAt: 1_000, lastVisitedLesson: SLUG } }));
}

const CORNER = { id: 'corner-cases', text: 'corner cases' };
const REFERENCES = { id: 'references', text: 'References' };
const lesson = () => render(<LessonResume lessonPath={PATH} entries={entries} />);
const clearMarks = () => {
  for (const name of [LESSON_RESUME_ATTRIBUTE, RESUME_SECTION_ATTRIBUTE]) document.documentElement.removeAttribute(name);
};

beforeEach(() => {
  __resetStorageForTests();
  __resetRecordsForTests();
  localStorage.clear();
  clearMarks();
  scrollIntoView.mockClear();
  window.history.replaceState(null, '', '/');
  for (const entry of entries) {
    const heading = document.createElement('h2');
    heading.id = entry.id;
    heading.dataset.testHeading = '';
    heading.getBoundingClientRect = () => ({ top: tops[entry.id] }) as DOMRect;
    heading.scrollIntoView = scrollIntoView;
    document.body.appendChild(heading);
  }
  readerAt(null);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  clearMarks();
  document.querySelectorAll('[data-test-heading]').forEach((heading) => heading.remove());
});

describe('the rules', () => {
  it('finds a saved section that still exists and is not the start of the lesson', () => {
    expect(resumeIndex(entries, 'corner-cases')).toBe(2);
    expect(resumeIndex(entries, 'quick-take')).toBe(-1);
    expect(resumeIndex(entries, 'gone')).toBe(-1);
    expect(resumeIndex(entries, undefined)).toBe(-1);
  });

  it('asks for more than one short stay before a section ahead of the offered one replaces it', () => {
    // No offer, or the offered section reached: the usual dwell.
    expect(dwellToReplace(0, -1, -1)).toBe(SECTION_DWELL_MS);
    expect(dwellToReplace(3, 3, -1)).toBe(SECTION_DWELL_MS);
    // Before it: a long stay, or the usual one in a second section.
    expect(dwellToReplace(1, 3, -1)).toBe(SETTLED_DWELL_MS);
    expect(dwellToReplace(1, 3, 1)).toBe(SETTLED_DWELL_MS);
    expect(dwellToReplace(2, 3, 1)).toBe(SECTION_DWELL_MS);
    // The start of the lesson never does, and neither does no section.
    expect(dwellToReplace(0, 3, 1)).toBeNull();
    expect(dwellToReplace(-1, -1, -1)).toBeNull();
  });
});

describe('in the lesson', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('round trip: saves the section being read, and offers it on the next visit without scrolling', () => {
    logLessonVisit(PATH, 1_000);
    const first = lesson();
    expect(screen.queryByTestId('lesson-resume')).toBeNull();
    scrollTo('corner-cases');
    expect(saved()).toBeUndefined();
    dwell();
    expect(saved()).toBe('corner-cases');
    // Nothing is offered in the view that saved it.
    expect(screen.queryByTestId('lesson-resume')).toBeNull();
    first.unmount();

    readerAt(null);
    logLessonVisit(PATH, 2_000);
    lesson();
    const link = screen.getByRole('link', { name: 'Resume at corner cases' });
    expect(link).toHaveAttribute('href', '#corner-cases');
    dwell();
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(window.location.hash).toBe('');

    fireEvent.click(link);
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(window.location.hash).toBe('#corner-cases');
    expect(document.getElementById('corner-cases')).toHaveFocus();
  });

  it('saves nothing for a section only scrolled past, and nothing for the start of the lesson', () => {
    logLessonVisit(PATH, 1_000);
    lesson();
    scrollTo('mental-model');
    act(() => void vi.advanceTimersByTime(SECTION_DWELL_MS - 100));
    scrollTo('quick-take');
    dwell();
    expect(saved()).toBeUndefined();
  });

  it('keeps the saved place while the reader only opens the lesson and reads its first lines', () => {
    seed(REFERENCES);
    lesson();
    scrollTo('quick-take');
    act(() => void vi.advanceTimersByTime(SETTLED_DWELL_MS * 2));
    scrollTo('mental-model');
    dwell();
    scrollTo('quick-take');
    act(() => void vi.advanceTimersByTime(SETTLED_DWELL_MS * 2));
    expect(saved()).toBe('references');
  });

  it('replaces the saved place when the reader reads on through sections before it', () => {
    seed(REFERENCES);
    const view = lesson();
    scrollTo('mental-model');
    dwell();
    expect(saved()).toBe('references');
    scrollTo('corner-cases');
    dwell();
    expect(saved()).toBe('corner-cases');
    view.unmount();
    readerAt(null);
    lesson();
    expect(screen.getByRole('link', { name: 'Resume at corner cases' })).toBeInTheDocument();
  });

  it('replaces the saved place after a long stay in one section before it', () => {
    seed(REFERENCES);
    lesson();
    scrollTo('mental-model');
    act(() => void vi.advanceTimersByTime(SETTLED_DWELL_MS - 100));
    expect(saved()).toBe('references');
    act(() => void vi.advanceTimersByTime(100));
    expect(saved()).toBe('mental-model');
  });

  it.each(['column', 'sheet'] as const)('replaces the saved place when the reader picks an earlier section in "On this page" (%s)', (surface) => {
    seed(REFERENCES);
    render(
      <>
        <LessonResume lessonPath={PATH} entries={entries} />
        <LessonToc entries={entries} />
      </>,
    );
    if (surface === 'sheet') fireEvent.click(screen.getByRole('button', { name: /^On this page/ }));
    const list = screen.getByTestId(surface === 'sheet' ? 'lesson-contents-sheet' : 'lesson-toc-column');
    fireEvent.click(list.querySelector('a[href="#mental-model"]') as HTMLElement);
    scrollTo('mental-model');
    dwell();
    expect(saved()).toBe('mental-model');
  });

  it('keeps the saved place when the link in "On this page" opens a new tab or goes to the first section', () => {
    seed(REFERENCES);
    render(
      <>
        <LessonResume lessonPath={PATH} entries={entries} />
        <LessonToc entries={entries} />
      </>,
    );
    const column = screen.getByTestId('lesson-toc-column');
    fireEvent.click(column.querySelector('a[href="#mental-model"]') as HTMLElement, { metaKey: true });
    fireEvent.click(column.querySelector('a[href="#quick-take"]') as HTMLElement);
    scrollTo('quick-take');
    dwell();
    expect(saved()).toBe('references');
  });

  it('follows the reader once they reach the saved place, back up the lesson too', () => {
    seed(CORNER);
    lesson();
    scrollTo('mental-model');
    dwell();
    expect(saved()).toBe('corner-cases');
    scrollTo('references');
    dwell();
    expect(saved()).toBe('references');
    scrollTo('mental-model');
    dwell();
    expect(saved()).toBe('mental-model');
    // The offer does not move under the reader.
    expect(screen.getByRole('link', { name: 'Resume at corner cases' })).toBeInTheDocument();
  });

  it('forgets the place when the reader dismisses the offer', () => {
    seed(CORNER);
    lesson();
    fireEvent.click(screen.getByRole('button', { name: 'Forget this place in the lesson' }));
    expect(screen.queryByTestId('lesson-resume')).toBeNull();
    expect(saved()).toBeUndefined();
    scrollTo('mental-model');
    dwell();
    expect(saved()).toBe('mental-model');
  });

  it('a heading that no longer exists: no offer, and the place is forgotten so Continue stops naming it', () => {
    seed({ id: 'removed-heading', text: 'Removed heading' });
    lesson();
    expect(screen.queryByTestId('lesson-resume')).toBeNull();
    expect(saved()).toBeUndefined();
    expect(lessonLogRecord.read().lessons[PATH].visits).toBe(1);
  });

  it('offers nothing in a lesson marked done', () => {
    seed(CORNER, true);
    lesson();
    expect(screen.queryByTestId('lesson-resume')).toBeNull();
  });
});

describe('before first paint', () => {
  const run = (script: string) => {
    clearMarks();
    new Function(script)();
  };

  it('the lesson keeps the row only when the browser saved a section of this lesson and it is not done', () => {
    const marked = (path = PATH) => {
      run(lessonResumeScript(path));
      return document.documentElement.hasAttribute(LESSON_RESUME_ATTRIBUTE);
    };
    expect(marked()).toBe(false);
    seed();
    expect(marked()).toBe(false);
    seed(CORNER);
    expect(marked()).toBe(true);
    expect(marked(LESSONS[6].href)).toBe(false);
    seed(CORNER, true);
    expect(marked()).toBe(false);
    localStorage.setItem(LESSONS_KEY, '{not json');
    expect(marked()).toBe(false);
    expect(RESUME_ROW_BEFORE_READY).toContain(`[html[${LESSON_RESUME_ATTRIBUTE}]_&]:block`);
    expect(renderToString(<LessonResume lessonPath={PATH} entries={entries} />)).toContain('data-lesson-resume');
  });

  it('the curriculum page keeps the row only when the lesson to continue has a saved section', () => {
    const script = resumeRecentScript(recentScriptLessons(LESSONS));
    const marked = () => {
      run(script);
      return document.documentElement.hasAttribute(RESUME_SECTION_ATTRIBUTE);
    };
    expect(marked()).toBe(false);
    seed();
    expect(marked()).toBe(false);
    seed(CORNER);
    expect(marked()).toBe(true);
    // Done: Continue names the next lesson, which has no saved section.
    seed(CORNER, true);
    expect(marked()).toBe(false);
    expect(RESUME_SECTION_BEFORE_READY).toContain(`[html[${RESUME_SECTION_ATTRIBUTE}]_&]:block`);
  });
});

describe('beside Continue', () => {
  const tiers = buildCurriculumOverview({ data: curriculumData, tiers: readManifestTiers(), minutesByLesson: {}, labs: [], nextOf: () => undefined });
  const surfaces = {
    curriculum: () => <CurriculumOverview tiers={tiers} routes={[]} milestones={[]} planned={[]} continueLessons={LESSONS} />,
    dashboard: () => <DashboardPage />,
  };

  it.each(['curriculum', 'dashboard'] as const)('%s: offers the saved section, and Continue still opens the top', (name) => {
    seed(CORNER);
    render(surfaces[name]());
    expect(screen.getByRole('link', { name: 'Resume at corner cases' })).toHaveAttribute('href', `${PATH}#corner-cases`);
    expect(screen.getByTestId(`${name}-continue`)).toHaveAttribute('href', PATH);
  });

  it.each(['curriculum', 'dashboard'] as const)('%s: offers no section without one, or once the lesson is done', (name) => {
    seed();
    const { unmount } = render(surfaces[name]());
    expect(screen.queryByTestId('continue-resume-section')).toBeNull();
    unmount();
    seed(CORNER, true);
    __resetRecordsForTests();
    render(surfaces[name]());
    expect(screen.queryByTestId('continue-resume-section')).toBeNull();
  });
});
