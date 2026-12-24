/**
 * The lesson quizzes outside their lessons: every question of a module, from
 * the JSON scripts/generate-quiz-bank.mjs copies out of the MDX. Each module is
 * its own download, so a page fetches only the modules it asks about. The lesson
 * objectives the questions check are one more, for all lessons together.
 */
import type { FormattedQuestion } from '@/components/ui/quiz-questions';
import { quizBankLoaders } from '@/generated/quiz-bank';

export interface QuizBankLesson {
  title: string;
  /** Every quiz question of the lesson, in page order. */
  questions: readonly FormattedQuestion[];
}

/** Canonical lesson path -> its questions. */
export type QuizBankModule = Readonly<Record<string, QuizBankLesson>>;

/** Every module folder with a quiz, in curriculum order. */
export function listQuizModules(): string[] {
  return Object.keys(quizBankLoaders);
}

/** The module folder of a canonical lesson path: '/curriculum/<Tier>/<Module>/<lesson>'. */
export function moduleOfLessonPath(lessonPath: string): string {
  return lessonPath.split('/')[3] ?? '';
}

/**
 * A module's quiz questions; empty for a folder that has none (a module since
 * removed or renamed). Rejects when the download fails, so callers can offer a
 * retry.
 */
export async function loadQuizModule(moduleId: string): Promise<QuizBankModule> {
  if (!Object.prototype.hasOwnProperty.call(quizBankLoaders, moduleId)) return {};
  const loaded = (await quizBankLoaders[moduleId]()).default as { lessons: QuizBankModule };
  return loaded.lessons;
}

/** Canonical lesson path -> the lesson's "You will be able to" list. Objective n is entry n - 1. */
export type LessonObjectives = Readonly<Record<string, readonly string[]>>;

/** The objectives of every lesson with a quiz. Rejects when the download fails. */
export async function loadLessonObjectives(): Promise<LessonObjectives> {
  return (await import('@/generated/quiz-bank/objectives.json')).default;
}
