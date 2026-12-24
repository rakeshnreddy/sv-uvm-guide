import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';
import {
  calculatePlacementResults,
  PLACEMENT_ASSESSMENT_VERSION,
  PLACEMENT_SCORING_VERSION,
  placementCategoryFocus,
  placementQuestions,
  PlacementAnswer,
  PlacementCategory,
  PlacementDifficulty,
} from '@/components/assessment/placementQuizData';

const buildAnswers = (selector: (questionId: string) => string): PlacementAnswer[] =>
  placementQuestions.map((question) => ({
    questionId: question.id,
    optionId: selector(question.id),
  }));

const correctOptionMap = new Map(
  placementQuestions.map((question) => [
    question.id,
    question.options.find((option) => option.isCorrect)?.id ?? '',
  ]),
);

const wrongOptionMap = new Map(
  placementQuestions.map((question) => {
    const fallback = question.options.find((option) => !option.isCorrect)?.id ?? '';
    return [question.id, fallback];
  }),
);

/** Every answer correct except the named questions, which get a wrong option. */
const answersMissing = (...missedIds: string[]): PlacementAnswer[] => {
  for (const id of missedIds) expect(correctOptionMap.has(id), id).toBe(true);
  return buildAnswers((id) => (missedIds.includes(id) ? wrongOptionMap.get(id) : correctOptionMap.get(id)) ?? '');
};

/**
 * The four topics closure round 1 found missing from the quiz, each tagged to the area whose
 * assessment track holds it (src/app/(learning)/assessment/assessment-model.ts) and to the
 * lesson the result page offers for review in that area.
 */
const closureTopicQuestions: {
  id: string;
  topic: string;
  category: PlacementCategory;
  difficulty: PlacementDifficulty;
  reviewHref: string;
}[] = [
  {
    id: 'foundations-race',
    topic: 'scheduling races (Active and NBA regions)',
    category: 'foundations',
    difficulty: 'intermediate',
    reviewHref: '/curriculum/T1_Foundational/F3C_Delta_Cycles_and_Race_Conditions/index',
  },
  {
    id: 'foundations-clocking',
    topic: 'clocking block skews and Preponed sampling',
    category: 'foundations',
    difficulty: 'advanced',
    reviewHref: '/curriculum/T1_Foundational/F4C_Clocking_Blocks/index',
  },
  {
    id: 'debug-assertion-vacuity',
    topic: 'SVA implication and vacuous success',
    category: 'debug',
    difficulty: 'intermediate',
    reviewHref: '/curriculum/T2_Intermediate/I-SV-4A_SVA_Fundamentals/index',
  },
  {
    id: 'methodology-virtual-sequence',
    topic: 'UVM virtual sequences',
    category: 'methodology',
    difficulty: 'advanced',
    reviewHref: '/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/virtual-sequences',
  },
];

describe('placementQuestions', () => {
  it('gives every question a unique id, exactly one correct answer among unique options, and an explanation', () => {
    expect(new Set(placementQuestions.map((question) => question.id)).size).toBe(placementQuestions.length);
    for (const question of placementQuestions) {
      expect(question.options.filter((option) => option.isCorrect), question.id).toHaveLength(1);
      expect(new Set(question.options.map((option) => option.id)).size, question.id).toBe(question.options.length);
      expect(question.options.length, question.id).toBeGreaterThanOrEqual(4);
      expect(question.rationale.trim().length, question.id).toBeGreaterThan(0);
    }
  });

  it.each(closureTopicQuestions)('asks about $topic in the $category area', ({ id, category, difficulty, reviewHref }) => {
    const question = placementQuestions.find((candidate) => candidate.id === id);
    expect(question, id).toBeDefined();
    expect(question).toMatchObject({ category, difficulty });
    expect(placementCategoryFocus[category].resources.map((resource) => resource.href)).toContain(reviewHref);
  });

  it('has eighteen questions: six on foundations and four each on methodology, debug and AMBA, as the pages say', () => {
    const perArea = (category: PlacementCategory) =>
      placementQuestions.filter((question) => question.category === category).length;
    expect(placementQuestions).toHaveLength(18);
    expect({
      foundations: perArea('foundations'),
      methodology: perArea('methodology'),
      debug: perArea('debug'),
      amba: perArea('amba'),
    }).toEqual({
      foundations: 6,
      methodology: 4,
      debug: 4,
      amba: 4,
    });
    // These pages state the count in words; change them with the question set.
    for (const file of [
      'src/components/assessment/PlacementQuiz.tsx',
      'src/app/(learning)/quiz/placement/page.tsx',
      'src/app/(learning)/assessment/AssessmentPageClient.tsx',
      'src/app/(learning)/learning-strategies/page.tsx',
    ]) {
      const source = fs.readFileSync(path.join(process.cwd(), file), 'utf8');
      expect(source, file).toMatch(/eighteen questions/i);
      expect(source, file).not.toMatch(/\b(?:ten|fourteen) questions/i);
    }
  });
});

describe('the position of the right answer', () => {
  const positions = placementQuestions.map((question) => question.options.findIndex((option) => option.isCorrect));
  const allPositions = [0, 1, 2, 3];

  it('holds no more than 40% of the answers at any one position', () => {
    for (const position of allPositions) {
      const share = positions.filter((candidate) => candidate === position).length / positions.length;
      expect(share, `option ${position + 1}`).toBeGreaterThan(0);
      expect(share, `option ${position + 1}`).toBeLessThanOrEqual(0.4);
    }
  });

  it.each(allPositions)('never reaches Tier 3 when every answer is the option at index %i', (position) => {
    const answers = placementQuestions.map((question) => ({
      questionId: question.id,
      optionId: question.options[position].id,
    }));
    const result = calculatePlacementResults(placementQuestions, answers);
    expect(result.isComplete).toBe(true);
    expect(result.recommendedTier.tier).toBeLessThan(3);
  });
});

describe('calculatePlacementResults', () => {
  it('recommends Tier 4 when all answers are correct', () => {
    const answers = buildAnswers((id) => correctOptionMap.get(id) ?? '');
    const results = calculatePlacementResults(placementQuestions, answers);

    expect(results.totalCorrect).toBe(placementQuestions.length);
    expect(results.recommendedTier.tier).toBe(4);
    expect(results.overallPercent).toBeGreaterThan(0.85);
    for (const category of Object.keys(results.categoryScores) as PlacementCategory[]) {
      expect(results.categoryScores[category].correct).toBe(results.categoryScores[category].total);
    }
  });

  it('recommends Tier 1 when every answer is incorrect', () => {
    const answers = buildAnswers((id) => wrongOptionMap.get(id) ?? '');
    const results = calculatePlacementResults(placementQuestions, answers);

    expect(results.totalCorrect).toBe(0);
    expect(results.overallPercent).toBe(0);
    expect(results.recommendedTier.tier).toBe(1);
  });

  it('tracks category scores independently', () => {
    const answers = placementQuestions.map((question) => {
      const correct = correctOptionMap.get(question.id) ?? '';
      const incorrect = question.options.find((option) => !option.isCorrect)?.id ?? '';
      const optionId = question.category === 'foundations' ? correct : incorrect;
      return { questionId: question.id, optionId };
    });

    const results = calculatePlacementResults(placementQuestions, answers);

    expect(results.categoryScores.foundations.correct).toBe(results.categoryScores.foundations.total);
    expect(results.categoryScores.methodology.correct).toBe(0);
    expect(results.categoryScores.debug.correct).toBe(0);
    expect(results.recommendedTier.tier).toBeLessThan(4);
  });

  it('does not recommend Tier 4 when methodology is below its floor', () => {
    // Methodology has four questions, so one miss (75%) still meets the floor; two misses do not.
    const weakened = answersMissing('methodology-driver', 'methodology-passive');
    const result = calculatePlacementResults(placementQuestions, weakened);

    expect(result.overallPercent).toBeGreaterThan(0.85);
    expect(result.categoryScores.methodology.correct / result.categoryScores.methodology.total).toBeLessThan(0.75);
    expect(result.recommendedTier.tier).toBeLessThan(4);
  });

  it.each(closureTopicQuestions)('counts a miss on the $topic question against $category only', ({ id, category }) => {
    const result = calculatePlacementResults(placementQuestions, answersMissing(id));

    for (const area of Object.keys(result.categoryScores) as PlacementCategory[]) {
      const { correct, total } = result.categoryScores[area];
      expect(correct, area).toBe(area === category ? total - 1 : total);
    }
    // One miss in an area of four or more still meets the 75% floor.
    expect(result.recommendedTier.tier).toBe(4);
  });

  it.each([
    { area: 'foundations', missed: ['foundations-race', 'foundations-clocking'] },
    { area: 'methodology', missed: ['methodology-virtual-sequence', 'methodology-passive'] },
    { area: 'debug', missed: ['debug-assertion-vacuity', 'debug-waveform'] },
    { area: 'amba', missed: ['amba-apb-wait', 'amba-ahb-pipeline'] },
  ] as const)('drops to Tier 3 when $area misses two questions, a new one among them', ({ area, missed }) => {
    const result = calculatePlacementResults(placementQuestions, answersMissing(...missed));

    expect(result.categoryScores[area].correct / result.categoryScores[area].total).toBeLessThan(0.75);
    expect(result.recommendedTier.tier).toBe(3);
  });

  const ambaIds = placementQuestions.filter((question) => question.category === 'amba').map((question) => question.id);

  it('scores the AMBA area on its own, and still gives Tier 4 with one AMBA miss', () => {
    const result = calculatePlacementResults(placementQuestions, answersMissing('amba-axi-ordering'));
    expect(result.categoryScores.amba).toEqual({ correct: 3, total: 4 });
    expect(result.categoryScores.foundations).toEqual({ correct: 6, total: 6 });
    expect(result.recommendedTier.tier).toBe(4);
  });

  it('gives Tier 3, where AMBA is taught, to a learner who misses only the AMBA questions', () => {
    const result = calculatePlacementResults(placementQuestions, answersMissing(...ambaIds));
    expect(result.categoryScores.amba.correct).toBe(0);
    expect(result.recommendedTier.tier).toBe(3);
  });

  it.each([
    { name: 'half of each other area', missed: ['foundations-race', 'foundations-clocking', 'foundations-constraint', 'methodology-driver', 'methodology-config', 'debug-coverage', 'debug-objections'] },
    { name: 'a weak methodology area', missed: ['methodology-driver', 'methodology-config', 'methodology-virtual-sequence'] },
    { name: 'strong other areas', missed: ['foundations-race', 'methodology-driver', 'debug-coverage'] },
  ])('picks the same tier with or without AMBA knowledge below Tier 4: $name', ({ missed }) => {
    const withAmba = calculatePlacementResults(placementQuestions, answersMissing(...missed));
    const withoutAmba = calculatePlacementResults(placementQuestions, answersMissing(...missed, ...ambaIds));
    expect(withoutAmba.overallPercent).toBeLessThan(withAmba.overallPercent);
    expect(withoutAmba.recommendedTier.tier).toBe(Math.min(3, withAmba.recommendedTier.tier));
  });

  it('keeps a learner who knows only AMBA in Tier 1', () => {
    const others = placementQuestions.filter((question) => question.category !== 'amba').map((question) => question.id);
    const result = calculatePlacementResults(placementQuestions, answersMissing(...others));
    expect(result.categoryScores.amba).toEqual({ correct: 4, total: 4 });
    expect(result.recommendedTier.tier).toBe(1);
  });

  it('does not count duplicate, unknown, or malformed responses', () => {
    const question = placementQuestions[0];
    const correct = correctOptionMap.get(question.id)!;
    const result = calculatePlacementResults(placementQuestions, [
      { questionId: question.id, optionId: correct },
      { questionId: question.id, optionId: correct },
      { questionId: 'unknown-question', optionId: 'anything' },
      { questionId: placementQuestions[1].id, optionId: 'unknown-option' },
    ]);

    expect(result.answeredCount).toBe(0);
    expect(result.totalCorrect).toBe(0);
    expect(result.invalidResponseCount).toBe(3);
    expect(result.isComplete).toBe(false);
    expect(result.recommendedTier.tier).toBe(1);
  });

  it('keeps scoring fixtures keyed to explicit versions', () => {
    const result = calculatePlacementResults(
      placementQuestions,
      buildAnswers((id) => correctOptionMap.get(id) ?? ''),
    );
    expect({
      assessmentVersion: result.assessmentVersion,
      scoringVersion: result.scoringVersion,
      tier: result.recommendedTier.tier,
      answeredCount: result.answeredCount,
    }).toEqual({
      assessmentVersion: PLACEMENT_ASSESSMENT_VERSION,
      scoringVersion: PLACEMENT_SCORING_VERSION,
      tier: 4,
      answeredCount: placementQuestions.length,
    });
  });
});
