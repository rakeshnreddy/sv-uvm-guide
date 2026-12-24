import { beforeAll, describe, expect, it } from 'vitest';

import { curriculumData } from '@/lib/curriculum-data';
import { buildCurriculumTotals } from '@/lib/learner-stats';
import { loadQuizModule, moduleOfLessonPath, type QuizBankModule } from '@/lib/quiz-bank';
import { checkpointModuleScores, checkpointSize, drawCheckpoint, standsAlone } from '@/lib/tier-checkpoint';

const TIERS = buildCurriculumTotals(curriculumData);

/** A repeatable random source (mulberry32). */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const banks = new Map<string, QuizBankModule[]>();

beforeAll(async () => {
  for (const tier of TIERS) banks.set(tier.id, await Promise.all(tier.modules.map((mod) => loadQuizModule(mod.id))));
}, 60_000);

describe.each(TIERS.map((tier) => [tier.label, tier] as const))('the draw of %s', (_label, tier) => {
  const draw = (seed: number, seen?: ReadonlySet<string>) => drawCheckpoint(banks.get(tier.id)!, seen, seeded(seed));

  it('asks every module at least once and none more than twice, about 20 questions, none repeated', () => {
    for (let seed = 0; seed < 25; seed += 1) {
      const questions = draw(seed);
      expect(questions).toHaveLength(checkpointSize(tier.modules.length));
      expect(questions.length).toBeGreaterThanOrEqual(20);
      expect(questions.length).toBeLessThanOrEqual(30);
      expect(new Set(questions.map((item) => `${item.lessonPath}#${item.questionId}`)).size).toBe(questions.length);

      const perModule = new Map<string, number>();
      for (const item of questions) {
        const mod = moduleOfLessonPath(item.lessonPath);
        perModule.set(mod, (perModule.get(mod) ?? 0) + 1);
        expect(standsAlone(item.question.question)).toBe(true);
        expect(item.question.options).toContain(item.question.correctAnswer);
        expect([...item.order].sort((a, b) => a - b)).toEqual(item.question.options.map((_, index) => index));
      }
      expect([...perModule.keys()].sort()).toEqual(tier.modules.map((mod) => mod.id).sort());
      expect(Math.max(...perModule.values())).toBeLessThanOrEqual(2);
    }
  });

  it('mixes the modules, and repeats no question in the next draw', () => {
    const first = draw(1);
    const order = first.map((item) => moduleOfLessonPath(item.lessonPath));
    expect(order.every((mod, index) => index === 0 || mod !== order[index - 1])).toBe(true);
    expect(order.slice(0, tier.modules.length)).not.toEqual(tier.modules.map((mod) => mod.id));

    const seen = new Set(first.map((item) => item.questionId));
    expect(draw(2, seen).filter((item) => seen.has(item.questionId))).toEqual([]);
  });
});

describe('the questions a checkpoint can draw', () => {
  const texts = () =>
    [...banks.values()].flat().flatMap((mod) => Object.values(mod).flatMap((lesson) => lesson.questions.map((item) => item.question)));

  it.each([
    'make it work',
    'worked example',
    "the explorer's bench",
    'push further',
    'bug hunt',
    'the working solution',
    'the m1 bench',
    'the layered fifo bench',
    'the hand-built',
    'late-flag',
    'mem_err_catcher',
  ])('never name "%s", which only the lesson page shows', (phrase) => {
    const naming = texts().filter((text) => text.toLowerCase().includes(phrase));
    expect(naming).not.toEqual([]);
    expect(naming.filter(standsAlone)).toEqual([]);
  });

  it('never follow on from the question before', () => {
    const followUps = texts().filter((text) => /^(?:(?:on )?(?:the )?same|now) /i.test(text));
    expect(followUps).not.toEqual([]);
    expect(followUps.filter(standsAlone)).toEqual([]);
  });

  it('still leave every module two draws of two questions', () => {
    const short = TIERS.flatMap((tier) =>
      tier.modules.filter((_, index) => {
        const lessons = Object.values(banks.get(tier.id)![index]);
        return lessons.flatMap((lesson) => lesson.questions).filter((item) => standsAlone(item.question)).length < 4;
      }),
    );
    expect(short.map((mod) => mod.id)).toEqual([]);
  });
});

describe('drawCheckpoint', () => {
  const question = (text: string) => ({ question: text, options: ['a', 'b'], correctAnswer: 'a', explanation: '' });

  it('takes the second question of a module from another lesson', () => {
    const lessons: QuizBankModule = {
      '/curriculum/T/M/one': { title: 'One', questions: [question('1a'), question('1b'), question('1c')] },
      '/curriculum/T/M/two': { title: 'Two', questions: [question('2a')] },
    };
    for (let seed = 0; seed < 10; seed += 1) {
      const [first, second] = drawCheckpoint([lessons], undefined, seeded(seed));
      expect(first.lessonPath).not.toBe(second.lessonPath);
    }
  });

  it('leaves out questions that lean on their lesson page', () => {
    for (const text of [
      "In this lesson's glitch bench, what prints?",
      'In the same class as the previous question, how often?',
      'What does the runner on this page start?',
      'top_seq (the snippet above) runs how?',
      'In the Make It Work bench, which requester owns the bus first?',
      'Same classes. After D d = new;, what is d.c3?',
    ]) {
      expect(standsAlone(text), text).toBe(false);
    }
    expect(standsAlone('Two always blocks write the same variable. What is the hazard?')).toBe(true);
    expect(standsAlone('With the same seed, a rerun passes. Is the bug fixed?')).toBe(true);
  });
});

describe('checkpointModuleScores', () => {
  const lesson = (mod: string, slug: string) => ({ slug, title: slug, href: `/curriculum/T/${mod}/${slug}` });
  const mod = (id: string, ...slugs: string[]) => ({
    id,
    code: id,
    title: `Module ${id}`,
    tierId: 'T',
    lessons: slugs.map((slug) => lesson(id, slug)),
  });
  const tier = { modules: [mod('M1', 'x'), mod('M2', 'x', 'y'), mod('M3', 'x'), mod('M4', 'x')] };

  it('adds the lessons of a module up, lowest score first, and links only lessons with a miss', () => {
    const scores = {
      '/curriculum/T/M1/x': [1, 1],
      '/curriculum/T/M2/x': [1, 1],
      '/curriculum/T/M2/y': [0, 1],
      '/curriculum/T/M3/x': [0, 1],
      '/curriculum/T/Gone/x': [0, 1],
    } as const;
    expect(checkpointModuleScores(scores, tier).map(({ id, correct, total, reread }) => [id, correct, total, reread.map((l) => l.href)])).toEqual([
      ['M3', 0, 1, ['/curriculum/T/M3/x']],
      ['M2', 1, 2, ['/curriculum/T/M2/y']],
      ['M1', 1, 1, []],
    ]);
  });
});
