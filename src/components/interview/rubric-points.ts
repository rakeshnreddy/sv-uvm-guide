/**
 * Splits a question's rubric, which the banks hold as prose, into the points a
 * learner can tick after comparing an answer: "Strong: a; b; c. Weak: d."
 * becomes the points a, b and c, and the note "Weak: d.". Pure string work,
 * run on the server while the bank page is built.
 *
 * Nothing in the rubric is dropped except the words that repeat the section's
 * heading ("Strong:", "A strong answer"). A rubric that holds a
 * list, a table or a code block is not split: splitRubric returns null and the
 * page shows it as it is.
 */

export interface RubricPoint {
  /** Names the point in the stored attempt: a hash of its text, so an edited point starts unticked instead of taking another point's tick. */
  key: string;
  /** Bank text (inline Markdown). */
  text: string;
}

export interface RubricGroup {
  /** The rubric's own label for these points ("Separates a strong answer"), when it says more than the heading. */
  label?: string;
  points: RubricPoint[];
}

export interface SplitRubric {
  groups: RubricGroup[];
  /** What a weak or wrong answer looks like, in the rubric's own words: to read, not to tick. */
  notes: string[];
}

/** 32-bit FNV-1a as base 36: short, stable and enough to tell a question's few points apart. */
export function pointKey(text: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

/** Cuts text at every index `cutAt` accepts (it returns the length of the separator, or 0), outside code spans, brackets and quotes. */
function cut(text: string, cutAt: (index: number) => number): string[] {
  const pieces: string[] = [];
  let start = 0;
  let depth = 0;
  let code = false;
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '`') code = !code;
    if (code) continue;
    if (character === '"') quoted = !quoted;
    else if (character === '(' || character === '[') depth += 1;
    else if ((character === ')' || character === ']') && depth > 0) depth -= 1;
    if (quoted || depth > 0) continue;
    const length = cutAt(index);
    if (length > 0) {
      pieces.push(text.slice(start, index));
      start = index + length;
      index = start - 1;
    }
  }
  pieces.push(text.slice(start));
  return pieces.map((piece) => piece.trim()).filter(Boolean);
}

/** A full stop (or a closing quote after one), a space, then something that opens a sentence. */
function sentences(text: string): string[] {
  return cut(text, (index) => (/^\s$/.test(text[index]) && /[.!?]["”)]?$/.test(text.slice(0, index)) && /^\s+["“`(A-Z]/.test(text.slice(index)) ? 1 : 0));
}

/** Semicolons, and the colon that introduces a numbered run: "in order: (1) a; (2) b". */
function clauses(sentence: string): string[] {
  return cut(sentence, (index) => {
    if (sentence[index] === ';') return 1;
    return sentence[index] === ':' && /^:\s+\(1\)\s/.test(sentence.slice(index)) ? 1 : 0;
  });
}

/** Opens a weak-answer note, which runs to the end of its paragraph. */
const WEAK = /^(?:an? )?weak(?:er)?\b/i;
/** One sentence about what does not count, among the points. */
const NOTE = /^(?:claiming|do not mark|answers that stop)\b/i;
/** Openers that say only what the section's heading says. */
const PLAIN_OPENER = /^(?:strong(?: answers?)?\s*:\s*|a strong (?:answer|plan|review|strategy)(?:\s*:\s*|\s+(?=[a-z])))/i;
/** Openers worth keeping as a label over their points. */
const LABEL_OPENER =
  /^(must (?:have|cover|explain|state|include)(?: all \w+)?|separates [^:.;]{3,40}|extra credit|staff(?:-level)?(?: signal| answers?)?|senior[^:.;]{0,30}|bonus)\s*:\s*/i;

function tidy(clause: string): string {
  const text = clause
    .replace(/^\(\d+\)\s*/, '')
    .replace(/^(?:and\s+)?(?:it\s+)?(?=\S)/i, '')
    .replace(/[.;]$/, '')
    .trim();
  // A plain word opens with a capital; a value, a signal name or code keeps its case.
  return /^(?:a(?= )|(?!randc?\b)[a-z][a-z'-]+(?=[\s,:]|$))/.test(text) ? text[0].toUpperCase() + text.slice(1) : text;
}

export function splitRubric(rubric: string): SplitRubric | null {
  if (!rubric.trim() || /```|^\s*(?:[-*+]|\d+\.)\s|^\s*\|/m.test(rubric)) return null;
  const groups: RubricGroup[] = [];
  const notes: string[] = [];
  const seen = new Set<string>();
  for (const paragraph of rubric.split(/\n\s*\n/)) {
    const all = sentences(paragraph.replace(/\s*\n\s*/g, ' ').trim());
    let group: RubricGroup = { points: [] };
    groups.push(group);
    for (let index = 0; index < all.length; index += 1) {
      if (WEAK.test(all[index])) {
        notes.push(all.slice(index).join(' '));
        break;
      }
      if (NOTE.test(all[index])) {
        notes.push(all[index]);
        continue;
      }
      let sentence = all[index].replace(PLAIN_OPENER, '');
      const label = LABEL_OPENER.exec(sentence);
      if (label) {
        sentence = sentence.slice(label[0].length);
        group = { label: label[1][0].toUpperCase() + label[1].slice(1), points: [] };
        groups.push(group);
      }
      for (const clause of clauses(sentence)) {
        const text = tidy(clause);
        const key = pointKey(text);
        if (!text || seen.has(key)) continue;
        seen.add(key);
        group.points.push({ key, text });
      }
    }
  }
  const filled = groups.filter((group) => group.points.length > 0);
  return filled.length > 0 ? { groups: filled, notes } : null;
}
