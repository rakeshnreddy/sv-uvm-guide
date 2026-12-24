#!/usr/bin/env node
/**
 * Counts the words a learner reads in each lesson, for the reading times on
 * the lesson page and on /curriculum (src/lib/curriculum/reading-time.ts).
 *
 *   node scripts/generate-reading-time.mjs           write src/generated/reading-time.json
 *   node scripts/generate-reading-time.mjs --check   exit 1 when the file on disk is stale
 *
 * Counted: the text of the parsed MDX, which is paragraphs, headings, lists,
 * tables, notes, inline code, answers that open on a click and figure captions.
 * Not counted: component props (quiz and interview data among them), code
 * blocks, imports, drawings and the labels inside figures.
 *
 * Each entry holds `full`, the whole lesson, `core`, its Quick Take and Build
 * Your Mental Model sections, and `hash`, a digest of the lesson body the words
 * were counted from. A lesson whose hash is unchanged is not parsed again:
 * parsing all of them takes tens of seconds. Raise READING_TIME_VERSION when
 * the counting rules change, so every lesson is counted afresh.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const curriculumRoot = path.join(root, "content", "curriculum");
const outputPath = path.join(root, "src", "generated", "reading-time.json");
export const READING_TIME_VERSION = 1;

/** The H2 sections that make up the core of a lesson. */
const CORE_SECTIONS = new Set(["quick take", "build your mental model"]);

/** Nodes that show no prose of their own. */
const SKIPPED_NODES = new Set(["code", "html", "yaml", "definition", "image", "imageReference", "mdxjsEsm"]);
/** Elements whose content is a drawing, code or data. */
const SKIPPED_ELEMENTS = new Set(["svg", "pre", "script", "style"]);
/** Elements that sit inside a line, so they do not end a word. */
const INLINE_ELEMENTS = new Set(["a", "abbr", "b", "code", "em", "i", "kbd", "mark", "s", "small", "span", "strong", "sub", "sup", "u"]);
const INLINE_NODES = new Set(["emphasis", "strong", "delete", "link", "linkReference"]);

const isElement = (node) => node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement";

function isScreenReaderOnly(node) {
  const className = node.attributes?.find((attribute) => attribute.name === "className")?.value;
  return typeof className === "string" && className.split(/\s+/).includes("sr-only");
}

/** `{"text"}` and `{' '}` render as text; any other expression is code. */
function literalText(expression) {
  const match = /^\s*(["'])((?:(?!\1)[^\\])*)\1\s*$/.exec(expression);
  return match ? match[2] : " ";
}

/** The text a learner reads in a node. Block boundaries become spaces, so words never run together. */
function proseText(node, inFigure = false) {
  if (SKIPPED_NODES.has(node.type)) return " ";
  let captionOnly = inFigure;
  if (isElement(node)) {
    if (SKIPPED_ELEMENTS.has(node.name) || isScreenReaderOnly(node)) return " ";
    if (node.name === "figure") captionOnly = true;
    if (node.name === "figcaption") captionOnly = false;
  }
  if (node.type === "break") return " ";
  if (node.type === "text" || node.type === "inlineCode") return captionOnly ? " " : node.value;
  if (node.type === "mdxTextExpression" || node.type === "mdxFlowExpression") return captionOnly ? " " : literalText(node.value);
  const text = (node.children ?? []).map((child) => proseText(child, captionOnly)).join("");
  return INLINE_NODES.has(node.type) || (isElement(node) && INLINE_ELEMENTS.has(node.name)) ? text : ` ${text} `;
}

/** A word holds at least one letter or digit, so dashes, arrows and operators on their own are not words. */
function countWords(text) {
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);

/** Words of prose in an MDX lesson body (without its frontmatter): the whole lesson and its core sections. */
export function countLessonWords(body) {
  let full = 0;
  let core = 0;
  let inCore = false;
  for (const node of parser.parse(body).children) {
    const text = proseText(node);
    if (node.type === "heading" && node.depth <= 2) inCore = CORE_SECTIONS.has(text.replace(/\s+/g, " ").trim().toLowerCase());
    const words = countWords(text);
    full += words;
    if (inCore) core += words;
  }
  return { full, core };
}

/** The digest stored with a count: it changes when the lesson body does. */
export function lessonHash(body) {
  return createHash("sha256").update(body).digest("hex").slice(0, 12);
}

/** Counts every lesson in the manifest, keyed "<ModuleFolder>/<lesson>", taking unchanged ones from `previous`. */
export function buildReadingTime(previous) {
  const known = previous?.version === READING_TIME_VERSION ? previous.lessons : {};
  const manifest = JSON.parse(fs.readFileSync(path.join(curriculumRoot, "curriculum.manifest.json"), "utf8"));
  const lessons = {};
  for (const tier of manifest.tiers) {
    for (const mod of tier.modules) {
      for (const lesson of mod.lessons) {
        const key = `${mod.id}/${lesson}`;
        const body = matter(fs.readFileSync(path.join(curriculumRoot, tier.id, mod.id, `${lesson}.mdx`), "utf8")).content;
        const hash = lessonHash(body);
        lessons[key] = known[key]?.hash === hash ? known[key] : { ...countLessonWords(body), hash };
      }
    }
  }
  return { version: READING_TIME_VERSION, lessons };
}

/** One lesson per line keeps diffs readable. */
export function serializeReadingTime(index) {
  const rows = Object.entries(index.lessons).map(([key, entry]) => `${JSON.stringify(key)}:${JSON.stringify(entry)}`);
  return `{"version":${index.version},"lessons":{\n${rows.join(",\n")}\n}}\n`;
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";
  let previous;
  try {
    previous = JSON.parse(current);
  } catch {
    // Missing or damaged (a merge conflict, say): count every lesson.
  }
  const index = buildReadingTime(previous);
  const serialized = serializeReadingTime(index);
  const count = Object.keys(index.lessons).length;
  if (process.argv.includes("--check")) {
    if (current !== serialized) {
      console.error("src/generated/reading-time.json is stale. Run: node scripts/generate-reading-time.mjs");
      process.exit(1);
    }
    console.log(`Reading times are up to date (${count} lessons).`);
  } else {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, serialized);
    console.log(`Wrote ${path.relative(root, outputPath)}: ${count} lessons.`);
  }
}
