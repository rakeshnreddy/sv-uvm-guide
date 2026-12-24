import React from 'react';
import { renderToString } from 'react-dom/server';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import CheckpointPage, { dynamicParams, generateMetadata, generateStaticParams } from '@/app/(learning)/quiz/checkpoint/[tier]/page';
import { CheckpointQuiz } from '@/components/assessment/CheckpointQuiz';
import type { StaticTier } from '@/lib/learner-stats';
import { __resetRecordsForTests } from '@/lib/learner-store/record';
import { assessmentRecord, openMissedQuestions } from '@/lib/learner-store/repositories/assessments';
import { __resetStorageForTests } from '@/lib/learner-store/storage';

(globalThis as { React?: typeof React }).React = React;

const bank = vi.hoisted(() => ({ fail: false }));

vi.mock('next/navigation', () => ({
  usePathname: () => '/quiz/checkpoint/t1',
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));
vi.mock('@/lib/quiz-bank', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/quiz-bank')>()),
  loadQuizModule: async (moduleId: string) => {
    if (bank.fail) throw new Error('chunk failed');
    return {
      [`/curriculum/T1/${moduleId}/index`]: {
        title: moduleId,
        questions: [1, 2].map((n) => ({
          question: `${moduleId} question ${n}?`,
          options: ['right', 'wrong'],
          correctAnswer: 'right',
          explanation: `Because ${moduleId}.`,
          objective: 1,
        })),
      },
    };
  },
}));

// Ten modules of two questions: one checkpoint asks all twenty.
const TIER: StaticTier = {
  id: 'T1',
  number: 1,
  label: 'Tier 1: Test',
  modules: Array.from({ length: 10 }, (_, n) => ({
    id: `M${n}`,
    code: `M${n}`,
    title: `Module ${n}`,
    tierId: 'T1',
    lessons: [{ slug: 'index', title: `Lesson ${n}`, href: `/curriculum/T1/M${n}/index` }],
  })),
};

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const heading = () => screen.getByRole('heading', { level: 3 });

/** Answers every question; the ones of `wrongModule` wrong. */
function answerAll(wrongModule?: string) {
  for (let n = 1; n <= 20; n += 1) {
    expect(screen.getByTestId('quiz-counter')).toHaveTextContent(`Question ${n} of 20`);
    expect(heading()).toHaveFocus();
    click(wrongModule && heading().textContent?.startsWith(wrongModule) ? 'wrong' : 'right');
    click(n === 20 ? 'See your result' : 'Next question');
  }
}

beforeEach(() => {
  __resetStorageForTests();
  __resetRecordsForTests();
  window.localStorage.clear();
  bank.fail = false;
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new Error('a checkpoint sends nothing'))));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.localStorage.clear();
});

describe('/quiz/checkpoint/[tier]', () => {
  it('has one static page per tier, with its true question and module counts', () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual([{ tier: 't1' }, { tier: 't2' }, { tier: 't3' }, { tier: 't4' }]);
    for (const params of generateStaticParams()) {
      const html = renderToString(<CheckpointPage params={params} />);
      expect(html).toMatch(/<h1[^>]*>Tier \d: \w+ checkpoint<\/h1>/);
      expect(html).toContain('Start the checkpoint');
      expect(html.match(/href="\/quiz\/checkpoint\/t\d"/g)).toHaveLength(3);
      expect(generateMetadata({ params }).title).toMatch(/^Tier \d: \w+ checkpoint$/);
    }
    expect(() => CheckpointPage({ params: { tier: 't9' } })).toThrow('NEXT_NOT_FOUND');
  });
});

describe('CheckpointQuiz', () => {
  it('scores by module, links the lesson behind a miss, and saves only in this browser', async () => {
    render(<CheckpointQuiz tier={TIER} />);
    await act(async () => click('Start the checkpoint'));
    answerAll('M3');

    const result = screen.getByRole('heading', { level: 2, name: '18 of 20 correct (90%)' });
    expect(result).toHaveFocus();
    const missed = screen.getByRole('list', { name: 'Modules with a miss' });
    expect(within(missed).getAllByRole('listitem')).toHaveLength(1);
    expect(missed).toHaveTextContent('M3: Module 30 of 2 correct');
    expect(within(missed).getByRole('link', { name: 'Reread M3: Lesson 3' })).toHaveAttribute('href', '/curriculum/T1/M3/index');
    expect(within(screen.getByRole('list', { name: 'Modules with no miss' })).getAllByRole('listitem')).toHaveLength(9);
    expect(screen.getByRole('link', { name: 'Review page' })).toHaveAttribute('href', '/dashboard/review#missed-questions');

    expect(assessmentRecord.read().checkpoints?.[1]).toMatchObject({ last: 18, total: 20, attempts: 1 });
    expect(openMissedQuestions(assessmentRecord.read()).map((item) => item.lessonPath)).toEqual(Array(2).fill('/curriculum/T1/M3/index'));
    expect(fetch).not.toHaveBeenCalled();
  });

  it('shows the explanation and the lesson only after an answer, and no objective number', async () => {
    render(<CheckpointQuiz tier={TIER} />);
    await act(async () => click('Start the checkpoint'));
    const code = heading().textContent!.slice(0, 2);
    expect(screen.queryByText(/^From /)).not.toBeInTheDocument();
    expect(screen.queryByTestId('quiz-objective')).not.toBeInTheDocument();
    click('right');
    expect(screen.getByRole('status')).toHaveTextContent(`Because ${code}.`);
    expect(screen.getByRole('status')).toHaveTextContent(`From ${code}: Lesson ${code[1]}.`);
  });

  it('shows the last result on the next visit, and saves no score for an attempt left part way', async () => {
    render(<CheckpointQuiz tier={TIER} />);
    await act(async () => click('Start the checkpoint'));
    answerAll('M3');
    await act(async () => click('Take it again'));
    click('wrong');
    cleanup();

    render(<CheckpointQuiz tier={TIER} />);
    const last = screen.getByTestId('checkpoint-last-result');
    expect(last).toHaveTextContent('18 of 20 correct.');
    expect(within(last).getByRole('link', { name: 'Reread M3: Lesson 3' })).toBeInTheDocument();
    expect(assessmentRecord.read().checkpoints?.[1].attempts).toBe(1);
  });

  it('offers a retry when the questions cannot be downloaded', async () => {
    bank.fail = true;
    render(<CheckpointQuiz tier={TIER} />);
    await act(async () => click('Start the checkpoint'));
    expect(screen.getByRole('status')).toHaveTextContent("The questions couldn't be loaded.");
    bank.fail = false;
    await act(async () => click('Try again'));
    expect(screen.getByTestId('quiz-counter')).toHaveTextContent('Question 1 of 20');
  });
});
