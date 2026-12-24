"use client";

import Link from 'next/link';
import React, { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

import { writeOutcomeMessage, type WriteOutcome } from '@/lib/learner-store/record';
import { recordActivity } from '@/lib/learner-store/repositories/activity';
import { quizIdFromQuestions, quizQuestionId, recordQuizAnswer, recordQuizResult, scoreObjectives } from '@/lib/learner-store/repositories/assessments';
import { canonicalLessonPath } from '@/lib/learner-store/repositories/lessons';
import { REVIEW_HREF } from '@/lib/site-links';
import { Button } from './Button';
import { QuizQuestionView } from './QuizQuestionView';
import { shuffleOptionOrder, type OptionOrder } from './quiz-option-order';
import { toFormatted, type AuthoredQuestion, type FormattedQuestion } from './quiz-questions';

interface QuizProps {
  questions: AuthoredQuestion[];
}

const linkClass =
  'rounded-sm font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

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
  /** Right or wrong, for each question answered in this attempt. */
  const [answers, setAnswers] = useState<boolean[]>([]);
  const score = answers.filter(Boolean).length;
  /** Questions missed in this attempt that were put on the review page's list. */
  const [listedMisses, setListedMisses] = useState(0);
  const [saveOutcome, setSaveOutcome] = useState<WriteOutcome | null>(null);

  const handleAnswerSelection = (option: string) => {
    setSelectedAnswer(option);
    const { question, correctAnswer } = parsedQuestions[currentQuestionIndex];
    const correct = option === correctAnswer;
    setAnswers((previous) => [...previous, correct]);
    // Saved with each answer, not at the end, so a miss counts even when the learner leaves part way.
    if (lessonPath) {
      const outcome = recordQuizAnswer(lessonPath, quizQuestionId(question), correct);
      if (!correct && (outcome === 'saved' || outcome === 'memory-only')) setListedMisses((n) => n + 1);
    }
  };

  const handleNextQuestion = () => {
    const finishing = currentQuestionIndex + 1 >= parsedQuestions.length;
    // Once per completion, from the learner's click. Not on a page without a lesson path.
    if (finishing && lessonPath) {
      const now = Date.now();
      const objectives = scoreObjectives(
        answers.map((correct, index) => ({ objective: parsedQuestions[index].objective, correct })),
      );
      setSaveOutcome(recordQuizResult(lessonPath, quizId, score, parsedQuestions.length, now, objectives));
      recordActivity('quiz', now);
    }
    setSelectedAnswer(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setAnswers([]);
    setListedMisses(0);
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
        {listedMisses > 0 ? (
          <p className="mt-2 text-sm text-foreground/80" data-testid="quiz-missed-note">
            {listedMisses === 1 ? 'The question you missed is' : `The ${listedMisses} questions you missed are`} on your{' '}
            <Link href={`${REVIEW_HREF}#missed-questions`} className={linkClass}>
              Review page
            </Link>{' '}
            until you answer {listedMisses === 1 ? 'it' : 'each one'} correctly on two different days.
          </p>
        ) : null}
        <Button onClick={handleRetry} variant="outline" className="mt-4">
          Retry quiz
        </Button>
      </div>
    );
  }

  return (
    <QuizQuestionView
      question={parsedQuestions[currentQuestionIndex]}
      order={optionOrders[currentQuestionIndex]}
      selected={selectedAnswer}
      onSelect={handleAnswerSelection}
      label={`Question ${currentQuestionIndex + 1} of ${parsedQuestions.length}`}
      nextLabel="Next Question"
      onNext={handleNextQuestion}
    />
  );
};

export default Quiz;
