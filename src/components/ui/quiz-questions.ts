/**
 * The shapes a lesson quiz question is written in, and the one shape the site
 * uses. The lesson quiz (Quiz.tsx) and the quiz bank generator
 * (scripts/generate-quiz-bank.mjs, which transpiles this file) both go through
 * toFormatted, so a question reads the same in a lesson and on the review page.
 * Keep this file free of imports.
 */

// This is the structure of the data coming from the MDX file
export interface MdxQuestion {
  question: string;
  answers: {
    text: string;
    correct: boolean;
    /** Why this option is right or wrong; shown when the learner picks it. */
    feedback?: string;
  }[];
  explanation: string;
  /** 1-based index of the lesson objective this question checks, shown as an "Objective n" tag. */
  objective?: number;
}

// This is the structure the component internally uses
export interface FormattedQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  /** Option text -> feedback for that option. */
  feedback?: Record<string, string>;
  /** 1-based lesson objective (the numbered "You will be able to" list). */
  objective?: number;
}

export interface LegacyFormattedQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export type AuthoredQuestion = FormattedQuestion | LegacyFormattedQuestion | MdxQuestion;

/** A positive integer objective number, or undefined (malformed values are never rendered). */
const objectiveOf = (q: unknown): number | undefined => {
  const value = (q as { objective?: unknown } | null)?.objective;
  return typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : undefined;
};

const toFormattedOne = (q: AuthoredQuestion): FormattedQuestion => {
  const anyQ = q as any;

  if (Array.isArray(anyQ.options)) {
    // Several lessons store the answer as a 0-based option index.
    const index = [anyQ.correctAnswer, anyQ.correctIndex, anyQ.answer].find(
      (value): value is number => typeof value === 'number' && Number.isInteger(value),
    );
    const indexed =
      index !== undefined && index >= 0 && index < anyQ.options.length ? String(anyQ.options[index]) : undefined;
    const correct = indexed ??
      (typeof anyQ.correctAnswer === 'string'
        ? anyQ.correctAnswer
        : typeof anyQ.answer === 'string'
          ? anyQ.answer
          : typeof anyQ.correct === 'string'
            ? anyQ.correct
            : undefined);
    const options = anyQ.options.map((opt: unknown) => String(opt));

    return {
      question: String(anyQ.question),
      options,
      correctAnswer: correct ?? options[0] ?? '',
      explanation: String(anyQ.explanation ?? ''),
    };
  }

  if (Array.isArray(anyQ.answers)) {
    if (anyQ.answers.length > 0 && typeof anyQ.answers[0] === 'string') {
      const correct =
        typeof anyQ.correctAnswer === 'string'
          ? anyQ.correctAnswer
          : typeof anyQ.answer === 'string'
            ? anyQ.answer
            : undefined;
      const options = anyQ.answers.map((opt: unknown) => String(opt));
      return {
        question: String(anyQ.question),
        options,
        correctAnswer: correct ?? options[0] ?? '',
        explanation: String(anyQ.explanation ?? ''),
      };
    }

    const mdxQ = anyQ as MdxQuestion;
    const correctAnswer = mdxQ.answers.find((a) => a.correct)?.text;
    const options = mdxQ.answers.map((a) => a.text);
    const feedback = Object.fromEntries(mdxQ.answers.filter((a) => a.feedback).map((a) => [a.text, String(a.feedback)]));
    return {
      question: mdxQ.question,
      options,
      correctAnswer: correctAnswer ?? options[0] ?? '',
      explanation: mdxQ.explanation,
      feedback: Object.keys(feedback).length ? feedback : undefined,
    };
  }

  return {
    question: String(anyQ?.question ?? 'Question unavailable'),
    options: ['N/A'],
    correctAnswer: 'N/A',
    explanation: String(anyQ?.explanation ?? ''),
  };
};

export const toFormatted = (qs: readonly AuthoredQuestion[]): FormattedQuestion[] =>
  qs.map((q) => ({ ...toFormattedOne(q), objective: objectiveOf(q) }));
