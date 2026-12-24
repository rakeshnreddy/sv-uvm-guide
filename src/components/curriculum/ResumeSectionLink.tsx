import Link from 'next/link';
import React from 'react';

import { resumeSectionLabel } from '@/lib/continue-lesson';
import type { LessonSection } from '@/lib/learner-store/repositories/lessons';
import { cn } from '@/lib/utils';

import { textLink } from './overview-ui';

/** The link's row: one 40 px line, so a surface can keep its space before the browser's records are read. */
export const RESUME_SECTION_ROW_CLASS = 'mt-1 h-10 min-w-0';

/**
 * "Resume at <section>" under a Continue action: opens the lesson to continue
 * at the section this browser saved last. If the lesson no longer has that
 * section it opens at the top, and the lesson page forgets the section.
 */
export function ResumeSectionLink({ lessonHref, section }: { lessonHref: string; section: LessonSection }) {
  const label = resumeSectionLabel(section.text);
  return (
    <div className={cn(RESUME_SECTION_ROW_CLASS, 'flex items-center')}>
      <Link
        href={`${lessonHref}#${section.id}`}
        title={label}
        data-testid="continue-resume-section"
        className={cn(textLink, 'flex h-10 min-w-0 items-center text-ui')}
      >
        <span className="truncate">{label}</span>
      </Link>
    </div>
  );
}
