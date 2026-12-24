/**
 * Reading times from the generated word counts (scripts/generate-reading-time.mjs),
 * so the lesson header, the module cards and the route totals agree.
 *
 * Server only: it imports the counts of every lesson, so client components take
 * the finished numbers as props.
 */
import readingTime from '@/generated/reading-time.json';
import { lessonKey, readingMinutes, type ReadingTime } from '@/lib/curriculum-overview';

const lessons: Readonly<Record<string, { full: number; core: number } | undefined>> = readingTime.lessons;

/** Minutes for one lesson; zeros, which nothing displays, for a lesson that was never counted. */
export function lessonReadingTime(moduleId: string, lessonSlug: string): ReadingTime {
  const words = lessons[lessonKey(moduleId, lessonSlug)];
  return { full: readingMinutes(words?.full ?? 0), core: readingMinutes(words?.core ?? 0) };
}

/** Minutes for a run of lessons, such as a route's sequence: the sum of the times their pages show. */
export function totalReadingTime(sequence: readonly { moduleId: string; lessonSlug: string }[]): ReadingTime {
  return sequence.reduce<ReadingTime>(
    (total, { moduleId, lessonSlug }) => {
      const lesson = lessonReadingTime(moduleId, lessonSlug);
      return { full: total.full + lesson.full, core: total.core + lesson.core };
    },
    { full: 0, core: 0 },
  );
}
