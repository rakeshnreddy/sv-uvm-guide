"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

import { writeOutcomeMessage, type WriteOutcome } from '@/lib/learner-store/record';
import { recordActivity } from '@/lib/learner-store/repositories/activity';
import { quizIdFromQuestions, recordQuizResult } from '@/lib/learner-store/repositories/assessments';
import { canonicalLessonPath } from '@/lib/learner-store/repositories/lessons';
import { Button } from './Button';
import { shuffleOptionOrder, type OptionOrder } from './quiz-option-order';

// This is the structure of the data coming from the MDX file
interface MdxQuestion {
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
interface FormattedQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  /** Option text -> feedback for that option. */
  feedback?: Record<string, string>;
  /** 1-based lesson objective (the numbered "You will be able to" list). */
  objective?: number;
}

interface LegacyFormattedQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

interface QuizProps {
  questions: (FormattedQuestion | LegacyFormattedQuestion | MdxQuestion)[];
}

/** A positive integer objective number, or undefined (malformed values are never rendered). */
const objectiveOf = (q: unknown): number | undefined => {
  const value = (q as { objective?: unknown } | null)?.objective;
  return typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : undefined;
};

const toFormattedOne = (q: FormattedQuestion | LegacyFormattedQuestion | MdxQuestion): FormattedQuestion => {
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

const toFormatted = (qs: (FormattedQuestion | LegacyFormattedQuestion | MdxQuestion)[]): FormattedQuestion[] =>
  qs.map((q) => ({ ...toFormattedOne(q), objective: objectiveOf(q) }));

/** What to tell the learner when their score was not stored normally; null when it was (or nothing was saved on purpose). */
const quizSaveMessage = (outcome: WriteOutcome | null): string | null => {
  if (outcome === 'too-large') {
    return "Your score wasn't saved: the quiz results kept in this browser have reached their size limit.";
  }
  return outcome ? writeOutcomeMessage(outcome) : null;
};

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const parsedQuestions: FormattedQuestion[] = useMemo(() => {
    try {
      return toFormatted(questions);
    } catch (error) {
      console.error("Error parsing quiz questions:", error);
      return []; // Return an empty array if parsing fails
    }
  }, [questions]);

  // Results are saved in this browser per lesson and quiz (`${lessonPath}#${quizId}`); quizId
  // hashes the question texts, so a lesson with two quizzes keeps both.
  const lessonPath = canonicalLessonPath(usePathname());
  const quizId = useMemo(() => quizIdFromQuestions(parsedQuestions.map((q) => q.question)), [parsedQuestions]);

  // The options are drawn in a random order, so the right answer has no usual place. The server and
  // the first client render use the authored order (they must match); the effect shuffles after mount.
  // It depends on the texts, not on the `questions` array, because a parent render that passes an equal
  // new array must not move the options under a learner who is part way through.
  const optionsKey = useMemo(
    () => JSON.stringify(parsedQuestions.map((q) => [q.question, q.options])),
    [parsedQuestions],
  );
  const [optionOrders, setOptionOrders] = useState<OptionOrder[]>([]);
  useEffect(() => {
    const questionTexts = JSON.parse(optionsKey) as [string, string[]][];
    setOptionOrders(questionTexts.map(([, options]) => shuffleOptionOrder(options.length)));
  }, [optionsKey]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [saveOutcome, setSaveOutcome] = useState<WriteOutcome | null>(null);

  const handleAnswerSelection = (option: string) => {
    setSelectedAnswer(option);
    const correct = option === parsedQuestions[currentQuestionIndex].correctAnswer;
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    const finishing = currentQuestionIndex + 1 >= parsedQuestions.length;
    // Once per completion, from the learner's click. Not on a page without a lesson path.
    if (finishing && lessonPath) {
      const now = Date.now();
      setSaveOutcome(recordQuizResult(lessonPath, quizId, score, parsedQuestions.length, now));
      recordActivity('quiz', now);
    }
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowExplanation(false);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowExplanation(false);
    setScore(0);
    setSaveOutcome(null);
    setOptionOrders(parsedQuestions.map((q, index) => shuffleOptionOrder(q.options.length, optionOrders[index])));
    setCurrentQuestionIndex(0);
  };

  if (!parsedQuestions || parsedQuestions.length === 0) {
    return (
      <div role="alert" className="rounded-lg border border-red-500/50 bg-red-500/10 p-4">
        <p className="text-red-800 dark:text-red-200">Failed to load quiz. Check the console for errors.</p>
      </div>
    );
  }

  if (currentQuestionIndex >= parsedQuestions.length) {
    const total = parsedQuestions.length;
    const saveMessage = quizSaveMessage(saveOutcome);
    return (
      <div className="rounded-lg border border-border bg-card/60 p-4 shadow-sm" role="status" aria-live="polite">
        <h3 className="text-h3 text-foreground">Quiz complete</h3>
        <p className="mt-2 text-foreground">
          You answered {score} of {total} correctly{score === total ? '.' : '. Review the explanations, then try again.'}
        </p>
        {saveMessage ? (
          <p className="mt-2 text-sm font-medium text-amber-800 dark:text-amber-200" data-testid="quiz-save-message">
            {saveMessage}
          </p>
        ) : null}
        <Button onClick={handleRetry} variant="outline" className="mt-4">
          Retry quiz
        </Button>
      </div>
    );
  }

  const { question, options, explanation, correctAnswer, feedback, objective } = parsedQuestions[currentQuestionIndex];
  const order = optionOrders[currentQuestionIndex];
  const orderedOptions = order?.length === options.length ? order.map((index) => options[index]) : options;
  const selectedFeedback = selectedAnswer ? feedback?.[selectedAnswer] : undefined;

  return (
    <div className="rounded-lg border border-border bg-card/60 p-4 shadow-sm">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <p className="text-label tabular-nums text-muted-foreground" data-testid="quiz-counter">
          Question {currentQuestionIndex + 1} of {parsedQuestions.length}
        </p>
        {objective !== undefined ? (
          <span
            className="rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground"
            data-testid="quiz-objective"
          >
            <span className="sr-only">Checks lesson </span>Objective {objective}
          </span>
        ) : null}
      </div>
      <h3 className="mb-4 text-h3 text-foreground">{question}</h3>
      <div className="space-y-2">
        {orderedOptions.map((option) => (
          <Button
            key={option}
            onClick={() => handleAnswerSelection(option)}
            variant={selectedAnswer === option ? (isCorrect ? 'default' : 'destructive') : 'outline'}
            disabled={selectedAnswer !== null}
            className="h-auto min-h-10 w-full justify-start whitespace-normal py-2 text-left [overflow-wrap:anywhere]"
          >
            {option}
            {selectedAnswer !== null && !isCorrect && option === correctAnswer ? (
              <span className="ml-2 shrink-0 font-semibold text-emerald-700 dark:text-emerald-400">
                <span aria-hidden="true">✓ </span>correct answer
              </span>
            ) : null}
          </Button>
        ))}
      </div>
      {showExplanation && (
        <div className="mt-4" role="status" aria-live="polite">
          <p className={`text-lg font-semibold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            <span aria-hidden="true">{isCorrect ? '✓ ' : '✕ '}</span>
            <span>{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
          </p>
          {selectedFeedback ? <p className="mt-2 text-sm font-medium text-foreground">{selectedFeedback}</p> : null}
          <p className="text-sm mt-2 text-foreground/80">{explanation}</p>
          <Button onClick={handleNextQuestion} className="mt-4">
            Next Question
          </Button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
