import { describe, expect, it } from 'vitest';

import { loadInterviewBanks } from '@/app/(learning)/interview-prep/interview-banks';
import { pointKey, splitRubric } from '@/components/interview/rubric-points';

const texts = (rubric: string) => splitRubric(rubric)?.groups.map((group) => [group.label, group.points.map((point) => point.text)]);

/** The words of a text, without the marks and small words the split may drop. */
const words = (text: string) => text.toLowerCase().match(/[a-z0-9_$§]{3,}/g) ?? [];

describe('splitting a rubric into points', () => {
  it('splits at semicolons, drops the opener and keeps the weak answer as a note', () => {
    const split = splitRubric('Strong: knows `a; b` and (c; d); and it names "x; y"; predicts 2. Weak: guesses; stops.');
    expect(split?.groups).toEqual([
      {
        points: ['Knows `a; b` and (c; d)', 'Names "x; y"', 'Predicts 2'].map((text) => ({ key: pointKey(text), text })),
      },
    ]);
    expect(split?.notes).toEqual(['Weak: guesses; stops.']);
  });

  it('reads numbered points and keeps labels that add something', () => {
    expect(texts('A strong answer gives an order: (1) read the log; (2) reproduce it.\n\nExtra credit: a trace.')).toEqual([
      [undefined, ['Gives an order', 'Read the log', 'Reproduce it']],
      ['Extra credit', ['A trace']],
    ]);
    expect(texts('Must have: VALID holds; READY may wait.')).toEqual([['Must have', ['VALID holds', 'READY may wait']]]);
  });

  it('keeps the case of values and code', () => {
    expect(texts('Strong: x, 1, x with reasons; randc cycles; `reg` is a variable.')).toEqual([
      [undefined, ['x, 1, x with reasons', 'randc cycles', '`reg` is a variable']],
    ]);
  });

  it('does not split a rubric with a list, a table or code', () => {
    expect(splitRubric('- one\n- two')).toBeNull();
    expect(splitRubric('```\nx;\n```')).toBeNull();
    expect(splitRubric('| a | b |')).toBeNull();
    expect(splitRubric('  ')).toBeNull();
  });

  it('gives every question in the banks points with distinct keys, and loses none of the rubric', () => {
    const questions = loadInterviewBanks().flatMap((bank) => bank.levels.flatMap((group) => group.questions));
    expect(questions.length).toBeGreaterThan(150);
    for (const question of questions) {
      const split = splitRubric(question.rubric);
      if (!split) throw new Error(`${question.id}: the rubric has no points`);
      const points = split.groups.flatMap((group) => group.points);
      expect(points.length, question.id).toBeGreaterThan(0);
      expect(points.length, question.id).toBeLessThanOrEqual(20);
      expect(new Set(points.map((point) => point.key)).size, question.id).toBe(points.length);
      for (const point of points) expect(point.text.split('`').length % 2, `${question.id}: ${point.text}`).toBe(1);
      const kept = new Set(words([...split.groups.map((group) => group.label ?? ''), ...points.map((point) => point.text), ...split.notes].join(' ')));
      const lost = words(question.rubric).filter((word) => !kept.has(word) && !['strong', 'answer', 'answers', 'plan', 'review', 'strategy', 'and'].includes(word));
      expect(lost, question.id).toEqual([]);
    }
  });
});
