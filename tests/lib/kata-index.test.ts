import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import remarkGfm from 'remark-gfm';
import remarkMdx from 'remark-mdx';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { describe, expect, it } from 'vitest';

import manifest from '../../content/curriculum/curriculum.manifest.json';
import { KATA_RECORDS, getKataItems, kataHeadingParts } from '@/components/practice/kata-items';
import { remarkHeadingIds } from '@/lib/curriculum/remark-heading-ids';

import { yieldToEventLoop } from '../setup/event-loop';

interface MdNode {
  type: string;
  data?: { hProperties?: { id: string } };
  position?: { start: { offset: number }; end: { offset: number } };
  children?: MdNode[];
}

const curriculumRoot = path.resolve(__dirname, '../../content/curriculum');
const STALE = 'src/generated/kata-index.json is stale: run npm run generate:curriculum';

const lessons = manifest.tiers.flatMap((tier) =>
  tier.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => {
      const file = path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`);
      return { ref: `${tier.id}/${mod.id}/${lesson}`, body: matter(fs.readFileSync(file, 'utf8')).content };
    }),
  ),
);

const refOf = (kata: { tier: string; module: string; lesson: string }) => `${kata.tier}/${kata.module}/${kata.lesson}`;

/** Letters and digits only, so inline code marks and spacing do not matter. */
const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/** Heading lines that name a kata, read line by line outside code fences: not the generator's parser. */
function kataHeadingLines(body: string): string[] {
  const found: string[] = [];
  let fence: string | null = null;
  for (const line of body.split('\n')) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      continue;
    }
    if (!fence && /^#{1,6}\s.*\bkatas?\b/i.test(line)) found.push(line.replace(/^#+\s+/, ''));
  }
  return found;
}

describe('kata index', () => {
  it('lists every kata heading of every lesson once, in curriculum order', () => {
    const fromLessons = lessons.flatMap(({ ref, body }) => kataHeadingLines(body).map((heading) => `${ref} ${plain(heading)}`));
    expect(fromLessons.length).toBeGreaterThan(100);
    expect(KATA_RECORDS.map((kata) => `${refOf(kata)} ${plain(kata.title)}`), STALE).toEqual(fromLessons);
  });

  it('gives every kata an anchor its lesson page renders, on the heading with that text', async () => {
    const processor = unified().use(remarkParse).use(remarkMdx).use(remarkGfm).use(remarkHeadingIds);
    for (const { ref, body } of lessons) {
      const katas = KATA_RECORDS.filter((kata) => refOf(kata) === ref);
      if (katas.length === 0) continue;
      await yieldToEventLoop();
      const headings = new Map<string, string>();
      const walk = (node: MdNode) => {
        if (node.type === 'heading') headings.set(node.data!.hProperties!.id, body.slice(node.position!.start.offset, node.position!.end.offset));
        node.children?.forEach(walk);
      };
      walk(processor.runSync(processor.parse(body)) as unknown as MdNode);
      for (const kata of katas) {
        expect(headings.has(kata.anchor), `${kata.id}: ${STALE}`).toBe(true);
        expect(plain(headings.get(kata.anchor)!), kata.id).toBe(plain(kata.title));
      }
    }
  }, 120_000);

  it('builds unique ids from the module code, lesson and anchor, with no position in them', () => {
    expect(new Set(KATA_RECORDS.map((kata) => kata.id)).size).toBe(KATA_RECORDS.length);
    for (const kata of KATA_RECORDS) {
      expect(kata.id).toBe(`kata:${kata.module.split('_')[0]}/${kata.lesson}#${kata.anchor}`);
    }
  });
});

describe('kata items', () => {
  it('links each kata to its heading and names its lesson', () => {
    const items = getKataItems();
    expect(items).toHaveLength(KATA_RECORDS.length);
    items.forEach((item, i) => {
      const kata = KATA_RECORDS[i];
      expect(item.href).toBe(`/curriculum/${refOf(kata)}#${kata.anchor}`);
      expect(item.description).toBe(`In the lesson ${item.lessons[0].title}`);
    });
  });

  it('fails loudly on a kata whose lesson is gone', () => {
    expect(() => getKataItems([{ ...KATA_RECORDS[0], lesson: 'gone' }])).toThrow(/names no lesson/);
  });

  it('splits a heading into the task and its label', () => {
    expect(kataHeadingParts('Kata: a shared monitor')).toEqual({ title: 'A shared monitor' });
    expect(kataHeadingParts('Kata 2 (debug): the watchdog fires')).toEqual({ title: 'The watchdog fires', label: 'Kata 2 · debug' });
    expect(kataHeadingParts('Estimation kata: four bugs, one ranking')).toEqual({ title: 'Four bugs, one ranking', label: 'Estimation kata' });
    expect(kataHeadingParts('Kata: calc_lanes() against the visualizer').title).toBe('calc_lanes() against the visualizer');
    expect(kataHeadingParts('Kata extensions')).toEqual({ title: 'Kata extensions' });
  });
});
