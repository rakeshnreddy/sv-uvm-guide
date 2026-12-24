/*
 * The Practice hub's katas, from src/generated/kata-index.json (written by
 * scripts/generate-kata-index.mjs from the lesson headings). Server-side data,
 * like practice-links.ts: never import it from a client component.
 */
import kataIndex from '@/generated/kata-index.json';
import { resolveLessonRef, type PracticeItem } from '@/lib/practice-links';

export interface KataRecord {
  /** `kata:<module code>/<lesson>#<anchor>`: does not depend on the kata's position. */
  id: string;
  /** The heading's text in the lesson. */
  title: string;
  /** Tier folder, for example `T1_Foundational`. */
  tier: string;
  /** Module folder. */
  module: string;
  lesson: string;
  /** The heading's id on the lesson page. */
  anchor: string;
}

export const KATA_RECORDS: readonly KataRecord[] = kataIndex.katas;

/**
 * A kata heading as a row reads it: the task as the title and the label before
 * the colon beside it. "Kata 2 (debug): the watchdog fires" is titled "The
 * watchdog fires" and labelled "Kata 2 · debug". A plain "Kata" label says
 * nothing in a list of katas, so it is dropped. A heading with no label keeps
 * its text. The first letter is raised only on an ordinary word, never on an
 * identifier such as calc_lanes().
 */
export function kataHeadingParts(heading: string): { title: string; label?: string } {
  const match = /^([^:]*\bkata\b[^:]*):\s+(.+)$/i.exec(heading);
  if (!match) return { title: heading };
  const task = match[2];
  const title = /^[a-z][a-z-]*(?=[\s,]|$)/.test(task) ? task.charAt(0).toUpperCase() + task.slice(1) : task;
  const label = match[1].trim().replace(/\s*\(([^)]*)\)$/, ' · $1');
  return label.toLowerCase() === 'kata' ? { title } : { title, label };
}

/** A hub row for a kata. It has no practice kind: a kata is part of its lesson, not a page of its own. */
export interface KataItem extends Omit<PracticeItem, 'kind'> {
  label?: string;
}

/** Every kata in curriculum order, linking to its heading in the lesson. */
export function getKataItems(records: readonly KataRecord[] = KATA_RECORDS): KataItem[] {
  return records.map((kata) => {
    const lesson = resolveLessonRef(`${kata.module}/${kata.lesson}`);
    if (!lesson) throw new Error(`${kata.id} names no lesson: run npm run generate:curriculum`);
    const line = `In the lesson ${lesson.title}`;
    return {
      id: kata.id,
      ...kataHeadingParts(kata.title),
      description: line,
      // As written: a full stop or question mark in a lesson title must not cut the line.
      outcome: line,
      href: `${lesson.href}#${kata.anchor}`,
      status: 'available',
      lessons: [lesson],
      order: lesson.order,
    };
  });
}
