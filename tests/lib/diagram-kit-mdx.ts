import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import remarkMdx from 'remark-mdx';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

export const ROOT = process.cwd();
export const CURRICULUM = path.join(ROOT, 'content', 'curriculum');
const KIT = new Set(['ArchitectureDiagram', 'SequenceDiagram']);
const BLOCKS = new Set(['ArchitectureDiagram', 'BlockDiagram']);
/** Props the layout needs; caption (often JSX) and className are not evaluated. */
const LAYOUT_PROPS = new Set([
  'title',
  'nodes',
  'ports',
  'edges',
  'cellWidth',
  'cellHeight',
  'gapX',
  'gapY',
  'spreadAnchors',
  'focus',
  'participants',
  'messages',
  'columnWidth',
  'numbered',
]);

type MdxNode = {
  type: string;
  name?: string | null;
  value?: unknown;
  attributes?: MdxNode[];
  children?: MdxNode[];
  position?: { start: { line: number } };
};

export interface KitDiagram {
  file: string;
  line: number;
  component: string;
  props: Record<string, unknown>;
  error?: string;
}

export function mdxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...mdxFiles(full));
    else if (entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

const parser = unified().use(remarkParse).use(remarkMdx);

/** Evaluates a prop expression; lesson diagram props are literal data (arrays, objects, numbers, strings). */
function evaluate(code: string): unknown {
  return new Function(`"use strict"; return (${code});`)();
}

/** Every kit diagram in one MDX file, with its layout props evaluated. */
export function extractKitDiagrams(file: string): KitDiagram[] {
  return readDiagrams(file, fs.readFileSync(file, 'utf8'), KIT);
}

/** Lesson wrapper (grid coordinates) and direct BlockDiagram (pixel coordinates). */
export function extractBlockDiagrams(file: string, raw = fs.readFileSync(file, 'utf8')): KitDiagram[] {
  return readDiagrams(file, raw, BLOCKS);
}

function readDiagrams(file: string, raw: string, tags: ReadonlySet<string>): KitDiagram[] {
  if (![...tags].some((tag) => raw.includes(tag))) return [];
  const body = matter(raw).content;
  const offset = body.length ? raw.slice(0, raw.length - body.length).split('\n').length - 1 : 0;
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  let tree: MdxNode;
  try {
    tree = parser.parse(body) as unknown as MdxNode;
  } catch (error) {
    // One unreadable lesson must not silently remove all its diagrams from the sweep.
    throw new Error(`${rel}: cannot parse lesson diagrams: ${String(error)}`);
  }
  const out: KitDiagram[] = [];
  const visit = (node: MdxNode) => {
    if ((node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && node.name && tags.has(node.name)) {
      const diagram: KitDiagram = { file: rel, line: (node.position?.start.line ?? 0) + offset, component: node.name, props: {} };
      for (const attr of node.attributes ?? []) {
        if (attr.type !== 'mdxJsxAttribute') {
          diagram.error = 'spread attributes ({...x}) cannot be checked';
          continue;
        }
        const name = String(attr.name);
        if (!LAYOUT_PROPS.has(name)) continue;
        const value = attr.value as string | null | { type: string; value: string };
        if (value === null || value === undefined) diagram.props[name] = true;
        else if (typeof value === 'string') diagram.props[name] = value;
        else {
          try {
            diagram.props[name] = evaluate(value.value);
          } catch (error) {
            diagram.error = `prop ${name} is not literal data: ${(error as Error).message}`;
          }
        }
      }
      out.push(diagram);
    }
    for (const child of node.children ?? []) visit(child);
  };
  visit(tree);
  return out;
}
