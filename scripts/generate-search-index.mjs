#!/usr/bin/env node
/**
 * Builds the client-side search index: the curriculum plus practice and reference pages.
 *
 *   node scripts/generate-search-index.mjs           write src/generated/search-index.json
 *   node scripts/generate-search-index.mjs --check   exit 1 when the committed index is stale
 *
 * The index is deliberately small and holds no lesson body text:
 * - per tier: its folder and title;
 * - per module: its folder, title and track (core or elective);
 * - per lesson: its slug, title, description and every H2/H3 heading;
 * - per lesson, `terms`: the identifiers its sections use (see collectTerms),
 *   and `topics`: the names of the knowledge hub's key terms it teaches
 *   (CONCEPT_TERMS in src/lib/concept-terms.ts).
 * Search results link to `/curriculum/<tier>/<module>/<lesson>` and, for
 * headings, `#<anchor>`.
 *
 * Beside the curriculum, `items` lists the other places a learner can open,
 * each with a kind, a title, a one-line description, keywords, an href and an
 * optional module code (no body text):
 * - labs (available ones) from the lab registry (src/generated/lab-registry.ts);
 * - exercises, interactive models (interactives, diagrams and charts) and tools
 *   from PRACTICE_PAGES in src/lib/practice-links.ts;
 * - the interview question banks in content/interview-questions/*.json,
 *   linking to their section of /interview-prep;
 * - the reference pages from REFERENCE_LINKS in src/lib/site-links.ts, with the
 *   description from each page's metadata; Resources also carries the names of
 *   the tools and documents it lists, from src/lib/resources.ts.
 * The TypeScript sources are transpiled on the fly with their runtime imports
 * replaced by small stubs, so the script needs no TypeScript loader.
 *
 * Order and membership come from content/curriculum/curriculum.manifest.json,
 * the same source scripts/generate-curriculum-data.ts reads; titles and
 * descriptions are read the way that generator reads them.
 *
 * Anchors come from src/lib/heading-slug.ts (transpiled on the fly). The
 * slugger is fed every markdown heading of the page (h1 to h6) in document
 * order, so a repeated heading gets the same "-1", "-2" suffix the lesson
 * page gives it. A heading entry is `[text, depth]` when its anchor is
 * `headingSlug(text)`, and `[text, depth, anchor]` otherwise, which keeps the
 * file small: the search code rebuilds the common case with headingSlug.
 *
 * Names of tools (TOOL_NAMES in src/components/search/tool-names.ts) are
 * indexed the same way, so "verilator" finds the lessons that use it.
 *
 * `terms` is one string, "get_next_item:3b,12a item_done:3c": each identifier in
 * lowercase, then the sections that use it most, as the position in `headings`
 * and a level (a: once or twice, b: often, c: very often). It is a string
 * because the same data as JSON arrays is about a third larger.
 *
 * The browser downloads the whole file on the first search, so its size has a
 * budget (SEARCH_INDEX_BUDGET); the script fails when the index outgrows it.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import matter from "gray-matter";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import ts from "typescript";
import { unified } from "unified";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const curriculumRoot = path.join(root, "content", "curriculum");
const outputPath = path.join(root, "src", "generated", "search-index.json");
const INDEXED_DEPTHS = new Set([2, 3]);
export const SEARCH_INDEX_VERSION = 4;
/** The most the index may weigh, in bytes: the file, and the file compressed as a server sends it (gzip). */
export const SEARCH_INDEX_BUDGET = { raw: 340 * 1024, gzip: 100 * 1024 };
/** Descriptions of the non-lesson items keep their first sentence, cut to at most this many characters. */
export const ITEM_DESCRIPTION_MAX = 120;
/** The order kinds are listed in the index. */
export const ITEM_KINDS = ["lab", "exercise", "model", "tool", "interview", "reference"];

/** Loads src/lib/heading-slug.ts, the one anchor algorithm the lesson page also uses. */
export async function loadHeadingSlug() {
  const source = fs.readFileSync(path.join(root, "src", "lib", "heading-slug.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

/**
 * Runtime imports of the TypeScript sources this script reads, and what each
 * resolves to here: module source text, a JSON file, or another TypeScript
 * module transpiled the same way. Type-only imports vanish in the transpile.
 * An import that is not listed fails loudly instead of loading half the app.
 */
const MANIFEST_JSON = { json: "content/curriculum/curriculum.manifest.json" };
export const TS_IMPORT_STUBS = {
  "@/lib/curriculum-data": { source: "export const curriculumData = [];" },
  "@/lib/lab-registry": { source: "export const getLabById = () => undefined; export const getAllLabs = () => [];" },
  "@/lib/site-links": { ts: "src/lib/site-links.ts" },
  "../../content/curriculum/curriculum.manifest.json": MANIFEST_JSON,
  "@/content/curriculum/curriculum.manifest.json": MANIFEST_JSON,
};

function dataUrl(source) {
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
}

/** A TypeScript module from the repo as a data: URL, its imports resolved through TS_IMPORT_STUBS. */
function tsModuleUrl(relativePath, seen = new Set()) {
  if (seen.has(relativePath)) throw new Error(`Import cycle through ${relativePath}`);
  const source = fs.readFileSync(path.join(root, relativePath), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  return dataUrl(
    outputText.replace(/(\bfrom\s*|\bimport\s*)(["'])([^"']+)\2/g, (match, keyword, quote, specifier) => {
      const stub = TS_IMPORT_STUBS[specifier];
      if (!stub) throw new Error(`${relativePath} imports ${specifier}; add it to TS_IMPORT_STUBS in scripts/generate-search-index.mjs`);
      let url;
      if (stub.source) url = dataUrl(stub.source);
      else if (stub.json) url = dataUrl(`export default ${fs.readFileSync(path.join(root, stub.json), "utf8")};`);
      else url = tsModuleUrl(stub.ts, new Set([...seen, relativePath]));
      return `${keyword}${quote}${url}${quote}`;
    }),
  );
}

/** Imports a TypeScript module from the repo (see TS_IMPORT_STUBS). */
export function importTsModule(relativePath) {
  return import(tsModuleUrl(relativePath));
}

const { EDA_PLAYGROUND_TERM, TOOL_NAMES } = await importTsModule("src/components/search/tool-names.ts");
const TOOLS = new Set(TOOL_NAMES);

/**
 * The first sentence: up to the first ".", "!" or "?" that is followed by a
 * capital letter or the end of the text, so "e.g. a" or "v1.2" do not end it.
 */
export function firstSentence(text) {
  const flat = String(text ?? "").replace(/\s+/g, " ").trim();
  const end = /[.!?](?=\s+["“(]?[A-Z0-9]|$)/.exec(flat);
  return end ? flat.slice(0, end.index + 1) : flat;
}

/**
 * One line for a search result: the first sentence when it fits in `max`
 * characters, otherwise cut at the last word boundary that leaves room for an
 * ellipsis, so the line, ellipsis included, is at most `max` characters.
 */
export function oneLine(text, max = ITEM_DESCRIPTION_MAX) {
  const sentence = firstSentence(text);
  if (sentence.length <= max) return sentence;
  const cut = sentence.slice(0, max);
  const space = cut.lastIndexOf(" ");
  const words = space > max / 2 ? cut.slice(0, space) : cut.slice(0, max - 1);
  return `${words.replace(/[\s,;:.\-–—(]+$/, "")}…`;
}

/** "I-SV-2B_Advanced_Constrained_Randomization/solver-debug" → "I-SV-2B". */
function codeOfLessonRef(ref) {
  return ref ? ref.split("/")[0].split("_")[0] : undefined;
}

/** Unique, lowercase keywords in first-seen order. */
function keywords(...values) {
  const seen = new Set();
  for (const value of values.flat()) {
    const word = String(value ?? "").trim().toLowerCase();
    if (word) seen.add(word);
  }
  return [...seen];
}

/** Words search ignores in a query (STOP_WORDS in src/components/search/search-engine.ts); never worth a keyword. */
export const KEYWORD_STOP_WORDS = new Set([
  "a", "an", "and", "the", "of", "to", "in", "on", "for", "with", "vs", "is", "are", "how", "what", "why",
]);

/** Function words that name no topic, left out of derived keywords along with the stop words. */
const GENERIC_KEYWORD_WORDS = new Set([
  "as", "at", "be", "by", "can", "each", "from", "into", "it", "its", "no", "not", "or", "so", "that", "their",
  "them", "then", "they", "this", "through", "up", "use", "when", "which", "without", "you", "your",
]);

/**
 * Verbs, counts and filler from outcome lines and lesson titles ("prove", "fixed",
 * "completes", "before"): they name no topic, so a query for them should not
 * pull in practice items. Kept explicit, so a topic word is never dropped by rule.
 */
const FILLER_KEYWORD_WORDS = new Set([
  "arrives", "aware", "based", "before", "bottom", "broken", "build", "capture", "catch", "catches", "changing",
  "close", "compare", "complete", "completes", "contradicts", "describe", "draw", "early", "editing", "fails",
  "find", "first", "fix", "fixed", "four", "integrating", "itself", "level", "off", "own", "pass", "passively",
  "pick", "pinpoint", "planted", "predict", "prove", "right", "run", "see", "show", "spot", "three", "two",
  "waiting", "watches", "write",
]);

/** Words as search tokenizes them (tokenizeSearchText): lowercase, SystemVerilog identifiers kept whole. */
function searchWords(text) {
  return String(text ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9_$]+/)
    .filter(Boolean);
}

/**
 * Topic keywords for a practice item, from data already true of it: the words
 * of its authored outcome line and the titles of the lessons that teach it
 * (for a lab, its launching lesson and every lesson that places its LabLink).
 * Single letters, stop words, function words, filler verbs and words already in its title,
 * one-line description or other keywords are left out: they add size and no match.
 *
 * @param {{ title: string, description: string, outcome?: string, lessonTitles?: string[] }} entry
 * @param {string[]} [existing]
 * @returns {string[]}
 */
export function topicKeywords({ title, description, outcome, lessonTitles = [] }, existing = []) {
  const known = new Set([...searchWords(title), ...searchWords(oneLine(description)), ...existing.flatMap(searchWords)]);
  const words = [];
  for (const word of [...searchWords(outcome), ...lessonTitles.flatMap((lessonTitle) => searchWords(stripCodePrefix(lessonTitle)))]) {
    if (word.length < 2 || KEYWORD_STOP_WORDS.has(word) || GENERIC_KEYWORD_WORDS.has(word) || FILLER_KEYWORD_WORDS.has(word) || known.has(word)) continue;
    known.add(word);
    words.push(word);
  }
  return words;
}

/** "F2D: Reusable Code and Parallelism" → "Reusable Code and Parallelism". */
function stripCodePrefix(title) {
  // A module code holds a digit, so "Semaphores: Keys…" keeps its first word.
  return String(title ?? "").replace(/^(?=[A-Za-z-]*\d)[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*:\s*/, "");
}

/**
 * The title of the lesson a ref names: "<ModuleFolder>/<lesson>", a bare
 * module folder or a module code (its index lesson), as resolveLessonRef in
 * src/lib/practice-links.ts reads refs. Undefined when it names nothing.
 */
function lessonTitleOf(lessonTitles, ref) {
  if (!ref) return undefined;
  const [moduleRef, lessonSlug = "index"] = ref.split("/");
  const moduleId = lessonTitles.moduleIds.get(moduleRef) ?? lessonTitles.moduleIds.get(moduleRef.split("_")[0]);
  return moduleId ? lessonTitles.titles.get(`${moduleId}/${lessonSlug}`) : undefined;
}

/** Sections kept per identifier and lesson: the ones that use it most. */
const TERM_SECTIONS_PER_LESSON = 2;

/** An identifier used in more lessons than this is listed only for the lessons that use it more than in passing. */
const COMMON_TERM_LESSONS = 10;

/**
 * SystemVerilog words with no underscore or "$" that name a language feature
 * and are not everyday English, plus "case", for "unique case". Words such as
 * "class" or "wait" are left out: nearly every section uses them, so they would
 * point nowhere.
 */
const LANGUAGE_WORDS = new Set([
  "case", "casex", "casez", "covergroup", "coverpoint", "defparam", "foreach", "genvar", "iff", "localparam", "modport", "negedge", "posedge",
  "randc", "randcase", "randomize", "randsequence", "timeprecision", "timescale", "timeunit", "typedef", "unique", "unique0",
]);

// The lookbehind skips the digits of a based literal such as 32'hffff_ffff.
const IDENTIFIER = /(?<![A-Za-z0-9_$'])([`$]?)([A-Za-z_][A-Za-z0-9_$]*)/g;

/**
 * The identifiers in a piece of lesson text that are worth finding: system
 * tasks ($cast), compiler directives (`timescale), names with an underscore
 * (get_next_item), names in capitals (HRESP, a UVM message id), names of tools
 * (Verilator) and the LANGUAGE_WORDS. In prose (`code` false) a LANGUAGE_WORD is just a word.
 */
export function identifiersIn(text, code = true) {
  const found = [];
  for (const [, mark, name] of String(text ?? "").matchAll(IDENTIFIER)) {
    if (mark === "$") found.push({ term: `$${name.toLowerCase()}`, shape: "system" });
    else if (mark === "`" && code) found.push({ term: name.toLowerCase(), shape: "directive" });
    else if (TOOLS.has(name.toLowerCase())) found.push({ term: name.toLowerCase(), shape: "tool" });
    else if (/[A-Za-z0-9]_+[A-Za-z0-9]/.test(name)) found.push({ term: name.toLowerCase(), shape: "name" });
    else if (/^[A-Z][A-Z0-9]{3,}$/.test(name)) found.push({ term: name.toLowerCase(), shape: "capitals" });
    else if (code && LANGUAGE_WORDS.has(name)) found.push({ term: name, shape: "word" });
  }
  for (const _ of String(text ?? "").matchAll(/\bEDA\s+Playground\b/gi)) found.push({ term: EDA_PLAYGROUND_TERM, shape: "tool" });
  return found;
}

/**
 * Counts the identifiers of a lesson per indexed section. Code blocks, code
 * spans and prose count; component props (quiz data, figure code) do not.
 * `indexed` maps a heading's position in the document to its position in the
 * lesson's `headings`; text above the first indexed heading is skipped.
 *
 * @returns {{ uses: Map<string, { shape: string, spanned: boolean, sections: Map<number, number> }>, words: Set<string> }}
 */
export function collectTerms(tree, indexed) {
  const uses = new Map();
  const words = new Set();
  let headingCount = -1;
  let section = -1;
  const add = (text, where) => {
    if (where === "prose") for (const [word] of text.matchAll(/\b[a-z]{4,}\b/g)) words.add(word);
    if (section < 0) return;
    for (const { term, shape } of identifiersIn(text, where !== "prose")) {
      const use = uses.get(term) ?? { shape, spanned: false, sections: new Map() };
      if (where !== "block") use.spanned = true;
      // A name in a sentence says more about the section than one more line of code.
      use.sections.set(section, (use.sections.get(section) ?? 0) + (where === "block" ? 1 : 2));
      uses.set(term, use);
    }
  };
  const walk = (node) => {
    if (node.type === "heading") {
      headingCount += 1;
      section = indexed.get(headingCount) ?? section;
    }
    if (node.type === "code") add(node.value, "block");
    else if (node.type === "inlineCode") add(node.value, "span");
    else if (node.type === "text") add(node.value, "prose");
    for (const child of node.children ?? []) walk(child);
  };
  walk(tree);
  return { uses, words };
}

/** "a" for one or two uses, "b" for up to nine, "c" for more. */
function termLevel(count) {
  if (count <= 2) return "a";
  return count <= 9 ? "b" : "c";
}

/**
 * Writes each lesson's `terms` string. Dropped, because nobody searches for
 * them: a testbench's own names (seen_q, crc_txn), told apart from library
 * names by being in fewer than three lessons or never named in the text; and
 * words in capitals that are plain English elsewhere (PASS, ORDER).
 */
function writeTerms(collected) {
  const lessonsUsing = new Map();
  const lessonsNaming = new Map();
  const lessonsWithWord = new Map();
  const count = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
  for (const { uses, words } of collected) {
    for (const [term, use] of uses) {
      count(lessonsUsing, term);
      if (use.spanned) count(lessonsNaming, term);
    }
    for (const word of words) count(lessonsWithWord, word);
  }
  const keepName = (term, shape) => {
    const named = lessonsNaming.get(term) ?? 0;
    if (shape === "system" || shape === "directive" || shape === "word" || shape === "tool") return true;
    if (shape === "capitals") return named >= 1 && (lessonsWithWord.get(term) ?? 0) < 3;
    return term.startsWith("uvm_") ? named >= 1 : named >= 2 && lessonsUsing.get(term) >= 3;
  };
  for (const { lesson, uses } of collected) {
    const entries = [];
    for (const [term, { shape, sections }] of uses) {
      if (!keepName(term, shape)) continue;
      const best = [...sections].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, TERM_SECTIONS_PER_LESSON);
      if (lessonsUsing.get(term) > COMMON_TERM_LESSONS && termLevel(best[0][1]) === "a") continue;
      entries.push(`${term}:${best.map(([position, uses]) => `${position}${termLevel(uses)}`).join(",")}`);
    }
    if (entries.length > 0) lesson.terms = entries.sort((a, b) => (a < b ? -1 : 1)).join(" ");
  }
}

/** Lesson key → the names and aliases of the knowledge hub's key terms it teaches. */
async function loadLessonTopics() {
  const { CONCEPT_TERMS } = await importTsModule("src/lib/concept-terms.ts");
  const topics = new Map();
  for (const { name, aliases = [], taughtIn } of CONCEPT_TERMS) {
    for (const key of taughtIn) topics.set(key, [...(topics.get(key) ?? []), name, ...aliases]);
  }
  return topics;
}

/** What a practice page is also searched for, beyond its title, description, outcome and lessons. */
const PRACTICE_PAGE_KEYWORDS = {
  "/practice/setup": ["install", "installation", "getting started", "verilator", "eda playground", "uvm-core", "macos", "linux", "wsl", "windows"],
};

/** The page.tsx that renders a static route, or undefined. */
function pageFile(route) {
  return ["(learning)", "(public)"]
    .map((group) => path.join(root, "src", "app", group, ...route.split("/").filter(Boolean), "page.tsx"))
    .find((candidate) => fs.existsSync(candidate));
}

/** What the reference pages are also called, or hold, beyond their label and description. */
async function referenceKeywords(href) {
  if (href === "/knowledge-hub") return ["glossary", "key terms", "definitions", "concept map"];
  if (href !== "/resources") return [];
  const { RESOURCES } = await importTsModule("src/lib/resources.ts");
  return RESOURCES.map((resource) => resource.name);
}

/** One index item; `code` only when there is one. */
function item(kind, title, description, href, words, code) {
  const entry = { kind, title: title.replace(/\s+/g, " ").trim(), description: oneLine(description), href, keywords: words };
  if (code) entry.code = code;
  return entry;
}

/** Practice pages (from src/lib/practice-links.ts), whose kinds map to search kinds. */
const PRACTICE_KIND_TO_SEARCH_KIND = { exercise: "exercise", interactive: "model", diagram: "model", chart: "model", tool: "tool" };
const PRACTICE_KIND_WORDS = {
  exercise: ["exercise"],
  interactive: ["interactive model", "visualization"],
  diagram: ["interactive model", "diagram", "visualization"],
  chart: ["interactive model", "chart", "visualization"],
  tool: ["tool"],
};

/** The `description` in a page's `export const metadata`, read from its source. */
function pageMetadataDescription(route) {
  const file = pageFile(route);
  if (!file) throw new Error(`No page.tsx for reference page ${route}`);
  const source = fs.readFileSync(file, "utf8");
  const metadata = source.slice(source.indexOf("export const metadata"));
  const match = /description:\s*(["'`])((?:\\.|(?!\1)[\s\S])*)\1/.exec(metadata);
  if (!match) throw new Error(`${path.relative(root, file)} has no metadata description`);
  return match[2].replace(/\\(.)/g, "$1");
}

/** Labs, exercises, models, tools, interview banks and reference pages. */
export async function buildSearchItems(lessonTitles = { titles: new Map(), moduleIds: new Map(), labLinks: new Map() }) {
  const practice = await importTsModule("src/lib/practice-links.ts");
  const { GENERATED_LAB_MANIFESTS } = await importTsModule("src/generated/lab-registry.ts");
  const siteLinks = await importTsModule("src/lib/site-links.ts");

  const items = [];

  for (const lab of GENERATED_LAB_MANIFESTS) {
    if (lab.status !== "available") continue;
    const override = practice.LAB_LESSON_OVERRIDES[lab.id]?.[0];
    const [, hrefRoot, , hrefModule, hrefLesson] = lab.moduleHref ? lab.moduleHref.split("/") : [];
    const fromHref = hrefRoot === "curriculum" && hrefModule ? `${hrefModule}/${hrefLesson || "index"}` : undefined;
    const code = codeOfLessonRef(override) ?? codeOfLessonRef(fromHref) ?? lab.owningModule;
    const base = keywords("lab", lab.owningModule, code);
    const teaching = override ?? fromHref ?? lab.owningModule;
    const launching = lessonTitleOf(lessonTitles, teaching);
    const linking = lessonTitles.labLinks.get(lab.id) ?? [];
    const topics = topicKeywords({ ...lab, lessonTitles: [launching, ...linking].filter(Boolean) }, base);
    items.push(item("lab", lab.title, lab.description, `/practice/lab/${lab.id}`, [...base, ...topics], code));
  }

  for (const page of practice.PRACTICE_PAGES) {
    const kind = PRACTICE_KIND_TO_SEARCH_KIND[page.kind];
    if (!kind) throw new Error(`Practice page ${page.href} has kind ${page.kind}, which search does not map`);
    const codes = page.lessons.map(codeOfLessonRef);
    const base = keywords(PRACTICE_KIND_WORDS[page.kind], codes, PRACTICE_PAGE_KEYWORDS[page.href] ?? []);
    const topics = topicKeywords({ ...page, lessonTitles: [lessonTitleOf(lessonTitles, page.lessons[0])].filter(Boolean) }, base);
    items.push(item(kind, page.title, page.description, page.href, [...base, ...topics], codes[0]));
  }

  const bankDir = path.join(root, "content", "interview-questions");
  for (const file of fs.readdirSync(bankDir).filter((name) => name.endsWith(".json")).sort()) {
    const bank = JSON.parse(fs.readFileSync(path.join(bankDir, file), "utf8"));
    const home = practice.INTERVIEW_BANK_LESSONS[bank.topic]?.[0];
    const code = codeOfLessonRef(home);
    const base = keywords("interview", "interview questions", bank.topic);
    const outcome = practice.INTERVIEW_BANK_OUTCOMES[bank.topic];
    const topics = topicKeywords({ ...bank, outcome, lessonTitles: [lessonTitleOf(lessonTitles, home)].filter(Boolean) }, base);
    items.push(item("interview", bank.title, bank.description, `/interview-prep/${file.replace(/\.json$/, "")}`, [...base, ...topics], code));
  }

  for (const link of siteLinks.REFERENCE_LINKS) {
    items.push(item("reference", link.label, pageMetadataDescription(link.href), link.href, keywords("reference", await referenceKeywords(link.href))));
  }

  return items.sort((a, b) => ITEM_KINDS.indexOf(a.kind) - ITEM_KINDS.indexOf(b.kind));
}

/** Title and description, read exactly as scripts/generate-curriculum-data.ts reads them. */
function readLessonMeta(raw, lessonSlug) {
  const { data, content } = matter(raw);
  let title = data.title;
  let description = data.description;
  if (!title || !description) {
    const metaMatch = raw.match(/export const metadata\s*=\s*{[^}]*}/);
    if (metaMatch) {
      try {
        const meta = new Function(`return (${metaMatch[0].replace(/export const metadata\s*=\s*/, "")});`)();
        title = title || meta.title;
        description = description || meta.description;
      } catch {
        // Same fallback as the curriculum generator.
      }
    }
  }
  const fallbackTitle = lessonSlug.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { title: String(title || fallbackTitle), description: String(description || ""), body: content, data };
}

/** Plain text of an mdast heading, as the rendered heading's text content reads. */
function nodeText(node) {
  if (!node) return "";
  if (node.type === "text" || node.type === "inlineCode") return node.value ?? "";
  if (node.type === "image" || node.type === "imageReference" || node.type === "break") return "";
  if (node.type === "mdxTextExpression" || node.type === "mdxFlowExpression") return "";
  if (Array.isArray(node.children)) return node.children.map(nodeText).join("");
  return "";
}

function collectHeadings(tree) {
  const headings = [];
  const walk = (node) => {
    if (node.type === "heading") {
      headings.push({ depth: node.depth, text: nodeText(node) });
      return;
    }
    for (const child of node.children ?? []) walk(child);
  };
  walk(tree);
  return headings;
}

/** Fallback for a file the MDX parser rejects: ATX headings outside fenced code. */
function scanHeadings(body) {
  const headings = [];
  let fence = null;
  for (const line of body.split("\n")) {
    const marker = line.match(/^\s*(```+|~~~+)/);
    if (marker) {
      if (!fence) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const m = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (m) {
      const text = m[2]
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[`*_~]/g, "");
      headings.push({ depth: m[1].length, text });
    }
  }
  return headings;
}

export async function buildSearchIndex() {
  const { createSlugger, headingSlug } = await loadHeadingSlug();
  const manifest = JSON.parse(fs.readFileSync(path.join(curriculumRoot, "curriculum.manifest.json"), "utf8"));
  const parser = unified().use(remarkParse).use(remarkMdx).use(remarkGfm);
  const warnings = [];
  const tiers = [];
  /** Lab id → titles of the lessons that place its <LabLink>, in manifest order. */
  const labLinks = new Map();
  const lessonTopics = await loadLessonTopics();
  const collected = [];

  for (const tier of manifest.tiers) {
    const modules = [];
    for (const mod of tier.modules) {
      const lessons = [];
      let moduleTitle = "";
      let skipModule = false;

      for (const lessonSlug of mod.lessons) {
        const file = path.join(curriculumRoot, tier.id, mod.id, `${lessonSlug}.mdx`);
        const raw = await fs.promises.readFile(file, "utf8");
        const { title, description, body, data } = readLessonMeta(raw, lessonSlug);
        // The generator leaves a redirect-only module out of navigation; so does search.
        if (lessonSlug === "index" && data.redirect && mod.lessons.every((slug) => slug === "index")) {
          skipModule = true;
          break;
        }
        if (lessonSlug === "index" || !moduleTitle) moduleTitle = title;

        let headings;
        let tree;
        try {
          tree = parser.parse(body);
          headings = collectHeadings(tree);
        } catch (error) {
          warnings.push(`${path.relative(root, file)}: MDX parse failed (${error.reason || error.message}); scanned headings by line`);
          headings = scanHeadings(body);
        }

        const slugger = createSlugger();
        const entries = [];
        const indexed = new Map();
        for (const [position, heading] of headings.entries()) {
          const anchor = slugger(heading.text);
          const text = heading.text.replace(/\s+/g, " ").trim();
          if (!INDEXED_DEPTHS.has(heading.depth) || !text) continue;
          indexed.set(position, entries.length);
          entries.push(anchor === headingSlug(text) ? [text, heading.depth] : [text, heading.depth, anchor]);
        }

        for (const [, labId] of body.matchAll(/<LabLink\s[^>]*?labId=["']([^"']+)["']/g)) {
          const titles = labLinks.get(labId) ?? [];
          if (!titles.includes(title)) titles.push(title);
          labLinks.set(labId, titles);
        }

        const lesson = { slug: lessonSlug, title, description, headings: entries };
        const topics = lessonTopics.get(`${mod.id}/${lessonSlug}`);
        if (topics) lesson.topics = [...new Set(topics)];
        if (tree) collected.push({ lesson, ...collectTerms(tree, indexed) });
        lessons.push(lesson);
      }

      if (skipModule || lessons.length === 0) continue;
      modules.push({ id: mod.id, title: moduleTitle, track: mod.track === "elective" ? "elective" : "core", lessons });
    }
    tiers.push({ id: tier.id, title: tier.title, modules });
  }

  writeTerms(collected);

  const lessonTitles = { titles: new Map(), moduleIds: new Map(), labLinks };
  for (const tier of tiers) {
    for (const mod of tier.modules) {
      lessonTitles.moduleIds.set(mod.id, mod.id);
      lessonTitles.moduleIds.set(mod.id.split("_")[0], mod.id);
      for (const lesson of mod.lessons) lessonTitles.titles.set(`${mod.id}/${lesson.slug}`, lesson.title);
    }
  }
  const items = await buildSearchItems(lessonTitles);
  return { index: { version: SEARCH_INDEX_VERSION, tiers, items }, warnings };
}

/** One lesson per line keeps diffs readable without pretty-printing every heading. */
export function serializeSearchIndex(index) {
  const tierBlocks = index.tiers.map((tier) => {
    const moduleBlocks = tier.modules.map((mod) => {
      const head = `{"id":${JSON.stringify(mod.id)},"title":${JSON.stringify(mod.title)},"track":${JSON.stringify(mod.track)},"lessons":[\n`;
      return `${head}${mod.lessons.map((lesson) => JSON.stringify(lesson)).join(",\n")}\n]}`;
    });
    return `{"id":${JSON.stringify(tier.id)},"title":${JSON.stringify(tier.title)},"modules":[\n${moduleBlocks.join(",\n")}\n]}`;
  });
  const itemLines = (index.items ?? []).map((entry) => JSON.stringify(entry));
  return `{"version":${index.version},"tiers":[\n${tierBlocks.join(",\n")}\n],"items":[\n${itemLines.join(",\n")}\n]}\n`;
}

/** The index's size in bytes, and what is wrong with it: a message, or null when it is within budget. */
export function checkIndexSize(serialized, budget = SEARCH_INDEX_BUDGET) {
  const raw = Buffer.byteLength(serialized);
  const gzip = gzipSync(serialized, { level: 9 }).length;
  const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
  const over = raw > budget.raw || gzip > budget.gzip;
  return {
    raw,
    gzip,
    summary: `${kb(raw)}, ${kb(gzip)} gzipped`,
    problem: over ? `The search index is ${kb(raw)} (${kb(gzip)} gzipped); its budget is ${kb(budget.raw)} (${kb(budget.gzip)} gzipped).` : null,
  };
}

function summarize(index) {
  let lessons = 0;
  let headings = 0;
  for (const tier of index.tiers) {
    for (const mod of tier.modules) {
      lessons += mod.lessons.length;
      for (const lesson of mod.lessons) headings += lesson.headings.length;
    }
  }
  const items = {};
  for (const entry of index.items ?? []) items[entry.kind] = (items[entry.kind] ?? 0) + 1;
  return { lessons, headings, items };
}

function describeItems(items) {
  return Object.entries(items).map(([kind, count]) => `${count} ${kind}`).join(", ");
}

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  const { index, warnings } = await buildSearchIndex();
  for (const warning of warnings) console.warn(`warn  ${warning}`);
  const serialized = serializeSearchIndex(index);
  const { lessons, headings, items } = summarize(index);
  const size = checkIndexSize(serialized);
  if (size.problem) {
    console.error(size.problem);
    process.exit(1);
  }

  if (process.argv.includes("--check")) {
    const current = fs.existsSync(outputPath) ? fs.readFileSync(outputPath, "utf8") : "";
    if (current !== serialized) {
      console.error("src/generated/search-index.json is stale. Run: node scripts/generate-search-index.mjs");
      process.exit(1);
    }
    console.log(`Search index is up to date (${lessons} lessons, ${headings} headings; ${describeItems(items)}; ${size.summary}).`);
  } else {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, serialized);
    console.log(
      `Wrote ${path.relative(root, outputPath)}: ${lessons} lessons, ${headings} headings; ${describeItems(items)}; ${size.summary}.`,
    );
  }
}
