'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

import { textLink } from '@/components/curriculum/overview-ui';
import { labelWithCode } from '@/lib/curriculum-overview';
import { loadLessonObjectives, type LessonObjectives } from '@/lib/quiz-bank';
import { cn } from '@/lib/utils';

import type { ModuleMastery, WeakObjectiveEntry } from './assessment-model';

/** Weak objectives shown per module before the rest fold away. */
const VISIBLE_OBJECTIVES = 3;

/**
 * The objectives of every lesson, downloaded once `needed`; null until then,
 * and when the download fails. A row without its text still has the lesson, the
 * objective number and the score.
 */
export function useLessonObjectives(needed: boolean): LessonObjectives | null {
  const [objectives, setObjectives] = useState<LessonObjectives | null>(null);
  useEffect(() => {
    if (!needed) return undefined;
    let active = true;
    loadLessonObjectives().then(
      (loaded) => {
        if (active) setObjectives(loaded);
      },
      () => undefined,
    );
    return () => {
      active = false;
    };
  }, [needed]);
  return objectives;
}

function ObjectiveList({
  items,
  objectives,
  label,
}: {
  items: readonly WeakObjectiveEntry[];
  objectives: LessonObjectives | null;
  label: string;
}) {
  return (
    <ul className="mt-1 space-y-2" aria-label={label}>
      {items.map(({ lessonPath, lessonName, objective, correct, total }) => {
        const text = objectives?.[lessonPath]?.[objective - 1];
        return (
          <li key={`${lessonPath}#${objective}`} className="min-w-0">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3">
              <Link href={lessonPath} className={cn(textLink, 'inline-flex min-h-10 items-center [overflow-wrap:anywhere]')}>
                {lessonName}, objective {objective}
              </Link>
              <span className="text-muted-foreground">
                {correct} of {total} correct
              </span>
            </div>
            {text ? <p className="max-w-[65ch] text-xs text-muted-foreground [overflow-wrap:anywhere]">{text}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}

/** One row per module: lessons done, quizzes at 75% or more, and the lesson objectives to go back to. */
export function ModuleRows({
  modules,
  trackName,
  objectives,
}: {
  modules: readonly ModuleMastery[];
  trackName: string;
  objectives: LessonObjectives | null;
}) {
  const hasWeak = modules.some((mod) => mod.weakObjectives.length > 0);
  return (
    <div className="mt-5">
      <h3 className="text-sm font-semibold text-foreground">Modules you have started</h3>
      {hasWeak ? (
        <p className="mt-1 max-w-[65ch] text-xs text-muted-foreground">
          An objective is listed when you got under 75% of its questions right in your latest try at the lesson quiz. A quiz
          asks only a few questions per objective, so treat it as a pointer to what to reread.
        </p>
      ) : null}
      <ul className="mt-2 divide-y divide-border text-sm" aria-label={`Modules you have started in ${trackName}`}>
        {modules.map((mod) => {
          const name = labelWithCode(mod.code, mod.title);
          const visible = mod.weakObjectives.slice(0, VISIBLE_OBJECTIVES);
          const rest = mod.weakObjectives.slice(VISIBLE_OBJECTIVES);
          return (
            <li key={mod.id} className="min-w-0 py-3">
              <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="font-medium text-foreground [overflow-wrap:anywhere]">{name}</span>
                <span className="text-muted-foreground">
                  {mod.done} of {mod.total} {mod.total === 1 ? 'lesson' : 'lessons'} done
                  {mod.quizzesTaken > 0
                    ? `, ${mod.quizzesPassed} of ${mod.quizzesTaken} ${mod.quizzesTaken === 1 ? 'quiz' : 'quizzes'} at 75% or more`
                    : ''}
                </span>
              </div>
              {visible.length > 0 ? (
                <ObjectiveList items={visible} objectives={objectives} label={`Objectives to reread in ${name}`} />
              ) : null}
              {rest.length > 0 ? (
                <details className="mt-1">
                  <summary className="cursor-pointer py-2 font-medium text-foreground">
                    {rest.length} more {rest.length === 1 ? 'objective' : 'objectives'} under 75%
                  </summary>
                  <ObjectiveList items={rest} objectives={objectives} label={`More objectives to reread in ${name}`} />
                </details>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
