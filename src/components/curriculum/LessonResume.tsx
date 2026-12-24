"use client";

import { CornerDownRight, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

import { focusElement, mainContentTarget } from "@/components/search/focus-target";
import { resumeSection, resumeSectionLabel } from "@/lib/continue-lesson";
import type { TocEntry } from "@/lib/curriculum/remark-heading-ids";
import { useHydrated } from "@/lib/learner-store/react";
import { curriculumProgressRecord, lessonLogRecord, saveLessonSection } from "@/lib/learner-store/repositories/lessons";
import { cn } from "@/lib/utils";

import { jumpToHeading } from "./jump-to-heading";
import { SECTION_DWELL_MS, dwellToReplace, resumeIndex } from "./lesson-reading";
import { tocLabel } from "./LessonToc";
import { focusRing, secondaryAction } from "./overview-ui";
import { useActiveHeading } from "./useLessonReading";

export interface LessonResumeProps {
  /** Canonical lesson path, '/curriculum/<Tier>/<Module>/<lesson>'. */
  lessonPath: string;
  /** The lesson's sections, as "On this page" lists them. */
  entries: readonly TocEntry[];
}

/** One 44 px row whatever the section is called: the label is cut short, never wrapped. */
const ROW_CLASS = "mt-4 h-11 min-w-0 print:hidden";

/**
 * The row's space before hydration (literal, so Tailwind sees it): kept only
 * when lessonResumeScript marked <html>. A test keeps the attribute name equal
 * to the script's.
 */
export const RESUME_ROW_BEFORE_READY = "hidden [html[data-lesson-resume]_&]:block";

/** What the page offers: undefined until the browser's records are read, -1 for nothing. */
type Offer = number | undefined;

function isModifiedClick(event: Pick<MouseEvent, "button" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey">): boolean {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/**
 * Resume inside a long lesson: saves the section being read in this browser,
 * and on the next visit offers "Resume at <section>" in the header block. The
 * page never scrolls on its own; only the link moves the reader.
 *
 * The offer is what was saved before this view, so it stays put while the
 * reader moves on. Opening the lesson and reading its first lines keeps the
 * saved section; saving follows the reader again once they reach it, use or
 * dismiss the offer, pick a section in "On this page", or read on before it
 * (dwellToReplace). A saved section that the lesson no longer has is
 * forgotten, so Continue stops naming it too.
 */
export default function LessonResume({ lessonPath, entries }: LessonResumeProps) {
  const hydrated = useHydrated();
  const [offer, setOffer] = useState<Offer>(undefined);
  const activeId = useActiveHeading(entries.map((entry) => entry.id));

  // Read once, on the first render that can see the browser's records.
  if (hydrated && offer === undefined) {
    const saved = resumeSection(lessonLogRecord.read(), curriculumProgressRecord.read(), lessonPath);
    setOffer(resumeIndex(entries, saved?.id));
  }

  // Forget a saved section that this lesson no longer has.
  useEffect(() => {
    const saved = lessonLogRecord.read().lessons[lessonPath]?.section;
    if (saved && resumeIndex(entries, saved.id) === -1) saveLessonSection(lessonPath, null);
  }, [entries, lessonPath]);

  // Whether saving follows the reader, whatever was offered.
  const [following, setFollowing] = useState(false);
  /** The section before the offered one that the reader has already dwelled in, -1 for none. */
  const dwelled = useRef(-1);
  useEffect(() => {
    if (!activeId || offer === undefined) return undefined;
    const index = entries.findIndex((entry) => entry.id === activeId);
    const wait = dwellToReplace(index, following ? -1 : offer, dwelled.current);
    if (wait === null) return undefined;
    const dwellTimer = window.setTimeout(() => {
      dwelled.current = index;
    }, SECTION_DWELL_MS);
    const saveTimer = window.setTimeout(() => {
      setFollowing(true);
      // The first section is the start of the lesson: nothing to resume.
      saveLessonSection(lessonPath, index > 0 ? { id: entries[index].id, text: tocLabel(entries[index]) } : null);
    }, wait);
    return () => {
      window.clearTimeout(dwellTimer);
      window.clearTimeout(saveTimer);
    };
  }, [activeId, entries, following, lessonPath, offer]);

  // A link in "On this page" to a later section than the first is the reader's
  // own choice of place. Capture: the contents sheet closes on the same click.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (isModifiedClick(event) || !(event.target instanceof Element)) return;
      const href = event.target.closest("[data-lesson-toc] a[href]")?.getAttribute("href");
      if (entries.findIndex((entry) => `#${entry.id}` === href) > 0) setFollowing(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [entries]);

  if (offer === undefined) return <div aria-hidden="true" className={cn(ROW_CLASS, RESUME_ROW_BEFORE_READY)} />;
  const entry = entries[offer];
  if (!entry) return null;
  const label = resumeSectionLabel(tocLabel(entry));

  const resume = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(event)) return;
    if (jumpToHeading(entry.id)) {
      event.preventDefault();
      setFollowing(true);
    }
  };

  const dismiss = () => {
    saveLessonSection(lessonPath, null);
    setOffer(-1);
    // The button goes away with the row: keep focus at the top of the lesson.
    const heading = mainContentTarget();
    if (heading) focusElement(heading);
  };

  return (
    <div data-testid="lesson-resume" className={cn(ROW_CLASS, "flex items-center gap-1")}>
      <a href={`#${entry.id}`} onClick={resume} title={label} className={cn(secondaryAction, "min-w-0")}>
        <CornerDownRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="truncate">{label}</span>
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Forget this place in the lesson"
        title="Forget this place in the lesson"
        className={cn(
          "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 ease-bench hover:bg-muted hover:text-foreground motion-reduce:transition-none",
          focusRing,
        )}
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}
