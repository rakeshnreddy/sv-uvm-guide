import React from 'react';
import { renderToString } from 'react-dom/server';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  MissedQuestionsLane,
  NO_MISSED_QUESTIONS_MESSAGE,
} from '@/app/(learning)/dashboard/review/MissedQuestionsLane';
import FlashcardReviewPage from '@/app/(learning)/dashboard/review/page';
import Quiz from '@/components/ui/Quiz';
import { __resetRecordsForTests } from '@/lib/learner-store/record';
import { activityRecord } from '@/lib/learner-store/repositories/activity';
import {
  assessmentRecord,
  openMissedQuestions,
  quizQuestionId,
  recordQuizAnswer,
} from '@/lib/learner-store/repositories/assessments';
import { __resetStorageForTests } from '@/lib/learner-store/storage';
import { localDayKey } from '@/lib/learner-store/time';
import type { QuizBankModule } from '@/lib/quiz-bank';

const bank = vi.hoisted(() => ({ modules: {} as Record<string, unknown>, fail: new Set<string>(), calls: [] as string[] }));

vi.mock('next/navigation', () => ({ usePathname: () => '/curriculum/T1/M1/lesson-a' }));
vi.mock('@/lib/quiz-bank', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/quiz-bank')>()),
  loadQuizModule: async (moduleId: string) => {
    bank.calls.push(moduleId);
    if (bank.fail.has(moduleId)) throw new Error('chunk failed');
    return bank.modules[moduleId] ?? {};
  },
}));

const LESSON_A = '/curriculum/T1/M1/lesson-a';
const LESSON_B = '/curriculum/T1/M2/lesson-b';
const question = (name: string) => ({
  question: `Question ${name}?`,
  options: [`${name} right`, `${name} wrong`],
  correctAnswer: `${name} right`,
  explanation: `Explanation ${name}.`,
  feedback: { [`${name} wrong`]: `Why ${name} is wrong.` },
  objective: 2,
});
const MODULES: Record<string, QuizBankModule> = {
  M1: { [LESSON_A]: { title: 'Lesson A | Series', questions: [question('A1'), question('A2')] } },
  M2: { [LESSON_B]: { title: 'Lesson B', questions: [question('B1')] } },
};

/** Local time on a December day. The clock is set, not advanced. */
const setDay = (day: number) => vi.setSystemTime(new Date(2026, 11, day, 9));
const miss = (lessonPath: string, name: string, minutes = 0) =>
  recordQuizAnswer(lessonPath, quizQuestionId(`Question ${name}?`), false, Date.now() + minutes * 60_000);
const openCount = () => openMissedQuestions(assessmentRecord.read()).length;
const pick = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const show = async () => {
  render(<MissedQuestionsLane />);
  await act(async () => {});
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  setDay(1);
  __resetStorageForTests();
  __resetRecordsForTests();
  window.localStorage.clear();
  bank.modules = MODULES;
  bank.fail = new Set();
  bank.calls = [];
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.localStorage.clear();
});

describe('questions you missed', () => {
  it('has its own section on the review page, at the anchor the quiz links to', () => {
    const html = renderToString(<FlashcardReviewPage />);
    expect(html).toMatch(/<section id="missed-questions"/);
    expect(html).toContain('Questions you missed');
    expect(html).toContain('Loading your missed questions');
  });

  it('says how the list fills when nothing was missed, and downloads nothing', async () => {
    await show();
    expect(screen.getByText(NO_MISSED_QUESTIONS_MESSAGE)).toBeInTheDocument();
    expect(bank.calls).toEqual([]);
  });

  it('asks a missed question again with its feedback, and clears it after right answers on two days', async () => {
    miss(LESSON_A, 'A1');
    await show();
    expect(screen.getByRole('heading', { level: 3, name: 'Question A1?' })).toBeInTheDocument();
    expect(screen.getByText('1 question to answer today')).toBeInTheDocument();
    expect(screen.getByTestId('quiz-objective')).toHaveTextContent('Objective 2');
    expect(screen.getByRole('link', { name: 'Lesson A' })).toHaveAttribute('href', LESSON_A);

    pick('A1 right');
    expect(screen.getByRole('status')).toHaveTextContent('Correct!');
    expect(screen.getByRole('status')).toHaveTextContent('Explanation A1.');
    expect(screen.getByRole('status')).toHaveTextContent('This question comes back tomorrow.');
    expect(screen.getByText('1 question to answer today')).toBeInTheDocument();
    pick('Next');
    const done = screen.getByText('Done for today. 1 question you answered correctly comes back tomorrow.');
    expect(done).toHaveFocus();
    cleanup();

    setDay(2);
    await show();
    pick('A1 right');
    expect(screen.getByRole('status')).toHaveTextContent('Right on two different days, so this question is off your list.');
    pick('Next');
    expect(screen.getByText(NO_MISSED_QUESTIONS_MESSAGE)).toBeInTheDocument();
    expect(openCount()).toBe(0);
    expect(activityRecord.read().days[localDayKey(Date.now())]).toEqual({ review: 1 });
  });

  it('keeps a question missed again, and asks the others first', async () => {
    miss(LESSON_A, 'A1', -20);
    miss(LESSON_B, 'B1', -10);
    await show();
    expect(bank.calls.sort()).toEqual(['M1', 'M2']);
    pick('A1 wrong');
    expect(screen.getByRole('status')).toHaveTextContent('Why A1 is wrong.');
    expect(screen.getByRole('status')).toHaveTextContent('This question stays on your list.');
    expect(screen.getByText('2 questions to answer today')).toBeInTheDocument();
    pick('Next');
    expect(screen.getByRole('heading', { level: 3, name: 'Question B1?' })).toHaveFocus();
    pick('B1 right');
    pick('Next');
    expect(screen.getByRole('heading', { level: 3, name: 'Question A1?' })).toBeInTheDocument();
  });

  it('drops a question that was reworded, or whose module is gone, and keeps the rest', async () => {
    miss(LESSON_A, 'old wording');
    miss(LESSON_A, 'A2');
    miss('/curriculum/T1/Gone/index', 'X');
    await show();
    expect(screen.getByRole('heading', { level: 3, name: 'Question A2?' })).toBeInTheDocument();
    expect(screen.getByText('1 question to answer today')).toBeInTheDocument();
    expect(assessmentRecord.read().missed).toEqual({
      [LESSON_A]: { [quizQuestionId('Question A2?')]: { missedAt: expect.any(Number) } },
    });
  });

  it('offers a retry when a module cannot be downloaded, and drops nothing', async () => {
    miss(LESSON_A, 'A1');
    bank.fail.add('M1');
    await show();
    expect(screen.getByText(/couldn't be loaded/)).toBeInTheDocument();
    expect(screen.queryByText(NO_MISSED_QUESTIONS_MESSAGE)).not.toBeInTheDocument();
    expect(openCount()).toBe(1);

    bank.fail.clear();
    await act(async () => pick('Try again'));
    expect(screen.getByRole('heading', { level: 3, name: 'Question A1?' })).toHaveFocus();
  });
});

describe('arriving from a link to the section', () => {
  let resize: () => void;
  const scrollIntoView = vi.fn();
  const showInSection = async (hash: string) => {
    window.history.replaceState(null, '', `/dashboard/review${hash}`);
    miss(LESSON_A, 'A1');
    render(
      <section id="missed-questions">
        <MissedQuestionsLane />
      </section>,
    );
    await act(async () => {});
  };

  beforeEach(() => {
    resize = () => {};
    scrollIntoView.mockClear();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        private live = true;
        constructor(callback: () => void) {
          resize = () => {
            if (this.live) callback();
          };
        }
        observe() {}
        unobserve() {}
        disconnect() {
          this.live = false;
        }
      },
    );
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    delete (Element.prototype as Partial<Element>).scrollIntoView;
    window.history.replaceState(null, '', '/');
  });

  it('keeps the section in place while the page grows, until the learner acts', async () => {
    await showInSection('#missed-questions');
    resize();
    resize();
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById('missed-questions'));

    fireEvent.wheel(window);
    resize();
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('never scrolls a page opened without the anchor', async () => {
    await showInSection('');
    resize();
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});

describe('question text', () => {
  it('can break a long code token anywhere, and keeps the options at full strength after an answer', async () => {
    miss(LESSON_A, 'A1');
    await show();
    expect(screen.getByRole('heading', { level: 3, name: 'Question A1?' })).toHaveClass('[overflow-wrap:anywhere]');
    pick('A1 wrong');
    for (const text of ['Why A1 is wrong.', 'Explanation A1.', 'This question stays on your list.']) {
      expect(screen.getByText(text)).toHaveClass('[overflow-wrap:anywhere]');
    }
    const right = screen.getByText('correct answer').closest('button');
    expect(right).toHaveClass('disabled:opacity-100');
    expect(right).not.toHaveClass('disabled:opacity-50');
  });
});

describe('the lesson quiz', () => {
  const questions = [question('A1'), question('A2')];

  it('lists a miss at once, says so at the end, and the review page asks it', async () => {
    render(<Quiz questions={questions} />);
    pick('A1 wrong');
    // Before the quiz is finished: leaving now keeps the miss.
    expect(openCount()).toBe(1);
    pick('Next Question');
    pick('A2 right');
    pick('Next Question');
    expect(screen.getByTestId('quiz-missed-note')).toHaveTextContent(
      'The question you missed is on your Review page until you answer it correctly on two different days.',
    );
    expect(screen.getByRole('link', { name: 'Review page' })).toHaveAttribute('href', '/dashboard/review#missed-questions');
    cleanup();

    await show();
    expect(screen.getByRole('heading', { level: 3, name: 'Question A1?' })).toBeInTheDocument();
  });

  it('counts a right answer in the lesson, and shows no note when nothing was missed', () => {
    miss(LESSON_A, 'A1', -60);
    render(<Quiz questions={questions} />);
    pick('A1 right');
    pick('Next Question');
    pick('A2 right');
    pick('Next Question');
    expect(screen.queryByTestId('quiz-missed-note')).not.toBeInTheDocument();
    expect(openMissedQuestions(assessmentRecord.read())[0].entry.correctAt).toBe(Date.now());
  });
});
