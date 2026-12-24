/**
 * Client-side site search over the index written by
 * scripts/generate-search-index.mjs: lessons and their sections, plus labs,
 * exercises, interactive models, tools, interview banks and reference pages.
 * Pure functions, no dependencies: tokenized prefix matching with field
 * weights, ranked (lessons first for equal matches), then capped per lesson
 * so one long page cannot fill the list.
 *
 * searchCurriculum answers only when every word matches. searchWithFallback,
 * which the search field uses, then tries other words, a corrected spelling
 * and finally any of the words, and says which of these it did.
 */
import { headingSlug, isExpertHeading } from "@/lib/heading-slug";

import { SEARCH_SYNONYMS } from "./search-synonyms";
import { TOOL_NAMES } from "./tool-names";

/** `[text, depth]`, or `[text, depth, anchor]` when the anchor is not `headingSlug(text)`. */
export type SearchIndexHeading = [text: string, depth: number, anchor?: string];

export interface SearchIndexLesson {
  slug: string;
  title: string;
  description: string;
  headings: SearchIndexHeading[];
  /** "get_next_item:3b,12a": identifiers, each with the headings (by position) whose sections use it and a level. */
  terms?: string;
  /** Names and aliases of the knowledge hub's key terms this lesson teaches. */
  topics?: string[];
}

export interface SearchIndexModule {
  /** Module folder, for example "I-SV-5_Synchronization_and_IPC". */
  id: string;
  title: string;
  track: "core" | "elective";
  lessons: SearchIndexLesson[];
}

export interface SearchIndexTier {
  /** Tier folder, for example "T2_Intermediate". */
  id: string;
  title: string;
  modules: SearchIndexModule[];
}

/** The kinds of the non-lesson entries, in the order the index lists them. */
export const SEARCH_ITEM_KINDS = ["lab", "exercise", "model", "tool", "interview", "reference"] as const;

export type SearchItemKind = (typeof SEARCH_ITEM_KINDS)[number];

/** A lab, exercise, interactive model, tool, interview bank or reference page. No body text. */
export interface SearchIndexItem {
  kind: SearchItemKind;
  title: string;
  /** One line. */
  description: string;
  href: string;
  keywords: string[];
  /** Module code of the lesson that teaches it, for example "I-UVM-1C". */
  code?: string;
}

export interface SearchIndexData {
  version: number;
  tiers: SearchIndexTier[];
  /** Absent in indexes written before version 3. */
  items?: SearchIndexItem[];
}

export type SearchResultKind = "lesson" | "section" | SearchItemKind;

/** The visible label for each kind of result. */
export const SEARCH_KIND_LABELS: Readonly<Record<SearchResultKind, string>> = {
  lesson: "Lesson",
  section: "Section",
  lab: "Lab",
  exercise: "Exercise",
  model: "Model",
  tool: "Tool",
  interview: "Interview",
  reference: "Reference",
};

interface SearchField {
  text: string;
  tokens: string[];
  tokenSet: Set<string>;
  weight: number;
}

export interface SearchDocument {
  /** Unique within the index: the href. */
  id: string;
  kind: SearchResultKind;
  /** Canonical lesson URL, plus `#anchor` for a section; the page's own URL for other kinds. */
  href: string;
  /** The page a result belongs to (the lesson for a section), for the per-page cap. */
  lessonHref: string;
  /** What the result is called: the lesson title, the heading text or the item title. */
  title: string;
  /** Empty for results that are not lessons or sections. */
  lessonTitle: string;
  /** Module code, for example "I-SV-5". Empty when an item has none. */
  code: string;
  moduleTitle: string;
  tierTitle: string;
  track: "core" | "elective";
  description?: string;
  /** Heading level (2 or 3) for sections. */
  depth?: number;
  anchor?: string;
  /** An `### Expert: …` heading. */
  expert: boolean;
  /** Position in the curriculum, for stable tie-breaking. */
  order: number;
  /** fields[0] is the title (lessons) or the heading text (sections). */
  fields: SearchField[];
  plainTitle: string;
  compactCode: string;
  /** A template heading every lesson shares (Quick Take, Quiz, …). */
  generic: boolean;
  /** Identifiers the text and code of this lesson or section use, with a weight for how much. */
  terms: ReadonlyMap<string, number>;
}

export interface SearchResult {
  doc: SearchDocument;
  score: number;
}

export const MIN_QUERY_LENGTH = 2;
export const DEFAULT_RESULT_LIMIT = 12;
const MAX_RESULTS_PER_LESSON = 3;

const STOP_WORDS = new Set([
  "a", "an", "and", "the", "of", "to", "in", "on", "for", "with", "vs", "is", "are", "how", "what", "why",
]);

/** Template headings every lesson shares; they stay searchable but rank below specific headings. */
const GENERIC_HEADINGS = new Set([
  "quick take",
  "build your mental model",
  "make it work",
  "push further",
  "practice & reinforce",
  "references & next topics",
  "references",
  "quiz",
  "summary",
  "interview questions",
  "knowledge check",
  "retrieval check",
  "flashcards",
]);

/** The canonical lesson URL (spine §5.9): exact folder case, `index` for module pages. */
export function lessonHref(tierId: string, moduleId: string, lessonSlug: string): string {
  return `/curriculum/${tierId}/${moduleId}/${lessonSlug}`;
}

/** The anchor the lesson page gives a heading. */
export function headingAnchor(heading: SearchIndexHeading): string {
  return heading[2] ?? headingSlug(heading[0]);
}

/** "I-SV-5_Synchronization_and_IPC" → "I-SV-5". */
export function moduleCode(moduleId: string): string {
  return moduleId.split("_")[0] ?? moduleId;
}

/** Strips the legacy " | Series name" suffix some lesson titles still carry. */
export function displayLessonTitle(title: string): string {
  return title.replace(/\s+\|\s+[^|]+$/, "").trim();
}

/** "I-SV-5: Synchronization and IPC" → "Synchronization and IPC". */
export function stripModuleCode(title: string, code: string): string {
  const prefix = `${code}:`;
  return title.startsWith(prefix) ? title.slice(prefix.length).trim() : title;
}

export function normalizeSearchText(value: string): string {
  return value.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Words, keeping SystemVerilog identifiers whole: "uvm_config_db", "$cast". */
export function tokenizeSearchText(value: string): string[] {
  return normalizeSearchText(value).split(/[^a-z0-9_$]+/).filter(Boolean);
}

/** "uvm_config_db" → ["uvm", "config", "db"]; "$cast" → ["cast"]. */
function identifierParts(token: string): string[] {
  return token.split(/[_$]+/).filter(Boolean);
}

/** Index tokens: every word, plus the parts of each identifier, so "config db" finds "uvm_config_db". */
function indexTokens(value: string): string[] {
  const tokens: string[] = [];
  for (const token of tokenizeSearchText(value)) {
    tokens.push(token);
    const parts = identifierParts(token);
    if (parts.length > 1 || (parts.length === 1 && parts[0] !== token)) tokens.push(...parts);
  }
  return tokens;
}

/** Weights of an identifier used in a section, by the index's level. All below the weight of a title, heading or description match. */
const TERM_WEIGHTS: Readonly<Record<string, number>> = { a: 1.5, b: 2.5, c: 3.5 };
const NO_TERMS: ReadonlyMap<string, number> = new Map();

/** Splits a lesson's `terms` string into one map for the lesson (its strongest use) and one per heading position. */
function parseTerms(terms: string | undefined): { lesson: ReadonlyMap<string, number>; sections: Map<number, Map<string, number>> } {
  const sections = new Map<number, Map<string, number>>();
  if (!terms) return { lesson: NO_TERMS, sections };
  const lesson = new Map<string, number>();
  for (const entry of terms.split(" ")) {
    const [term, places = ""] = entry.split(":");
    for (const place of places.split(",")) {
      const weight = TERM_WEIGHTS[place.slice(-1)];
      const position = Number.parseInt(place, 10);
      if (!term || !weight || Number.isNaN(position)) continue;
      lesson.set(term, Math.max(lesson.get(term) ?? 0, weight));
      const section = sections.get(position) ?? new Map<string, number>();
      section.set(term, weight);
      sections.set(position, section);
    }
  }
  return { lesson, sections };
}

function compact(value: string): string {
  return normalizeSearchText(value).replace(/[^a-z0-9]/g, "");
}

function field(value: string, weight: number): SearchField {
  const tokens = indexTokens(value);
  return { text: normalizeSearchText(value), tokens, tokenSet: new Set(tokens), weight };
}

function codeField(code: string, weight: number): SearchField {
  const base = field(code.replace(/-/g, " "), weight);
  const compactCode = compact(code);
  if (compactCode && !base.tokenSet.has(compactCode)) {
    base.tokens.push(compactCode);
    base.tokenSet.add(compactCode);
  }
  return base;
}

/** Title without a module code or a "3." section number, for "starts with" boosts. */
function plain(title: string): string {
  return normalizeSearchText(title)
    .replace(/^[a-z]+(?:-[a-z0-9]+)*-?[0-9][a-z0-9-]*:\s*/, "")
    .replace(/^\d+(?:\.\d+)*\.?\s+/, "")
    .trim();
}

/** Score bonus by kind: lessons win equal matches, then labs and other items, then sections. */
const KIND_BONUS: Readonly<Record<SearchResultKind, number>> = {
  lesson: 1.5,
  lab: 1,
  exercise: 1,
  model: 1,
  tool: 1,
  interview: 1,
  reference: 1,
  section: 0,
};

/** Tie-break rank by kind, lowest first. */
function kindRank(kind: SearchResultKind): number {
  if (kind === "lesson") return 0;
  if (kind === "section") return 2;
  return 1;
}

/**
 * Flattens the index into one document per lesson and one per H2/H3 heading,
 * in curriculum order, followed by one per item.
 */
export function prepareSearchDocuments(index: SearchIndexData): SearchDocument[] {
  const docs: SearchDocument[] = [];
  let order = 0;

  for (const tier of index.tiers) {
    for (const mod of tier.modules) {
      const code = moduleCode(mod.id);
      const compactCode = compact(code);
      const moduleTitle = displayLessonTitle(mod.title);

      for (const lesson of mod.lessons) {
        const href = lessonHref(tier.id, mod.id, lesson.slug);
        const lessonTitle = displayLessonTitle(lesson.title);
        const terms = parseTerms(lesson.terms);

        docs.push({
          id: href,
          kind: "lesson",
          href,
          lessonHref: href,
          title: lessonTitle,
          lessonTitle,
          code,
          moduleTitle,
          tierTitle: tier.title,
          track: mod.track,
          description: lesson.description,
          expert: false,
          order: order++,
          fields: [field(lessonTitle, 12), field(lesson.description, 5), field(moduleTitle, 4), codeField(code, 3), ...(lesson.topics ? [field(lesson.topics.join(" "), 4)] : [])],
          plainTitle: plain(lessonTitle),
          compactCode,
          generic: false,
          terms: terms.lesson,
        });

        for (const [position, heading] of lesson.headings.entries()) {
          const [text, depth] = heading;
          const anchor = headingAnchor(heading);
          docs.push({
            id: `${href}#${anchor}`,
            kind: "section",
            href: `${href}#${anchor}`,
            lessonHref: href,
            title: text,
            lessonTitle,
            code,
            moduleTitle,
            tierTitle: tier.title,
            track: mod.track,
            depth,
            anchor,
            expert: isExpertHeading(text),
            order: order++,
            fields: [field(text, 8), field(lessonTitle, 3), field(moduleTitle, 2), codeField(code, 3)],
            plainTitle: plain(text),
            compactCode,
            generic: GENERIC_HEADINGS.has(normalizeSearchText(text).trim()),
            terms: terms.sections.get(position) ?? NO_TERMS,
          });
        }
      }
    }
  }

  for (const entry of index.items ?? []) {
    const code = entry.code ?? "";
    const title = entry.title;
    docs.push({
      id: entry.href,
      kind: entry.kind,
      href: entry.href,
      lessonHref: entry.href,
      title,
      lessonTitle: "",
      code,
      moduleTitle: "",
      tierTitle: "",
      track: "core",
      description: entry.description,
      expert: false,
      order: order++,
      fields: [
        field(title, 12),
        field(entry.description, 5),
        field(entry.keywords.join(" "), 4),
        ...(code ? [codeField(code, 3)] : []),
      ],
      plainTitle: plain(title),
      compactCode: "",
      generic: false,
      terms: NO_TERMS,
    });
  }

  return docs;
}

/** Shortest stem a suffix rule may leave, so short words do not match half the index. */
const MIN_STEM_LENGTH = 4;

/**
 * The token and the forms tried after it, best first:
 * - plurals: "mailboxes" → mailboxe, mailbox; "entries" → entrie, entri, entry
 * - a final "e": "phase" → phas (a prefix of "phasing")
 * - "-ing": "phasing" → phase, phas
 * The "e" and "-ing" rules keep at least MIN_STEM_LENGTH characters.
 */
export function stems(token: string): string[] {
  const forms = [token];
  const add = (form: string) => {
    if (form.length >= MIN_STEM_LENGTH && !forms.includes(form)) forms.push(form);
  };
  // Plurals keep their older, shorter limit: "bits" → bit.
  if (token.length >= 4 && token.endsWith("s")) forms.push(token.slice(0, -1));
  if (token.length >= 5 && token.endsWith("es")) forms.push(token.slice(0, -2));
  if (token.length >= 5 && token.endsWith("ies")) forms.push(`${token.slice(0, -3)}y`);
  if (token.endsWith("ing")) {
    const base = token.slice(0, -3);
    if (base.length >= MIN_STEM_LENGTH) add(`${base}e`);
    add(base);
  }
  if (token.endsWith("e")) add(token.slice(0, -1));
  return forms;
}

function wordMatch(token: string, target: SearchField): number {
  if (target.tokenSet.has(token)) return 1;
  if (token.length >= 2 && target.tokens.some((candidate) => candidate.startsWith(token))) return 0.75;
  for (const stem of stems(token).slice(1)) {
    if (target.tokenSet.has(stem)) return 0.9;
    if (stem.length >= 3 && target.tokens.some((candidate) => candidate.startsWith(stem))) return 0.7;
  }
  // Inside-word matches only for longer words, so "ral" does not match "procedural".
  if (token.length >= 4 && target.text.includes(token)) return 0.4;
  return 0;
}

/** How well one query word matches one field, 0 to 1. Identifiers fall back to their parts. */
function matchQuality(token: string, target: SearchField): number {
  const whole = wordMatch(token, target);
  if (whole > 0) return whole;
  const parts = identifierParts(token);
  if (parts.length < 2) return 0;
  let worst = 1;
  for (const part of parts) {
    const quality = wordMatch(part, target);
    if (quality === 0) return 0;
    worst = Math.min(worst, quality);
  }
  return worst * 0.9;
}

/** Shortest beginning of an identifier that finds it, so "uvm" does not match every section. */
const MIN_TERM_PREFIX = 4;

/** The weight of a query word among a document's identifiers: whole, or as the beginning of one while typing. */
function termScore(token: string, terms: ReadonlyMap<string, number>): number {
  if (terms.size === 0) return 0;
  // The index keeps the "$" of a system task, which a query may leave out.
  const whole = terms.get(token) ?? terms.get(`$${token}`);
  if (whole) return whole;
  if (token.length < MIN_TERM_PREFIX) return 0;
  let best = 0;
  for (const [term, weight] of terms) if (weight > best && term.startsWith(token)) best = weight;
  return best * 0.75;
}

/** How well one word matches a document: its best field or identifier, and whether the document itself (not its lesson or module) has it. */
function tokenScore(token: string, doc: SearchDocument): { score: number; own: boolean } {
  let score = 0;
  for (const target of doc.fields) score = Math.max(score, matchQuality(token, target) * target.weight);
  const term = termScore(token, doc.terms);
  return { score: Math.max(score, term), own: term > 0 || matchQuality(token, doc.fields[0]) > 0 };
}

/** The words of a query that carry meaning, or all of them when none does. */
function queryTokens(query: string): string[] {
  const all = tokenizeSearchText(query);
  const meaningful = all.filter((token) => !STOP_WORDS.has(token));
  return meaningful.length > 0 ? meaningful : all;
}

/** Best first, at most MAX_RESULTS_PER_LESSON per page and `limit` in all. */
function rank(scored: SearchResult[], limit: number): SearchResult[] {
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      kindRank(a.doc.kind) - kindRank(b.doc.kind) ||
      a.doc.order - b.doc.order,
  );

  const perLesson = new Map<string, number>();
  const results: SearchResult[] = [];
  for (const result of scored) {
    const seen = perLesson.get(result.doc.lessonHref) ?? 0;
    if (seen >= MAX_RESULTS_PER_LESSON) continue;
    perLesson.set(result.doc.lessonHref, seen + 1);
    results.push(result);
    if (results.length >= limit) break;
  }
  return results;
}

/**
 * Ranks documents for a query. Every meaningful query word must match some
 * field (title or heading, description, module title or code, key terms) or
 * identifier; stop words are ignored unless the query has nothing else. A
 * section must match at least one word in its own heading or identifiers, so a
 * matching lesson does not drag in all of its headings.
 */
export function searchCurriculum(
  docs: readonly SearchDocument[],
  rawQuery: string,
  limit = DEFAULT_RESULT_LIMIT,
): SearchResult[] {
  const query = normalizeSearchText(rawQuery).replace(/\s+/g, " ").trim();
  if (query.length < MIN_QUERY_LENGTH) return [];

  const tokens = queryTokens(query);
  if (tokens.length === 0) return [];

  const compactQuery = compact(query);
  const phrase = tokens.join(" ");
  const scored: SearchResult[] = [];

  for (const doc of docs) {
    let score = 0;
    let matchedEveryToken = true;
    let matchedOwnText = false;
    for (const token of tokens) {
      const match = tokenScore(token, doc);
      if (match.score === 0) {
        matchedEveryToken = false;
        break;
      }
      if (match.own) matchedOwnText = true;
      score += match.score;
    }
    if (!matchedEveryToken) continue;
    if (doc.kind === "section" && !matchedOwnText) continue;

    if (compactQuery.length >= 2 && compactQuery === doc.compactCode) score += 30;
    if (tokens.length > 1 && doc.fields[0].text.includes(phrase)) score += 6;
    if (doc.plainTitle.startsWith(phrase)) score += 3;
    if (doc.plainTitle === phrase) score += 4;
    score += KIND_BONUS[doc.kind];
    if (doc.kind === "section" && doc.depth === 2) score += 0.5;
    if (doc.generic) score -= 2;

    scored.push({ doc, score });
  }

  return rank(scored, limit);
}

/** Function words and question words that say nothing about the topic, skipped when any word may match. */
const LOOSE_STOP_WORDS = new Set([
  "as", "at", "be", "between", "by", "can", "did", "difference", "do", "does", "doesn", "don", "from", "get", "gets", "has", "have", "i", "if", "isn",
  "it", "its", "my", "no", "not", "or", "s", "should", "t", "that", "this", "use", "using", "when", "where", "which", "who", "why",
  "you",
]);

/** Words for a symptom or an action: many headings have them, and the word beside them names the topic. */
const SYMPTOM_WORDS = new Set([
  "bug", "error", "errors", "fail", "failed", "failing", "fails", "failure", "issue", "missing", "problem", "run", "runs", "time", "wrong", "zero",
]);

/** How much more a typed identifier, and less a symptom word, counts than another word that is as rare. */
const IDENTIFIER_FACTOR = 2;
const SYMPTOM_FACTOR = 0.4;

function wordFactor(word: string): number {
  if (/[_$]/.test(word)) return IDENTIFIER_FACTOR;
  return SYMPTOM_WORDS.has(word) ? SYMPTOM_FACTOR : 1;
}

/**
 * Ranks documents that match any of the words. A word counts by how rare it is
 * in the index, so "4kb" outweighs "boundary" and "scoreboard" outweighs
 * "transaction", and a document's share of the query's words scales its score.
 */
function searchAnyWord(docs: readonly SearchDocument[], tokens: readonly string[], limit: number): SearchResult[] {
  const topic = tokens.filter((token) => token.length > 1 && !LOOSE_STOP_WORDS.has(token));
  const words = [...new Set(topic.length > 0 ? topic : tokens)];
  const matches = words.map((word) => {
    const found = new Map<SearchDocument, number>();
    let own = 0;
    for (const doc of docs) {
      const match = tokenScore(word, doc);
      if (match.score === 0) continue;
      if (match.own) own += 1;
      if (match.own || doc.kind !== "section") found.set(doc, match.score);
    }
    return { found, rarity: own > 0 ? Math.log(1 + docs.length / own) * wordFactor(word) : 0 };
  });
  const total = matches.reduce((sum, { rarity }) => sum + rarity, 0);
  if (total === 0) return [];

  const scored: SearchResult[] = [];
  for (const doc of docs) {
    let score = 0;
    let covered = 0;
    for (const { found, rarity } of matches) {
      const value = found.get(doc);
      if (value === undefined) continue;
      score += value * rarity;
      covered += rarity;
    }
    if (score === 0) continue;
    scored.push({ doc, score: score * (covered / total) + KIND_BONUS[doc.kind] - (doc.generic ? 2 : 0) });
  }
  return rank(scored, limit);
}

/** Single-character insertions, deletions, replacements and swaps of neighbours between two words; `max + 1` when there are more than `max`. */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let beforeLast: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1];
      let cost = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cost = Math.min(cost, beforeLast[j - 2] + 1);
      row.push(cost);
    }
    if (Math.min(...row) > max) return max + 1;
    beforeLast = last;
    last = row;
  }
  return last[b.length];
}

/** Every word of the index with the number of documents that have it, built on the first misspelled query. */
const vocabularies = new WeakMap<readonly SearchDocument[], ReadonlyMap<string, number>>();

function vocabularyOf(docs: readonly SearchDocument[]): ReadonlyMap<string, number> {
  const known = vocabularies.get(docs);
  if (known) return known;
  const words = new Map<string, number>();
  for (const doc of docs) {
    const own = new Set(doc.terms.keys());
    for (const target of doc.fields) for (const token of target.tokenSet) own.add(token);
    for (const word of own) words.set(word, (words.get(word) ?? 0) + 1);
  }
  vocabularies.set(docs, words);
  return words;
}

/** Shorter words have too many neighbours to guess from. */
const MIN_CORRECTED_LENGTH = 5;

/** Spelled right even when no page has them. */
const KNOWN_NAMES: ReadonlySet<string> = new Set(TOOL_NAMES);

/**
 * The indexed word a misspelled one most likely stands for: one edit away, or
 * two for eight letters and more, with the same first character. The closest
 * wins, then the most used. The name of a tool is never corrected, and neither
 * is a word whose only match is itself without two of its letters: that is more
 * often another word ("modelsim" and "models") than a slip.
 */
function correctWord(docs: readonly SearchDocument[], word: string): string | undefined {
  if (word.length < MIN_CORRECTED_LENGTH || KNOWN_NAMES.has(word)) return undefined;
  const max = word.length >= 8 ? 2 : 1;
  let best: { word: string; distance: number; uses: number } | undefined;
  for (const [candidate, uses] of vocabularyOf(docs)) {
    if (candidate[0] !== word[0] || word.length - candidate.length >= 2) continue;
    const distance = editDistance(word, candidate, max);
    if (distance > max) continue;
    if (!best || distance < best.distance || (distance === best.distance && uses > best.uses)) best = { word: candidate, distance, uses };
  }
  return best?.word;
}

/** The query with each SEARCH_SYNONYMS phrase replaced, longest phrase first; undefined when it holds none. */
function withSynonyms(tokens: readonly string[]): string[] | undefined {
  const words: string[] = [];
  let replaced = false;
  for (let i = 0; i < tokens.length; ) {
    let taken = 0;
    for (let length = Math.min(3, tokens.length - i); length > 0 && taken === 0; length -= 1) {
      const phrase = tokens.slice(i, i + length).join(" ");
      if (!Object.prototype.hasOwnProperty.call(SEARCH_SYNONYMS, phrase)) continue;
      words.push(...SEARCH_SYNONYMS[phrase].split(" "));
      taken = length;
    }
    if (taken > 0) replaced = true;
    else words.push(tokens[i]);
    i += taken || 1;
  }
  return replaced ? words : undefined;
}

/**
 * What the results stand for:
 * - "all": every word of the query matches;
 * - "instead": nothing matches every word, so these are the results for
 *   `shownFor`, the query with another name or a corrected spelling;
 * - "some": the closest matches, which have only some of the words.
 */
export interface SearchOutcome {
  results: SearchResult[];
  match: "all" | "instead" | "some";
  /** The words searched for instead of the query's own. */
  shownFor?: string;
}

/** `more` added after `results`, without repeats, up to `limit`. */
function append(results: readonly SearchResult[], more: readonly SearchResult[], limit: number): SearchResult[] {
  const shown = new Set(results.map((result) => result.doc.id));
  return [...results, ...more.filter((result) => !shown.has(result.doc.id))].slice(0, limit);
}

/**
 * searchCurriculum, with the sections that use an identifier typed as separate
 * words ("get next item") added after its results. Only when that finds
 * nothing: the names the lessons use for the same thing, then a corrected
 * spelling, and at last any of the words.
 */
export function searchWithFallback(
  docs: readonly SearchDocument[],
  rawQuery: string,
  limit = DEFAULT_RESULT_LIMIT,
): SearchOutcome {
  let exact = searchCurriculum(docs, rawQuery, limit);
  if (rawQuery.trim().length < MIN_QUERY_LENGTH) return { results: exact, match: "all" };

  const words = tokenizeSearchText(rawQuery);
  const identifier = words.join("_");
  if (words.length > 1 && exact.length < limit && docs.some((doc) => doc.terms.has(identifier))) {
    exact = append(exact, searchCurriculum(docs, identifier, limit), limit);
  }
  if (exact.length > 0) return { results: exact, match: "all" };

  const tokens = queryTokens(rawQuery);
  if (tokens.length === 0) return { results: [], match: "all" };

  const instead = (replacement: readonly string[]): SearchOutcome | undefined => {
    // Two words can become the same one: "unmatched transaction in scoreboard".
    const shownFor = [...new Set(replacement)].join(" ");
    const results = searchCurriculum(docs, shownFor, limit);
    return results.length > 0 ? { results, match: "instead", shownFor } : undefined;
  };

  const renamed = withSynonyms(tokens);
  const renamedOutcome = renamed && instead(renamed);
  if (renamedOutcome) return renamedOutcome;

  let corrected = false;
  const spelled = (renamed ?? tokens).map((word) => {
    if (LOOSE_STOP_WORDS.has(word) || docs.some((doc) => tokenScore(word, doc).score > 0)) return word;
    const correction = correctWord(docs, word);
    if (!correction) return word;
    corrected = true;
    return correction;
  });
  const spelledOutcome = corrected ? instead(spelled) : undefined;
  if (spelledOutcome) return spelledOutcome;

  return { results: searchAnyWord(docs, spelled, limit), match: "some" };
}

/**
 * The title a result shows. A lesson title loses its leading module code
 * ("I-SV-3A: Functional Coverage Fundamentals" → "Functional Coverage
 * Fundamentals") because the signal tag beside it already shows the code;
 * the code stays searchable through the document's fields.
 */
export function resultTitle(doc: Pick<SearchDocument, "title" | "code">): string {
  return doc.code ? stripModuleCode(doc.title, doc.code) : doc.title;
}

/** True for lessons and their sections; false for labs, exercises and the other items. */
export function isCurriculumResult(doc: Pick<SearchDocument, "kind">): boolean {
  return doc.kind === "lesson" || doc.kind === "section";
}

/**
 * The second line of a result, split so the module code can render as a
 * signal tag: `code` (may be empty) and the text that follows it.
 * - lesson: "I-SV-5" + "Synchronization and IPC · Tier 2: Intermediate"
 * - section: "I-SV-5" + the lesson title
 * - item: its teaching module's code + its one-line description
 * Elective modules end with " · Elective".
 */
export function resultContext(doc: SearchDocument): { code: string; text: string } {
  if (!isCurriculumResult(doc)) return { code: doc.code, text: doc.description ?? "" };
  const elective = doc.track === "elective" ? " · Elective" : "";
  if (doc.kind === "section") return { code: doc.code, text: `${stripModuleCode(doc.lessonTitle, doc.code)}${elective}` };
  const moduleName = stripModuleCode(doc.moduleTitle, doc.code);
  const lessonName = stripModuleCode(doc.title, doc.code);
  const where = lessonName === moduleName ? doc.tierTitle : `${moduleName} · ${doc.tierTitle}`;
  return { code: doc.code, text: `${where}${elective}` };
}

/** A short line that says where a result lives, as plain text. */
export function describeResult(doc: SearchDocument): string {
  if (!isCurriculumResult(doc)) {
    const { code, text } = resultContext(doc);
    return code ? `${code} · ${text}` : text;
  }
  const elective = doc.track === "elective" ? " · Elective" : "";
  if (doc.kind === "section") {
    return `${stripModuleCode(doc.lessonTitle, doc.code)} · ${doc.code}${elective}`;
  }
  const moduleName = stripModuleCode(doc.moduleTitle, doc.code);
  const lessonName = stripModuleCode(doc.title, doc.code);
  const where = lessonName === moduleName ? doc.code : `${doc.code}: ${moduleName}`;
  return `${where} · ${doc.tierTitle}${elective}`;
}

/** The visible kind label for a result; text, so it never relies on colour. */
export function resultKindLabel(doc: Pick<SearchDocument, "kind">): string {
  return SEARCH_KIND_LABELS[doc.kind];
}
