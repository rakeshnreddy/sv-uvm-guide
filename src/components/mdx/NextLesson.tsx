import React from "react";

import { getLessonContext } from "@/lib/curriculum/lesson-context";
import { routeNextOptions } from "@/lib/curriculum/lesson-route-next";
import { lessonSegments } from "@/lib/curriculum/lesson-urls";
import { coreNextLesson } from "@/lib/curriculum/next-lesson-line";
import { PROSE_MEASURE_CLASS } from "@/components/ui/Prose";
import { cn } from "@/lib/utils";

import NextLessonLine from "./NextLessonLine";

export interface NextLessonProps {
  /**
   * The lesson whose successor to show, as segments or a `/curriculum/…` URL.
   * Leave it out in lessons: the lesson page passes the current lesson, so
   * authors write `<NextLesson />` on its own line in References & Next Topics.
   */
  lesson?: string | readonly string[];
  className?: string;
}

/**
 * Hidden on screen, printed: a block-level <span>, so it is valid both on its
 * own line and inside a paragraph.
 */
export const NEXT_LESSON_LINE_CLASS = cn("my-[1.25em] hidden print:block", PROSE_MEASURE_CLASS);

/**
 * The "Next:" line of References & Next Topics, generated from the same data
 * as the page's Next block (the core path skips electives; an elective returns
 * to the path), so the two always agree (G30-LINK-02, spine §5.9).
 *
 * For a learner who follows a route in this browser, the line names the
 * route's next lesson instead (and the core path's, when they differ), as the
 * Next block's "Next on your <route> route" does. The server render names the
 * core path's next lesson; NextLessonLine switches to the route after
 * hydration (next-lesson-line.ts).
 *
 * On screen it is hidden, because the lesson page's Next block
 * (LessonNextBlock) sits right below it and says the same thing; the Next
 * block is not printed, so print keeps this line and a printed lesson still
 * names what comes next.
 */
export function NextLesson({ lesson, className }: NextLessonProps) {
  const segments = lessonSegments(lesson);
  const context = segments ? getLessonContext(segments) : undefined;
  if (!context) return null;
  const { lesson: current, next } = context;

  return (
    <NextLessonLine
      core={coreNextLesson(next)}
      track={current.track}
      routes={routeNextOptions(current.moduleId, current.slug[2])}
      className={cn(NEXT_LESSON_LINE_CLASS, className)}
    />
  );
}

export default NextLesson;
