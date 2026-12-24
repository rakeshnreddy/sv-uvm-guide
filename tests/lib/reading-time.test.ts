import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';

import manifest from '../../content/curriculum/curriculum.manifest.json';
import { READING_TIME_VERSION, countLessonWords, lessonHash } from '../../scripts/generate-reading-time.mjs';
import readingTime from '@/generated/reading-time.json';
import { formatReadingTime, readingMinutes } from '@/lib/curriculum-overview';
import { lessonReadingTime, totalReadingTime } from '@/lib/curriculum/reading-time';

const curriculumRoot = path.resolve(__dirname, '../../content/curriculum');
const STALE = 'src/generated/reading-time.json is stale: run node scripts/generate-reading-time.mjs';

const lessons = manifest.tiers.flatMap((tier) =>
  tier.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      key: `${mod.id}/${lesson}`,
      body: matter(fs.readFileSync(path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`), 'utf8')).content,
    })),
  ),
);
const counts = readingTime.lessons as Record<string, { full: number; core: number; hash: string }>;

/** Every kind of block a lesson uses, with a few words in each. */
const FIXTURE = `import { Widget } from './widget'

export const data = { note: "never counted as prose" }

Before the first section.

## Quick Take

A **bold**ly joined word, \`inline code\` and a [link here](https://example.com/not/counted).

\`\`\`systemverilog
module never_counted; endmodule
\`\`\`

## Build Your Mental Model

### A heading

<Quiz questions={[{ question: "Not counted?", answers: [{ text: "Not counted", correct: true }] }]} />

<figure>
<div className="fig-panel">
<div className="fig-titlebar"><span>Label skipped</span></div>
<svg viewBox="0 0 1 1">
<title>Skipped</title>
<text>Skipped</text>
</svg>
</div>
<figcaption>Caption counts here.</figcaption>
</figure>

<p className="sr-only">Hidden text.</p>

## Practice & Reinforce

- one item
- two — items

| Head | Cell |
|---|---|
| a | <span>{"b"}</span> |

<details>
<summary>Predict it</summary>

The answer{' '}counts.

</details>

{data.note}
`;

describe('countLessonWords', () => {
  it('counts the prose of a lesson exactly, without props, code, figure drawings or data', () => {
    // Before the first section: 4.
    // Quick Take: heading 2, "A boldly joined word, inline code and a link here." 10.
    // Mental Model: heading 4, "A heading" 2, caption 3.
    // Practice: heading 2 (the "&" is not a word), list 4 (nor is the dash), table 4, summary 2, "The answer counts." 3.
    expect(countLessonWords(FIXTURE)).toEqual({ full: 4 + 12 + 9 + 15, core: 12 + 9 });
  });

  it('gives nothing for an empty body', () => {
    expect(countLessonWords('')).toEqual({ full: 0, core: 0 });
  });
});

describe('the generated counts', () => {
  it('cover every lesson in the manifest and match the lesson files', () => {
    expect(readingTime.version, STALE).toBe(READING_TIME_VERSION);
    expect(Object.keys(counts), STALE).toEqual(lessons.map((lesson) => lesson.key));
    for (const { key, body } of lessons) expect(counts[key].hash, `${key}: ${STALE}`).toBe(lessonHash(body));
  });

  it('match a fresh count of the first lesson', () => {
    const { key, body } = lessons[0];
    expect(counts[key]).toMatchObject(countLessonWords(body));
  }, 60_000);

  it('give every lesson a core that is part of the whole', () => {
    for (const [key, { full, core }] of Object.entries(counts)) {
      expect(core, key).toBeGreaterThan(0);
      expect(core, key).toBeLessThan(full);
    }
  });
});

describe('reading times', () => {
  it('keep F1A under 45 minutes in full: the raw MDX count said 131', () => {
    const { full, core } = lessonReadingTime('F1A_The_Cost_of_Bugs', 'index');
    expect(full).toBeGreaterThan(20);
    expect(full).toBeLessThan(45);
    expect(core).toBeLessThan(full);
  });

  it('add up over a run of lessons to the times their pages show', () => {
    const a = { moduleId: 'F1A_The_Cost_of_Bugs', lessonSlug: 'index' };
    const b = { moduleId: 'F2B_Dynamic_Structures', lessonSlug: 'index' };
    const [first, second] = [a, b].map((lesson) => lessonReadingTime(lesson.moduleId, lesson.lessonSlug));
    expect(totalReadingTime([a, b])).toEqual({ full: first.full + second.full, core: first.core + second.core });
    expect(totalReadingTime([])).toEqual({ full: 0, core: 0 });
  });

  it('are zero, so nothing is shown, for a lesson that was never counted', () => {
    expect(lessonReadingTime('F1A_The_Cost_of_Bugs', 'no-such-lesson')).toEqual({ full: 0, core: 0 });
  });

  it('round to whole minutes and read as hours from an hour up', () => {
    expect([0, 1, 180, 450].map(readingMinutes)).toEqual([0, 1, 1, 3]);
    expect([45, 60, 145, 599, 600, 1234].map(formatReadingTime)).toEqual(['45 min', '1 h', '2 h 25 min', '9 h 59 min', '10 h', '21 h']);
  });
});
