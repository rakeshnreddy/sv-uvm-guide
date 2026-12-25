/**
 * Build-time reads of the curriculum content for the overview (/curriculum)
 * and the expert index (/curriculum/expert-index).
 *
 * Server only: it reads content/curriculum with node:fs, so never import it
 * from a client component. Both pages are statically rendered, so these reads
 * run once per build.
 */

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

import type { Module as CurriculumTier } from '@/lib/curriculum-data';
import { lessonReadingTime } from '@/lib/curriculum/reading-time';
import { lessonKey } from '@/lib/curriculum-overview';
import { buildExpertIndex, type ExpertIndex } from '@/lib/expert-index';

function defaultRoot(): string {
  return path.join(process.cwd(), 'content', 'curriculum');
}

export interface ManifestTierMeta {
  id: string;
  title: string;
  audience: string;
}

/** Tier titles and audiences from content/curriculum/curriculum.manifest.json. */
export function readManifestTiers(root: string = defaultRoot()): ManifestTierMeta[] {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'curriculum.manifest.json'), 'utf8')) as {
    tiers: ManifestTierMeta[];
  };
  return manifest.tiers.map(({ id, title, audience }) => ({ id, title, audience }));
}

function lessonPath(root: string, tierId: string, moduleId: string, lessonSlug: string): string {
  return path.join(root, tierId, moduleId, `${lessonSlug}.mdx`);
}

/** For a failed read: null when the file does not exist; any other error is thrown again. */
function nullIfMissing(error: unknown): null {
  if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
  throw error;
}

/** The MDX body of a lesson without its frontmatter, or null when the file does not exist. */
export function readLessonBody(
  tierId: string,
  moduleId: string,
  lessonSlug: string,
  root: string = defaultRoot(),
): string | null {
  try {
    return matter(fs.readFileSync(lessonPath(root, tierId, moduleId, lessonSlug), 'utf8')).content;
  } catch (error) {
    return nullIfMissing(error);
  }
}

/**
 * Reading minutes per lesson, keyed "<ModuleFolder>/<lesson>": the full reading
 * time the lesson header shows, so the overview and the lesson page agree.
 */
export function readLessonMinutes(data: readonly CurriculumTier[]): Record<string, number> {
  return Object.fromEntries(
    data.flatMap((tier) =>
      tier.sections.flatMap((section) =>
        section.topics.map((topic) => [lessonKey(section.slug, topic.slug), lessonReadingTime(section.slug, topic.slug).full]),
      ),
    ),
  );
}

/**
 * Every "Expert:" heading across the lessons, grouped by tier and module.
 * Asynchronous reads: parsing every lesson takes many seconds, and each read
 * lets the event loop turn in between.
 */
export async function loadExpertIndex(data: readonly CurriculumTier[], root: string = defaultRoot()): Promise<ExpertIndex> {
  return buildExpertIndex({
    data,
    tiers: readManifestTiers(root),
    readLesson: async (tierId, moduleId, lessonSlug) => {
      try {
        return matter(await fs.promises.readFile(lessonPath(root, tierId, moduleId, lessonSlug), 'utf8')).content;
      } catch (error) {
        return nullIfMissing(error);
      }
    },
  });
}
