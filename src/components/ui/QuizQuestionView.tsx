"use client";

import React from 'react';

import { cn } from '@/lib/utils';

import { Button } from './Button';
import type { OptionOrder } from './quiz-option-order';
import type { FormattedQuestion } from './quiz-questions';

interface QuizQuestionViewProps {
  question: FormattedQuestion;
  /** The order to draw the options in; the authored order when absent or of another length. */
  order?: OptionOrder;
  /** The option picked, or null before an answer. The feedback shows once there is one. */
  selected: string | null;
  onSelect: (option: string) => void;
  /** Where the learner is, above the question: "Question 2 of 9". */
  label: string;
  /** One more line under the explanation, announced with the feedback. */
  note?: React.ReactNode;
  nextLabel: string;
  onNext: () => void;
  /** Gives the question heading a ref and makes it focusable from script. */
  headingRef?: React.Ref<HTMLHeadingElement>;
}

/** One quiz question with its options, and the feedback once one is picked. Used by the lesson quiz and the review page. */
export function QuizQuestionView({
  question: { question, options, explanation, correctAnswer, feedback, objective },
  order,
  selected,
  onSelect,
  label,
  note,
  nextLabel,
  onNext,
  headingRef,
}: QuizQuestionViewProps) {
  const isCorrect = selected === correctAnswer;
  const orderedOptions = order?.length === options.length ? order.map((index) => options[index]) : options;
  const selectedFeedback = selected === null ? undefined : feedback?.[selected];

  return (
    <div className="rounded-lg border border-border bg-card/60 p-4 shadow-sm">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <p className="text-label tabular-nums text-muted-foreground" data-testid="quiz-counter">
          {label}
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
      <h3
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className={`mb-4 text-h3 text-foreground [overflow-wrap:anywhere]${headingRef ? ' focus-visible:outline-none' : ''}`}
      >
        {question}
      </h3>
      <div className="space-y-2">
        {orderedOptions.map((option) => (
          <Button
            key={option}
            onClick={() => onSelect(option)}
            variant={selected === option ? (isCorrect ? 'default' : 'destructive') : 'outline'}
            disabled={selected !== null}
            // After an answer the options are the feedback, so they stay at full strength; the ones not picked are muted.
            className={cn(
              'h-auto min-h-10 w-full justify-start whitespace-normal py-2 text-left [overflow-wrap:anywhere] disabled:opacity-100',
              selected !== null && selected !== option && option !== correctAnswer && 'text-muted-foreground',
            )}
          >
            {option}
            {selected !== null && !isCorrect && option === correctAnswer ? (
              <span className="ml-2 shrink-0 font-semibold text-emerald-700 dark:text-emerald-400">
                <span aria-hidden="true">✓ </span>correct answer
              </span>
            ) : null}
          </Button>
        ))}
      </div>
      {selected !== null && (
        <div className="mt-4" role="status" aria-live="polite">
          <p className={`text-lg font-semibold ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            <span aria-hidden="true">{isCorrect ? '✓ ' : '✕ '}</span>
            <span>{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
          </p>
          {selectedFeedback ? <p className="mt-2 text-sm font-medium text-foreground [overflow-wrap:anywhere]">{selectedFeedback}</p> : null}
          <p className="text-sm mt-2 text-foreground/80 [overflow-wrap:anywhere]">{explanation}</p>
          {note ? <p className="mt-2 text-sm font-medium text-foreground [overflow-wrap:anywhere]">{note}</p> : null}
          <Button onClick={onNext} className="mt-4">
            {nextLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
