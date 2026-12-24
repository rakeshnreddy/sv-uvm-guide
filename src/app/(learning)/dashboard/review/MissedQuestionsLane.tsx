'use client';

import Link from 'next/link';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { inlineLink } from '@/components/curriculum/overview-ui';
import { Button } from '@/components/ui/Button';
import { QuizQuestionView } from '@/components/ui/QuizQuestionView';
import { shuffleOptionOrder, type OptionOrder } from '@/components/ui/quiz-option-order';
import type { FormattedQuestion } from '@/components/ui/quiz-questions';
import { cleanLessonTitle } from '@/lib/curriculum-overview';
import { useHydrated, useRecord } from '@/lib/learner-store/react';
import { writeOutcomeMessage } from '@/lib/learner-store/record';
import { recordActivity } from '@/lib/learner-store/repositories/activity';
import {
  assessmentRecord,
  dropChangedMissedQuestions,
  isMissedQuestionDue,
  openMissedQuestions,
  quizQuestionId,
  recordQuizAnswer,
  type OpenMissedQuestion,
} from '@/lib/learner-store/repositories/assessments';
import { loadQuizModule, moduleOfLessonPath, type QuizBankModule } from '@/lib/quiz-bank';

export const NO_MISSED_QUESTIONS_MESSAGE =
  'No missed questions to answer. When you get a lesson quiz question wrong, it comes back here.';

type ModuleLoad = { status: 'loading' } | { status: 'error' } | { status: 'ready'; lessons: QuizBankModule };

interface LaneItem extends OpenMissedQuestion {
  lessonTitle: string;
  question: FormattedQuestion;
}

/** The section this lane sits in (page.tsx). Lesson quizzes and checkpoints link to it. */
const SECTION_ID = 'missed-questions';
/** How long the section is still held in place after the lane has loaded: the flashcards above may load later. */
const HOLD_AFTER_LOAD_MS = 2000;
const LEARNER_INPUT = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'click'] as const;

/**
 * A learner who follows a link to this section lands on its heading. The
 * flashcards above and the question here load after that and grow the page,
 * which moves the heading away. So each time the page changes height the
 * section is scrolled back into place, until the learner does anything or the
 * page has settled.
 */
function useHoldSectionInView(settled: boolean) {
  const [released, setReleased] = useState(false);

  useEffect(() => {
    if (released || window.location.hash !== `#${SECTION_ID}` || typeof ResizeObserver === 'undefined') return;
    const release = () => setReleased(true);
    const observer = new ResizeObserver(() => {
      document.getElementById(SECTION_ID)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    observer.observe(document.body);
    for (const type of LEARNER_INPUT) window.addEventListener(type, release, { passive: true, capture: true });
    const timer = settled ? window.setTimeout(release, HOLD_AFTER_LOAD_MS) : undefined;
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      for (const type of LEARNER_INPUT) window.removeEventListener(type, release, { capture: true });
    };
  }, [released, settled]);
}

/** The question on screen once it is answered: held, because the answer moves or removes it in the list. */
interface Answered {
  item: LaneItem;
  order: OptionOrder;
  option: string;
  note: string;
}

const sameQuestion = (a: OpenMissedQuestion, b: OpenMissedQuestion) =>
  a.lessonPath === b.lessonPath && a.questionId === b.questionId;

const plural = (count: number) => `${count} ${count === 1 ? 'question' : 'questions'}`;

/**
 * "Questions you missed": the lesson quiz questions this learner got wrong,
 * asked again one at a time, the one answered longest ago first. The question
 * texts come from the quiz bank, one download per module on the list. An entry
 * whose question was reworded or removed since is dropped.
 */
export function MissedQuestionsLane() {
  const hydrated = useHydrated();
  const data = useRecord(assessmentRecord);
  const [now, setNow] = useState<number | null>(null);
  const [modules, setModules] = useState<Readonly<Record<string, ModuleLoad>>>({});
  const [answered, setAnswered] = useState<Answered | null>(null);
  /** Goes up with each Next, so a question that comes straight back gets a new option order. */
  const [round, setRound] = useState(0);
  const [focusPending, setFocusPending] = useState(false);
  const requested = useRef(new Set<string>());
  const mounted = useRef(true);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    mounted.current = true;
    setNow(Date.now());
    return () => {
      mounted.current = false;
    };
  }, []);

  const open = useMemo(() => openMissedQuestions(data), [data]);
  const neededModules = useMemo(
    () => [...new Set(open.map((item) => moduleOfLessonPath(item.lessonPath)))].sort().join('\n'),
    [open],
  );

  const startLoad = useCallback((moduleId: string) => {
    if (requested.current.has(moduleId)) return;
    requested.current.add(moduleId);
    setModules((previous) => ({ ...previous, [moduleId]: { status: 'loading' } }));
    loadQuizModule(moduleId).then(
      (lessons) => {
        if (mounted.current) setModules((previous) => ({ ...previous, [moduleId]: { status: 'ready', lessons } }));
      },
      () => {
        requested.current.delete(moduleId);
        if (mounted.current) setModules((previous) => ({ ...previous, [moduleId]: { status: 'error' } }));
      },
    );
  }, []);

  useEffect(() => {
    if (neededModules) neededModules.split('\n').forEach(startLoad);
  }, [neededModules, startLoad]);

  // Entries whose question the loaded module no longer asks are dropped from the store.
  useEffect(() => {
    for (const lessonPath of new Set(open.map((item) => item.lessonPath))) {
      const load = modules[moduleOfLessonPath(lessonPath)];
      if (load?.status !== 'ready') continue;
      const questions = load.lessons[lessonPath]?.questions ?? [];
      dropChangedMissedQuestions(lessonPath, new Set(questions.map((question) => quizQuestionId(question.question))));
    }
  }, [open, modules]);

  /** The open entries whose question is loaded and still asked. */
  const items = useMemo<LaneItem[]>(
    () =>
      open.flatMap((item) => {
        const load = modules[moduleOfLessonPath(item.lessonPath)];
        const lesson = load?.status === 'ready' ? load.lessons[item.lessonPath] : undefined;
        const question = lesson?.questions.find((candidate) => quizQuestionId(candidate.question) === item.questionId);
        return lesson && question ? [{ ...item, question, lessonTitle: cleanLessonTitle(lesson.title) }] : [];
      }),
    [open, modules],
  );

  const due = now === null ? [] : items.filter((item) => isMissedQuestionDue(item.entry, now));
  const current = answered?.item ?? due[0];
  const optionCount = current?.question.options.length ?? 0;
  const currentKey = current ? `${current.lessonPath}#${current.questionId}#${round}` : '';
  const freshOrder = useMemo(
    () => (currentKey ? shuffleOptionOrder(optionCount) : []),
    [currentKey, optionCount],
  );

  const neededIds = neededModules ? neededModules.split('\n') : [];
  const failed = neededIds.filter((moduleId) => modules[moduleId]?.status === 'error');
  const loading = neededIds.some((moduleId) => (modules[moduleId]?.status ?? 'loading') === 'loading');
  // No question shows until every module is in, so a late one cannot replace the question being read.
  const showQuestion = current !== undefined && (answered !== null || !loading);

  useHoldSectionInView(hydrated && now !== null && !loading);

  // Next and Try again unmount the button that had focus. Focus goes to the question, or to the message
  // in its place, and on to the question once it has loaded, unless the learner has moved it elsewhere.
  useEffect(() => {
    if (!focusPending) return;
    const active = document.activeElement;
    if (active === null || active === document.body || active === messageRef.current) {
      (questionRef.current ?? messageRef.current)?.focus();
    }
    if (!loading) setFocusPending(false);
  }, [focusPending, loading, currentKey]);

  if (!hydrated || now === null) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Loading your missed questions…
      </p>
    );
  }

  const handleSelect = (option: string) => {
    if (!current || answered) return;
    const answeredAt = Date.now();
    const correct = option === current.question.correctAnswer;
    const cleared = correct && current.entry.correctAt !== undefined;
    const failure = writeOutcomeMessage(recordQuizAnswer(current.lessonPath, current.questionId, correct, answeredAt));
    recordActivity('review', answeredAt);
    setAnswered({
      item: current,
      order: freshOrder,
      option,
      note:
        failure ??
        (cleared
          ? 'Right on two different days, so this question is off your list.'
          : correct
            ? 'This question comes back tomorrow. Answer it correctly again to take it off your list.'
            : 'This question stays on your list.'),
    });
  };

  const handleNext = () => {
    setAnswered(null);
    setNow(Date.now());
    setRound((value) => value + 1);
    setFocusPending(true);
  };

  const handleRetry = () => {
    failed.forEach(startLoad);
    setFocusPending(true);
  };

  const waiting = items.length - due.length;
  // An answered question may have left `due` already; it still counts until Next.
  const left = due.length + (answered && !due.some((item) => sameQuestion(item, answered.item)) ? 1 : 0);

  return (
    <div className="flex flex-col gap-4">
      {showQuestion ? (
        <>
          <p className="text-sm text-muted-foreground">
            From lesson:{' '}
            <Link href={current.lessonPath} className={inlineLink}>
              {current.lessonTitle}
            </Link>
          </p>
          <QuizQuestionView
            question={current.question}
            order={answered?.order ?? freshOrder}
            selected={answered?.option ?? null}
            onSelect={handleSelect}
            label={`${plural(left)} to answer today`}
            note={answered?.note}
            nextLabel="Next"
            onNext={handleNext}
            headingRef={questionRef}
          />
        </>
      ) : loading ? (
        <p ref={messageRef} tabIndex={-1} role="status" className="text-sm text-muted-foreground focus-visible:outline-none">
          Loading your missed questions…
        </p>
      ) : failed.length === 0 ? (
        <p ref={messageRef} tabIndex={-1} className="max-w-[30em] text-base text-foreground focus-visible:outline-none">
          {waiting > 0
            ? `Done for today. ${plural(waiting)} you answered correctly ${waiting === 1 ? 'comes' : 'come'} back tomorrow.`
            : NO_MISSED_QUESTIONS_MESSAGE}
        </p>
      ) : null}
      {failed.length > 0 ? (
        <div role="status" className="flex flex-col items-start gap-3 rounded-lg border border-border bg-background p-4">
          <p className="text-sm text-foreground">
            Some of your missed questions couldn&apos;t be loaded. Check your connection, then try again.
          </p>
          <Button type="button" variant="outline" onClick={handleRetry}>
            Try again
          </Button>
        </div>
      ) : null}
    </div>
  );
}
