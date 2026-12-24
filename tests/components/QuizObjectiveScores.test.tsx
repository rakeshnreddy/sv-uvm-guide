import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import Quiz from '@/components/ui/Quiz';
import { __resetRecordsForTests, __resetStorageForTests, assessmentRecord } from '@/lib/learner-store';

const LESSON = '/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index';
vi.mock('next/navigation', () => ({ usePathname: () => LESSON }));

const question = (name: string, objective?: number) => ({
  question: `Question ${name}?`,
  answers: [
    { text: `${name} right`, correct: true },
    { text: `${name} wrong`, correct: false },
  ],
  explanation: '',
  objective,
});

beforeEach(() => {
  window.localStorage.clear();
  __resetStorageForTests();
  __resetRecordsForTests();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

it('saves the score per objective when the quiz is finished, and replaces it on a retry', () => {
  render(<Quiz questions={[question('A', 1), question('B', 3), question('C', 3), question('D')]} />);
  const run = (picks: Record<string, 'right' | 'wrong'>) => {
    for (const [name, pick] of Object.entries(picks)) {
      fireEvent.click(screen.getByRole('button', { name: `${name} ${pick}` }));
      fireEvent.click(screen.getByRole('button', { name: 'Next Question' }));
    }
    return Object.values(assessmentRecord.read().quizzes)[0];
  };

  expect(run({ A: 'right', B: 'wrong', C: 'right', D: 'wrong' })).toMatchObject({
    last: 2,
    total: 4,
    objectives: { 1: [1, 1], 3: [1, 2] },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Retry quiz' }));
  expect(run({ A: 'wrong', B: 'right', C: 'right', D: 'right' })).toMatchObject({
    last: 3,
    attempts: 2,
    objectives: { 1: [0, 1], 3: [2, 2] },
  });
});
