'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

import { inlineLink, textLink } from '@/components/curriculum/overview-ui';
import { Button } from '@/components/ui/Button';
import { QuizQuestionView } from '@/components/ui/QuizQuestionView';
import { labelWithCode } from '@/lib/curriculum-overview';
import { indexStaticLessons, type StaticTier } from '@/lib/learner-stats';
import { useHydrated, useRecord } from '@/lib/learner-store/react';
import { writeOutcomeMessage } from '@/lib/learner-store/record';
import { recordActivity } from '@/lib/learner-store/repositories/activity';
import {
  assessmentRecord,
  checkpointResultOf,
  recordCheckpointResult,
  recordQuizAnswer,
  type CheckpointResult,
} from '@/lib/learner-store/repositories/assessments';
import { loadQuizModule, type QuizBankModule } from '@/lib/quiz-bank';
import { REVIEW_HREF } from '@/lib/site-links';
import { checkpointModuleScores, checkpointSize, drawCheckpoint, type CheckpointQuestion } from '@/lib/tier-checkpoint';

const panel = 'rounded-xl border border-border bg-card p-5 text-card-foreground shadow-card sm:p-6';
const muted = 'text-sm text-muted-foreground';

const dateFormat = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

/** An attempt under way: the drawn questions and an answer for each one answered so far. */
interface Run {
  questions: CheckpointQuestion[];
  answers: { lessonPath: string; correct: boolean }[];
  /** The option picked for the question on screen. */
  selected: string | null;
  /** Misses that were put on the review page's list. */
  listed: number;
}

interface Finished {
  result: CheckpointResult;
  listed: number;
  saveMessage: string | null;
}

/** The modules with a miss and the lessons to reread, then the modules without one. */
function ModuleScores({ result, tier }: { result: CheckpointResult; tier: StaticTier }) {
  const scores = checkpointModuleScores(result.lessons, tier);
  const missed = scores.filter((mod) => mod.reread.length > 0);
  const right = scores.filter((mod) => mod.reread.length === 0);
  const count = (correct: number, total: number) => (
    <span className="shrink-0 tabular-nums text-muted-foreground">
      {correct} of {total} correct
    </span>
  );
  return (
    <div className="mt-5 space-y-5 text-sm">
      {missed.length > 0 ? (
        <div>
          <h3 className="text-h4 text-foreground">Modules with a miss</h3>
          <p className="mt-1 max-w-[65ch] text-xs text-muted-foreground">
            A checkpoint asks only one or two questions per module, so a miss points to a lesson to reread. It does not grade
            the module.
          </p>
          <ul className="mt-2 divide-y divide-border" aria-label="Modules with a miss">
            {missed.map((mod) => (
              <li key={mod.id} className="min-w-0 py-3">
                <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-medium text-foreground [overflow-wrap:anywhere]">{labelWithCode(mod.code, mod.title)}</span>
                  {count(mod.correct, mod.total)}
                </div>
                {mod.reread.map((lesson) => (
                  <Link
                    key={lesson.href}
                    href={lesson.href}
                    className={`${textLink} flex min-h-10 w-fit items-center [overflow-wrap:anywhere]`}
                  >
                    Reread {labelWithCode(mod.code, lesson.title)}
                  </Link>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {right.length > 0 ? (
        <div>
          <h3 className="text-h4 text-foreground">Modules with no miss</h3>
          <ul className="mt-2 space-y-2" aria-label="Modules with no miss">
            {right.map((mod) => (
              <li key={mod.id} className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-foreground [overflow-wrap:anywhere]">{labelWithCode(mod.code, mod.title)}</span>
                {count(mod.correct, mod.total)}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/**
 * A tier's checkpoint. The questions are downloaded when the learner starts,
 * one file per module, and drawn in the browser. Each answer goes through the
 * same missed-question list as a lesson quiz; the score is saved at the end,
 * in this browser only.
 */
export function CheckpointQuiz({ tier }: { tier: StaticTier }) {
  const hydrated = useHydrated();
  const saved = useRecord(assessmentRecord).checkpoints?.[tier.number];
  const lastResult = hydrated ? saved : undefined;

  const [load, setLoad] = useState<'idle' | 'loading' | 'error'>('idle');
  const [run, setRun] = useState<Run | null>(null);
  const [finished, setFinished] = useState<Finished | null>(null);

  const bank = useRef<QuizBankModule[] | null>(null);
  const seen = useRef<ReadonlySet<string>>(new Set());
  const mounted = useRef(true);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // Start, Next and the last answer replace the button that had focus, so focus moves to the new heading.
  const answeredCount = run?.answers.length ?? 0;
  const index = run && run.selected !== null ? answeredCount - 1 : answeredCount;
  useEffect(() => {
    if (run) questionRef.current?.focus();
    else if (finished) resultRef.current?.focus();
    // Only when another question or the result comes up, not on each answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run?.questions, index, finished]);

  const start = async () => {
    if (load === 'loading') return;
    setLoad('loading');
    try {
      bank.current ??= await Promise.all(tier.modules.map((mod) => loadQuizModule(mod.id)));
    } catch {
      if (mounted.current) setLoad('error');
      return;
    }
    if (!mounted.current) return;
    const questions = drawCheckpoint(bank.current, seen.current);
    seen.current = new Set(questions.map((item) => item.questionId));
    setLoad('idle');
    setFinished(null);
    setRun({ questions, answers: [], selected: null, listed: 0 });
  };

  if (run) {
    const current = run.questions[index];
    const lesson = indexStaticLessons([tier]).get(current.lessonPath);
    const isLast = index === run.questions.length - 1;

    const handleSelect = (option: string) => {
      const correct = option === current.question.correctAnswer;
      const outcome = recordQuizAnswer(current.lessonPath, current.questionId, correct);
      const listed = !correct && (outcome === 'saved' || outcome === 'memory-only');
      setRun({
        ...run,
        selected: option,
        answers: [...run.answers, { lessonPath: current.lessonPath, correct }],
        listed: run.listed + (listed ? 1 : 0),
      });
    };

    const handleNext = () => {
      if (!isLast) {
        setRun({ ...run, selected: null });
        return;
      }
      const now = Date.now();
      const result = checkpointResultOf(run.answers, now, saved);
      const saveMessage = writeOutcomeMessage(recordCheckpointResult(tier.number, run.answers, now));
      recordActivity('quiz', now);
      setRun(null);
      setFinished({ result, listed: run.listed, saveMessage });
    };

    return (
      <section aria-labelledby="checkpoint-questions-heading">
        <h2 id="checkpoint-questions-heading" className="sr-only">
          Checkpoint questions
        </h2>
        <QuizQuestionView
          // The objective number means nothing without its lesson.
          question={{ ...current.question, objective: undefined }}
          order={current.order}
          selected={run.selected}
          onSelect={handleSelect}
          label={`Question ${index + 1} of ${run.questions.length}`}
          // Not a link: leaving the page here would lose the attempt. The result links the lessons.
          note={lesson ? `From ${labelWithCode(lesson.moduleCode, lesson.title)}.` : undefined}
          nextLabel={isLast ? 'See your result' : 'Next question'}
          onNext={handleNext}
          headingRef={questionRef}
        />
      </section>
    );
  }

  const startLabel = finished || lastResult ? 'Take it again' : 'Start the checkpoint';
  const startControl = (
    <div className="mt-6">
      <Button size="lg" onClick={start} aria-disabled={load === 'loading'} className="min-h-[44px]">
        {load === 'error' ? 'Try again' : startLabel}
      </Button>
      <p role="status" className="mt-3 text-sm text-foreground empty:hidden">
        {load === 'loading'
          ? 'Loading the questions…'
          : load === 'error'
            ? "The questions couldn't be loaded. Check your connection, then try again."
            : null}
      </p>
    </div>
  );

  if (finished) {
    const { result, listed, saveMessage } = finished;
    return (
      <section aria-labelledby="checkpoint-result-heading" className={panel}>
        <h2 id="checkpoint-result-heading" ref={resultRef} tabIndex={-1} className="text-h2 text-foreground focus:outline-none">
          {result.last} of {result.total} correct ({Math.round((result.last / result.total) * 100)}%)
        </h2>
        {saveMessage ? <p className="mt-2 text-sm font-medium text-warning">{saveMessage}</p> : null}
        {listed > 0 ? (
          <p className="mt-2 text-sm text-foreground">
            {listed === 1 ? 'The question you missed is' : `The ${listed} questions you missed are`} on your{' '}
            <Link href={`${REVIEW_HREF}#missed-questions`} className={inlineLink}>
              Review page
            </Link>{' '}
            until you answer {listed === 1 ? 'it' : 'each one'} correctly on two different days.
          </p>
        ) : null}
        <ModuleScores result={result} tier={tier} />
        {startControl}
      </section>
    );
  }

  return (
    <section aria-labelledby="checkpoint-start-heading" className={panel}>
      <h2 id="checkpoint-start-heading" className="text-h2 text-foreground">
        {checkpointSize(tier.modules.length)} questions, at least one from every module
      </h2>
      <p className={`mt-3 max-w-[65ch] ${muted}`}>
        Each attempt draws a new mix of lesson quiz questions and shows the explanation after every answer. At the end you get a score per module
        and links to the lessons behind the questions you missed.
      </p>
      <p className={`mt-2 max-w-[65ch] ${muted}`}>
        Your score is saved in this browser when you finish, so answer all the questions in one sitting. Questions you miss go
        on your{' '}
        <Link href={`${REVIEW_HREF}#missed-questions`} className={inlineLink}>
          Review page
        </Link>{' '}
        right away.
      </p>
      {startControl}
      {lastResult ? (
        <div className="mt-6 border-t border-border pt-5" data-testid="checkpoint-last-result">
          <p className="text-sm text-foreground">
            Your last result, on {dateFormat.format(lastResult.lastAt)}: {lastResult.last} of {lastResult.total} correct.
            {lastResult.attempts > 1 ? ` Best: ${lastResult.best} of ${lastResult.total}.` : ''}
          </p>
          <ModuleScores result={lastResult} tier={tier} />
        </div>
      ) : null}
    </section>
  );
}

export default CheckpointQuiz;
