import fs from 'node:fs';
import path from 'node:path';

import { act, fireEvent, render, screen, within } from '@testing-library/react';
import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import Quiz from '@/components/ui/Quiz';
import { shuffleOptionOrder } from '@/components/ui/quiz-option-order';

vi.mock('next/navigation', () => ({ usePathname: () => null }));

const makeQuestion = (name: string, correctIndex: number) => ({
  question: `Question ${name}?`,
  answers: [0, 1, 2, 3].map((index) => ({
    text: `${name}-option-${index}`,
    correct: index === correctIndex,
    feedback: `Feedback for ${name}-option-${index}`,
  })),
  explanation: `Explanation ${name}`,
});
const questions = [makeQuestion('P', 1), makeQuestion('Q', 3)];
const authored = (name: string) => [0, 1, 2, 3].map((index) => `${name}-option-${index}`);

const optionTexts = (container: HTMLElement) =>
  within(container)
    .getAllByRole('button')
    .map((button) => button.textContent ?? '')
    .filter((text) => text.includes('-option-'));

const answer = (container: HTMLElement, text: string) =>
  fireEvent.click(within(container).getByRole('button', { name: text }));

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('shuffleOptionOrder', () => {
  it('returns every index once', () => {
    for (let count = 0; count <= 6; count += 1) {
      const order = shuffleOptionOrder(count);
      expect([...order].sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, i) => i));
    }
  });

  it('can put any option at any position', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 2000; i += 1) {
      shuffleOptionOrder(4).forEach((option, position) => seen.add(`${option}@${position}`));
    }
    expect(seen.size).toBe(16);
  });

  it.each([0, 0.3, 0.5, 0.999999])('never repeats the previous order, whatever random returns (%s)', (value) => {
    const random = () => value;
    for (const count of [2, 3, 4, 5]) {
      const previous = shuffleOptionOrder(count, undefined, random);
      const next = shuffleOptionOrder(count, previous, random);
      expect(next).not.toEqual(previous);
      expect([...next].sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, i) => i));
    }
  });
});

describe('Quiz option order', () => {
  it('shuffles after mount and draws a different order for every question on retry', () => {
    const { container } = render(<Quiz questions={questions as never} />);
    const runThrough = () => {
      const orders: string[][] = [];
      for (const name of ['P', 'Q']) {
        orders.push(optionTexts(container));
        expect([...orders[orders.length - 1]].sort()).toEqual(authored(name));
        answer(container, `${name}-option-0`);
        fireEvent.click(screen.getByText('Next Question'));
      }
      return orders;
    };

    let previous = runThrough();
    for (let retry = 0; retry < 10; retry += 1) {
      fireEvent.click(screen.getByText('Retry quiz'));
      const next = runThrough();
      expect(next[0]).not.toEqual(previous[0]);
      expect(next[1]).not.toEqual(previous[1]);
      previous = next;
    }
  });

  it('scores the option, not its position, and shows the feedback of the option picked', () => {
    // With random() = 0 the shuffle moves every option: 0,1,2,3 becomes 1,2,3,0.
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const { container } = render(<Quiz questions={questions as never} />);
    expect(optionTexts(container)).toEqual(['P-option-1', 'P-option-2', 'P-option-3', 'P-option-0']);

    // Authored position of the right answer (index 1) now holds a wrong one.
    fireEvent.click(within(container).getAllByRole('button')[1]);
    screen.getByText('Incorrect.');
    screen.getByText('Feedback for P-option-2');
    expect(screen.getByText('correct answer').closest('button')).toHaveTextContent('P-option-1');
    fireEvent.click(screen.getByText('Next Question'));

    answer(container, 'Q-option-3');
    screen.getByText('Correct!');
    screen.getByText('Feedback for Q-option-3');
    fireEvent.click(screen.getByText('Next Question'));
    screen.getByText(/You answered 1 of 2 correctly/);
  });

  it('gives full marks for the right options on every retry', () => {
    const { container } = render(<Quiz questions={questions as never} />);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      answer(container, 'P-option-1');
      fireEvent.click(screen.getByText('Next Question'));
      answer(container, 'Q-option-3');
      fireEvent.click(screen.getByText('Next Question'));
      screen.getByText(/You answered 2 of 2 correctly/);
      fireEvent.click(screen.getByText('Retry quiz'));
    }
  });

  it('keeps the order while the learner answers, even when the parent passes an equal new array', () => {
    const { container, rerender } = render(<Quiz questions={questions as never} />);
    const before = optionTexts(container);
    const random = vi.spyOn(Math, 'random');
    rerender(<Quiz questions={structuredClone(questions) as never} />);
    expect(optionTexts(container)).toEqual(before);
    answer(container, 'P-option-0');
    // The button of a wrong pick's right answer gains a "correct answer" mark; compare the option part.
    expect(optionTexts(container).map((text) => text.slice(0, 'P-option-0'.length))).toEqual(before);
    expect(random).not.toHaveBeenCalled();
  });

  it('hydrates the authored order without a warning, then shuffles', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const onRecoverableError = vi.fn();
    const element = <Quiz questions={questions as never} />;
    const container = document.createElement('div');
    document.body.appendChild(container);
    container.innerHTML = renderToString(element);
    expect(optionTexts(container)).toEqual(authored('P'));
    const serverButtons = within(container).getAllByRole('button');

    let root: ReturnType<typeof hydrateRoot> | undefined;
    await act(async () => {
      root = hydrateRoot(container, element, { onRecoverableError });
    });

    expect(optionTexts(container)).toEqual(['P-option-1', 'P-option-2', 'P-option-3', 'P-option-0']);
    // The server's buttons were kept and moved, not thrown away and drawn again.
    expect(new Set(within(container).getAllByRole('button'))).toEqual(new Set(serverButtons));
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    await act(async () => root?.unmount());
  });
});

describe('lesson quiz wording', () => {
  // An explanation that names an option by its place is wrong once the options are shuffled.
  const POSITIONAL =
    /\b(?:[Ff]irst|[Ss]econd|[Tt]hird|[Ff]ourth|[Ll]ast)\s+(?:(?:two|three)\s+)?(?:option|choice|distractor)s?\b|\b(?:[Oo]ption|[Cc]hoice|[Dd]istractor|[Aa]nswer)s?\s+(?:[A-D]|[1-4])\b|\b(?:[Aa]ll|[Nn]one|[Bb]oth|[Nn]either) of the (?:above|below)\b/;
  /** A quiz line without the wording of its question and option texts, which may use these words for the subject itself. */
  const commentary = (line: string) => line.replace(/^\s*question:.*$/, '').replace(/\btext:\s*"(?:[^"\\]|\\.)*"/g, '');

  it('never names an option by its position', () => {
    const root = path.join(process.cwd(), 'content', 'curriculum');
    const lessons = fs
      .readdirSync(root, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.mdx'));
    const found: string[] = [];
    let quizzes = 0;
    for (const lesson of lessons) {
      const source = fs.readFileSync(path.join(root, lesson), 'utf8');
      for (const { index: start } of source.matchAll(/<Quiz\b/g)) {
        quizzes += 1;
        const end = source.indexOf('/>\n', start);
        const quiz = source.slice(start, end === -1 ? undefined : end);
        quiz.split('\n').forEach((rawLine, offset) => {
          const line = commentary(rawLine);
          if (!POSITIONAL.test(line)) return;
          found.push(`${lesson}:${source.slice(0, start).split('\n').length + offset}: ${POSITIONAL.exec(line)?.[0]}`);
        });
      }
    }
    expect(quizzes).toBeGreaterThan(80);
    expect(found).toEqual([]);
    // Every lesson file is read; on a loaded machine that passes the 5 s default.
  }, 60_000);
});
