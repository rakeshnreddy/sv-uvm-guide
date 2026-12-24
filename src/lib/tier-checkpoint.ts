/**
 * The tier checkpoint: a quiz that mixes lesson quiz questions from every
 * module of a tier, and its score per module. Pure helpers: the caller passes
 * in the question bank and, in tests, the random numbers.
 */
import type { FormattedQuestion } from '@/components/ui/quiz-questions';
import { shuffleOptionOrder, type OptionOrder } from '@/components/ui/quiz-option-order';
import type { StaticTier } from '@/lib/learner-stats';
import { quizQuestionId } from '@/lib/learner-store/repositories/assessments';
import type { QuizBankModule } from '@/lib/quiz-bank';

/** Questions in a checkpoint, unless the tier has more modules than this: every module gets at least one. */
export const CHECKPOINT_QUESTIONS = 20;

export function checkpointSize(moduleCount: number): number {
  return Math.max(CHECKPOINT_QUESTIONS, moduleCount);
}

/**
 * Questions that lean on their lesson page ("in this lesson's bench", "the
 * previous question") cannot be answered away from it, so a checkpoint leaves
 * them out. A phrase here may also drop a question that explains itself; every
 * module has others to ask.
 */
const NEEDS_ITS_LESSON = new RegExp(
  [
    // The page and its parts. "The bench" nearly always means the lesson's own.
    /\b(?:this|the) (?:lesson|page|lab|bench)\b/,
    /\b(?:make it work|push further|bug hunt)\b/,
    /\bthe (?:worked example|working solution|explorer)\b/,
    /\bsnippet above\b|\bfrom the trace\b|\bdiagram\b/,
    // A follow-up to the question before it: "Same classes. After ...", "Now the DUT is ...".
    /\bthe previous question\b|^(?:on )?(?:the )?same\b|^now\b/,
    // Code, bugs and runs that only the lesson introduces.
    /\bthe (?:M1 bench|layered FIFO bench|hand-built)\b/,
    /\blate-flag\b|\bbinary-pointer bug\b|\bbad-destination message\b/,
    /\bmem_err_catcher\b|\bmem_par_density_test\b|\[COUNT\]|\bdata beats until\b/,
  ]
    .map((pattern) => pattern.source)
    .join('|'),
  'i',
);

export function standsAlone(questionText: string): boolean {
  return !NEEDS_ITS_LESSON.test(questionText);
}

export interface CheckpointQuestion {
  lessonPath: string;
  questionId: string;
  question: FormattedQuestion;
  order: OptionOrder;
}

function shuffled<T>(items: readonly T[], random: () => number): T[] {
  return shuffleOptionOrder(items.length, undefined, random).map((index) => items[index]);
}

/** The first item of every list, then the second of every list, and so on. */
function interleave<T>(lists: readonly (readonly T[])[]): T[] {
  const longest = Math.max(0, ...lists.map((list) => list.length));
  return Array.from({ length: longest }, (_, index) => lists.flatMap((list) => list.slice(index, index + 1))).flat();
}

/**
 * Draws a checkpoint: one question from every module in a random order, then a
 * second from as many modules as it takes to reach the size, each from another
 * lesson where the module has one. Questions in `seen` (the last draw) come
 * only after the others.
 */
export function drawCheckpoint(
  modules: readonly QuizBankModule[],
  seen: ReadonlySet<string> = new Set(),
  random: () => number = Math.random,
): CheckpointQuestion[] {
  const pools = modules.map((lessons) => {
    const perLesson = Object.entries(lessons).map(([lessonPath, lesson]) =>
      shuffled(lesson.questions, random)
        .filter((question) => standsAlone(question.question))
        .map((question) => ({ lessonPath, questionId: quizQuestionId(question.question), question })),
    );
    const pool = interleave(shuffled(perLesson, random));
    return [...pool.filter((item) => !seen.has(item.questionId)), ...pool.filter((item) => seen.has(item.questionId))];
  });
  return interleave(shuffled(pools, random))
    .slice(0, checkpointSize(modules.length))
    .map((item) => ({ ...item, order: shuffleOptionOrder(item.question.options.length, undefined, random) }));
}

export interface CheckpointModuleScore {
  id: string;
  code: string;
  title: string;
  correct: number;
  total: number;
  /** The lessons a missed question came from, in curriculum order. */
  reread: { href: string; title: string }[];
}

/**
 * The score of every module the attempt asked about, the lowest first, then in
 * curriculum order. Lessons no longer in the tier are left out, so every link
 * leads to a page.
 */
export function checkpointModuleScores(
  scores: Readonly<Record<string, readonly [correct: number, total: number]>>,
  tier: Pick<StaticTier, 'modules'>,
): CheckpointModuleScore[] {
  return tier.modules
    .flatMap(({ id, code, title, lessons }) => {
      const asked = lessons.filter((lesson) => scores[lesson.href]);
      if (asked.length === 0) return [];
      return [
        {
          id,
          code,
          title,
          correct: asked.reduce((sum, lesson) => sum + scores[lesson.href][0], 0),
          total: asked.reduce((sum, lesson) => sum + scores[lesson.href][1], 0),
          reread: asked
            .filter((lesson) => scores[lesson.href][0] < scores[lesson.href][1])
            .map((lesson) => ({ href: lesson.href, title: lesson.title })),
        },
      ];
    })
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
}
