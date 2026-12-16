#!/usr/bin/env node
/**
 * Per-file lesson checker for authors working in parallel.
 *
 *   node scripts/check-mdx.mjs [--render] <file-or-dir> [...]
 *
 * --render also compiles, evaluates and renders the named lessons through the
 * lesson page's pipeline (tests/curriculum/mdx-render-smoke.test.tsx), which
 * catches pages that parse but fail at request time (HTTP 500): undefined
 * {expressions}, components missing from the page's map, frontmatter the
 * loader rejects.
 *
 * Unlike validate-content-manifests.mjs (which parses every lesson at once),
 * this checks only the files you name, so one author's half-finished page
 * cannot fail another author's check.
 *
 * Errors (exit 1):
 * - MDX syntax, including JS expressions in props
 * - unregistered JSX components
 * - missing frontmatter title or description
 * - LabLink ids with no lab manifest
 * - flashcard deck ids that do not resolve
 * - internal /curriculum links that do not resolve
 * - explicit H1 headings
 * - kit figure roles other than design and testbench, a role that disagrees
 *   with a tagged kind other than a side-overridable one (fifo, reg), and a
 *   role on an edge, port or message (the kit ignores it there)
 *
 * Warnings:
 * - an ArchitectureDiagram focus on a node that already has a state
 * - H2 order differing from the template (Quick Take → Build Your Mental Model →
 *   Make It Work → Push Further → Practice & Reinforce → References & Next Topics)
 * - "Diagram data error" risks: kit components without a title or caption
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import matter from "gray-matter";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const curriculumRoot = path.join(root, "content", "curriculum");

const TEMPLATE = ["Quick Take", "Build Your Mental Model", "Make It Work", "Push Further", "Practice & Reinforce", "References & Next Topics"];
const KIT = new Set(["ArchitectureDiagram", "TimingDiagram", "SequenceDiagram"]);
// Interface and register stay with their tagged kinds (IF, REG): without the tag their shape matches a neutral box.
const KIT_ROLES = ["design", "testbench"];
// Kinds whose side a role may set (an RTL FIFO with role "design"). The one list is
// SIDE_OVERRIDABLE_KINDS in src/components/visual-system/figure-colours.ts; read it from there.
const SIDE_OVERRIDABLE_KINDS = sideOverridableKinds();
// The role a tagged kind already has (figure-colours.ts figureRoleOf); any other
// kind is testbench. Same shape as KIND_ROLE in figure-guard.py; a unit test
// checks both against figureRoleOf for every kind.
const KIND_ROLE = { generic: null, dut: "design", interface: "interface", reg: "register" };
const kindRole = (kind) => (kind in KIND_ROLE ? KIND_ROLE[kind] : "testbench");

function skipString(text, i) {
  const quote = text[i];
  for (let k = i + 1; k < text.length; k++) {
    if (text[k] === "\\") k++;
    else if (text[k] === quote) return k + 1;
  }
  return text.length;
}

/**
 * The top-level keys of an object literal's text ("{…}"), each with its value
 * when that is a plain string (else null). Words inside strings and nested
 * brackets are never read as keys, so a label that says "kind: 'fifo'" is not
 * the object's kind.
 */
function topLevelKeys(obj) {
  const keys = new Map();
  let depth = 0;
  let atKey = true;
  for (let i = 1; i < obj.length - 1; ) {
    const c = obj[i];
    if (depth === 0 && atKey && /["'A-Za-z_$]/.test(c)) {
      const m = /^["']?([A-Za-z_$][\w$]*)["']?\s*:\s*(?:"([^"]*)"|'([^']*)')?/.exec(obj.slice(i));
      if (m && !keys.has(m[1])) keys.set(m[1], m[2] ?? m[3] ?? null);
      atKey = false;
    }
    if (c === '"' || c === "'" || c === "`") {
      i = skipString(obj, i);
      continue;
    }
    if ("{[(".includes(c)) depth++;
    else if ("}])".includes(c)) depth--;
    else if (c === "," && depth === 0) atKey = true;
    else if (!/\s/.test(c)) atKey = false;
    i++;
  }
  return keys;
}

/**
 * Every object literal's text ("{…}") in an expression, at any depth, in
 * source order. Braces inside strings are skipped, so a label such as
 * "drives {req}" neither hides its node nor splits it (the guard's
 * _scan_braced does the same).
 */
function objectsIn(code) {
  const out = [];
  const open = [];
  for (let i = 0; i < code.length; ) {
    const c = code[i];
    if (c === '"' || c === "'" || c === "`") {
      i = skipString(code, i);
      continue;
    }
    if (c === "{") open.push(i);
    else if (c === "}" && open.length) {
      const start = open.pop();
      out.push({ start, text: code.slice(start, i + 1) });
    }
    i++;
  }
  return out.sort((a, b) => a.start - b.start).map((o) => o.text);
}

function sideOverridableKinds() {
  const source = fs.readFileSync(path.join(root, "src/components/visual-system/figure-colours.ts"), "utf8");
  const list = /export const SIDE_OVERRIDABLE_KINDS = \[([^\]]*)\]/.exec(source);
  if (!list) throw new Error("check-mdx: SIDE_OVERRIDABLE_KINDS not found in figure-colours.ts");
  return [...list[1].matchAll(/"([a-z]+)"/g)].map((m) => m[1]);
}

function registeredComponents() {
  const registry = fs.readFileSync(path.join(root, "src/generated/mdx-component-registry.tsx"), "utf8");
  const lazy = fs.readFileSync(path.join(root, "src/components/mdx/lazy-mdx-interactives.ts"), "utf8");
  const block = registry.match(/export const mdxComponents = \{([\s\S]*?)\n};/);
  const names = new Set();
  if (block) {
    for (const line of block[1].split("\n")) {
      const m = line.match(/^\s*([A-Z][A-Za-z0-9]*)\s*(?::|,)/);
      if (m) names.add(m[1]);
    }
  }
  for (const m of lazy.matchAll(/^\s*"([A-Z][A-Za-z0-9]*)",$/gm)) names.add(m[1]);
  return names;
}

function deckIds() {
  const src = fs.readFileSync(path.join(root, "src/lib/flashcard-decks.ts"), "utf8");
  const ids = new Set();
  const decks = src.match(/export const flashcardDecks[^=]*=\s*\{([\s\S]*?)\n\};/);
  if (decks) {
    for (const line of decks[1].split("\n")) {
      const quoted = line.match(/^\s*'([^']+)'\s*:/) || line.match(/^\s*"([^"]+)"\s*:/);
      const bare = line.match(/^\s*([A-Za-z0-9_]+)\s*(?:,|:)/);
      if (quoted) ids.add(quoted[1]);
      else if (bare) ids.add(bare[1]);
    }
  }
  const aliases = src.match(/const deckAliases[^=]*=\s*\{([\s\S]*?)\n\};/);
  if (aliases) for (const m of aliases[1].matchAll(/'([^']+)'\s*:/g)) ids.add(m[1]);
  return ids;
}

const labStatus = new Map();

function labIds() {
  const ids = new Set();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name === "lab.json") {
        try {
          const manifestJson = JSON.parse(fs.readFileSync(p, "utf8"));
          if (manifestJson.id) {
            ids.add(manifestJson.id);
            labStatus.set(manifestJson.id, manifestJson.status);
          }
        } catch {
          /* reported by the manifest validator */
        }
      }
    }
  };
  walk(path.join(curriculumRoot, "labs"));
  return ids;
}

/** Same normalization as toPrettyCurriculumSlug in src/lib/curriculum-data.tsx. */
function pretty(segment) {
  let s = segment;
  try {
    s = decodeURIComponent(segment);
  } catch {
    /* keep raw */
  }
  return s.trim().replace(/_/g, "-").replace(/[^a-zA-Z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase();
}

/** Resolves tier/module/topic segments by exact name or pretty slug, like normalizeSlug does at runtime. */
function routeExists(route) {
  const clean = route.split("#")[0].split("?")[0].replace(/^\/curriculum\/?/, "").replace(/\/$/, "");
  if (!clean) return true;
  const parts = clean.split("/");
  let dir = curriculumRoot;
  for (let i = 0; i < parts.length; i += 1) {
    const seg = parts[i];
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return false;
    const entries = fs.readdirSync(dir);
    const isLast = i === parts.length - 1;
    if (isLast && i === 2) {
      // Topic: a .mdx file in the module folder.
      return entries.some((e) => e.endsWith(".mdx") && (e.slice(0, -4) === seg || pretty(e.slice(0, -4)) === pretty(seg)));
    }
    const match = entries.find((e) => e === seg || pretty(e) === pretty(seg));
    if (!match) return false;
    dir = path.join(dir, match);
  }
  return true;
}

/** Canonical lesson URL: /curriculum/<exact tier folder>/<exact module folder>/<existing lesson>[#anchor]. */
function isCanonical(route) {
  const clean = route.split("#")[0].split("?")[0].replace(/^\/curriculum\/?/, "");
  const parts = clean.split("/").filter(Boolean);
  if (parts.length !== 3) return false;
  return fs.existsSync(path.join(curriculumRoot, parts[0], parts[1], `${parts[2]}.mdx`));
}

/** Every .mdx file under `dir`, in sorted order (lessons sit two folders below content/curriculum). */
function mdxFilesUnder(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...mdxFilesUnder(full));
    else if (entry.isFile() && entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

function collectFiles(args) {
  const out = [];
  for (const a of args) {
    const p = path.resolve(root, a);
    if (!fs.existsSync(p)) {
      console.error(`No such file or directory: ${a}`);
      process.exitCode = 1;
      continue;
    }
    if (fs.statSync(p).isDirectory()) out.push(...mdxFilesUnder(p));
    else out.push(p);
  }
  return out;
}

const cliArgs = process.argv.slice(2);
const render = cliArgs.includes("--render");
const files = collectFiles(cliArgs.filter((arg) => arg !== "--render"));
if (!files.length) {
  console.error("Usage: node scripts/check-mdx.mjs <file-or-dir> [...]");
  process.exit(2);
}

const parser = unified().use(remarkParse).use(remarkMdx);
const components = registeredComponents();
const decks = deckIds();
const labs = labIds();
let errorCount = 0;
let warnCount = 0;

for (const file of files) {
  const rel = path.relative(root, file);
  const errors = [];
  const warnings = [];
  const raw = fs.readFileSync(file, "utf8");
  let fm;
  try {
    fm = matter(raw);
  } catch (e) {
    errors.push(`frontmatter: ${e.message}`);
  }
  if (fm) {
    // Legacy sub-lessons declare `export const metadata = { title, description }`;
    // the generator accepts it, but the target standard is frontmatter.
    const meta = fm.content.match(/export const metadata\s*=\s*\{([\s\S]*?)\};/);
    const metaTitle = meta && /title:\s*["'`]/.test(meta[1]);
    const metaDescription = meta && /description:\s*["'`]/.test(meta[1]);
    if (!fm.data.title && !metaTitle) errors.push("frontmatter: missing title");
    if (!fm.data.description && !metaDescription) errors.push("frontmatter: missing description");
    if (meta && (!fm.data.title || !fm.data.description)) warnings.push("legacy `export const metadata` block: move title and description into frontmatter");
    if (/<InfoPage[\s>]/.test(fm.content)) warnings.push("legacy <InfoPage> wrapper: lesson pages get their title and layout from the lesson route");
    const deck = fm.data.flashcards ?? fm.data.flashcardId;
    if (deck && !decks.has(String(deck))) {
      // A new deck file the lead has not registered yet is fine while authoring.
      if (fs.existsSync(path.join(root, "content", "flashcards", `${deck}.json`))) {
        warnings.push(`frontmatter: flashcards "${deck}" exists but is not registered yet (the lead registers it in src/lib/flashcard-decks.ts)`);
      } else {
        errors.push(`frontmatter: flashcards "${deck}" is not a registered deck id or alias, and content/flashcards/${deck}.json does not exist`);
      }
    }
    let tree;
    try {
      tree = parser.parse(fm.content);
    } catch (e) {
      const where = e.line ? ` (body line ${e.line}${e.column ? `:${e.column}` : ""})` : "";
      errors.push(`MDX syntax${where}: ${e.reason || e.message}`);
    }
    if (tree) {
      const h2 = [];
      const visit = (node) => {
        if (node.type === "heading" && node.depth === 1) errors.push(`explicit H1 at body line ${node.position?.start.line} (the layout provides the H1)`);
        if (node.type === "heading" && node.depth === 2) h2.push((node.children || []).map((c) => c.value || "").join("").trim());
        if ((node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") && node.name && /^[A-Z]/.test(node.name)) {
          const line = node.position?.start.line;
          if (!components.has(node.name)) errors.push(`unregistered component <${node.name}> at body line ${line}`);
          const attr = (n) => node.attributes?.find((a) => a.type === "mdxJsxAttribute" && a.name === n);
          if (node.name === "LabLink") {
            const id = attr("labId");
            const value = typeof id?.value === "string" ? id.value : null;
            if (!value) errors.push(`<LabLink> without a literal labId at body line ${line}`);
            else if (!labs.has(value)) errors.push(`<LabLink labId="${value}"> has no lab manifest (body line ${line})`);
            else if (labStatus.get(value) !== "available") errors.push(`<LabLink labId="${value}"> points at a lab that is "${labStatus.get(value)}", not available (body line ${line})`);
          }
          if (KIT.has(node.name)) {
            if (!attr("title")) errors.push(`<${node.name}> needs a title (its accessible name) at body line ${line}`);
            if (!attr("caption")) errors.push(`<${node.name}> needs a caption at body line ${line}`);
            // Text-free colour roles (DESIGN.md section 13): only design and testbench may be given without a tag.
            for (const name of ["nodes", "participants"]) {
              const value = attr(name)?.value;
              const code = typeof value === "object" && value ? value.value : "";
              for (const m of String(code).matchAll(/["']?role["']?\s*:\s*["']([^"']*)["']/g)) {
                if (!KIT_ROLES.includes(m[1])) errors.push(`<${node.name}> ${name} has role "${m[1]}" at body line ${line}; use one of ${KIT_ROLES.join(", ")}`);
              }
              // A role must agree with a tagged kind, except on a side-overridable kind.
              for (const obj of objectsIn(String(code))) {
                const keys = topLevelKeys(obj);
                const role = keys.get("role");
                const kind = keys.get("kind");
                if (!role || !kind || !KIT_ROLES.includes(role) || SIDE_OVERRIDABLE_KINDS.includes(kind)) continue;
                const own = kindRole(kind);
                if (own && own !== role) errors.push(`<${node.name}> ${name} has kind "${kind}" (${own}) with role "${role}" at body line ${line}; drop the role or make them agree (only ${SIDE_OVERRIDABLE_KINDS.join(", ")} may take either side)`);
              }
            }
            // The focal part (DESIGN.md section 14): a literal id of one node of an <ArchitectureDiagram> that is not a container.
            const focus = attr("focus");
            if (focus) {
              if (node.name !== "ArchitectureDiagram") errors.push(`<${node.name}> has a focus at body line ${line}; only <ArchitectureDiagram> takes a focal part`);
              else if (typeof focus.value !== "string" || !focus.value) errors.push(`<ArchitectureDiagram> focus must be a literal node id (focus="id") at body line ${line}`);
              else {
                const value = attr("nodes")?.value;
                const code = typeof value === "object" && value ? value.value : "";
                const focal = objectsIn(String(code))
                  .map((obj) => ({ keys: topLevelKeys(obj), container: /(?<![\w-])["']?container["']?\s*:\s*true\b/.test(obj) }))
                  .find((o) => o.keys.get("id") === focus.value);
                if (!focal) errors.push(`<ArchitectureDiagram> focus="${focus.value}" names no node of the figure at body line ${line}`);
                else if (focal.container) errors.push(`<ArchitectureDiagram> focus="${focus.value}" names a container at body line ${line}; the focal part is a single part`);
                else if (focal.keys.has("state")) {
                  const state = focal.keys.get("state") ?? "expression";
                  warnings.push(`<ArchitectureDiagram> focus="${focus.value}" names a node in a state ("${state}") at body line ${line}; the kit draws the state, not the focal part`);
                }
              }
            }
            // A role belongs on a node or participant only; on an edge, port or message the kit ignores it.
            for (const name of ["edges", "ports", "messages"]) {
              const value = attr(name)?.value;
              const code = typeof value === "object" && value ? value.value : "";
              for (const obj of objectsIn(String(code))) {
                if (topLevelKeys(obj).has("role")) errors.push(`<${node.name}> ${name} has a role at body line ${line}; a role goes on a node or participant only`);
              }
            }
          }
        }
        if (node.type === "link" && typeof node.url === "string") {
          const url = node.url;
          const line = node.position?.start.line;
          if (url.startsWith("/curriculum")) {
            if (!routeExists(url)) errors.push(`broken link ${url} at body line ${line}`);
            else if (!isCanonical(url)) warnings.push(`non-canonical link ${url} at body line ${line}: use /curriculum/<Tier_Folder>/<Module_Folder>/<lesson>`);
          } else if (!/^(https?:|mailto:|#|\/)/.test(url)) {
            errors.push(`relative link ${url} at body line ${line}: use the absolute canonical /curriculum/... URL (relative links break at module URLs)`);
          }
        }
        for (const child of node.children || []) visit(child);
      };
      visit(tree);
      // Also catch href="/curriculum/..." inside JSX attributes.
      for (const m of fm.content.matchAll(/href=["'](\/curriculum[^"']*)["']/g)) {
        if (!routeExists(m[1])) errors.push(`broken link ${m[1]} in a JSX href`);
      }
      const templateSeen = h2.filter((h) => TEMPLATE.includes(h));
      const expected = TEMPLATE.filter((h) => templateSeen.includes(h));
      if (templateSeen.join("|") !== expected.join("|")) warnings.push(`H2 order differs from the template: ${h2.join(" → ")}`);
      const missing = TEMPLATE.filter((h) => !h2.includes(h));
      if (missing.length) warnings.push(`template H2 sections missing: ${missing.join(", ")}`);
    }
  }
  errorCount += errors.length;
  warnCount += warnings.length;
  if (errors.length || warnings.length) {
    console.log(`\n${rel}`);
    for (const e of errors) console.log(`  ERROR  ${e}`);
    for (const w of warnings) console.log(`  warn   ${w}`);
  }
}

console.log(`\nChecked ${files.length} file(s): ${errorCount} error(s), ${warnCount} warning(s).`);

let renderFailed = false;
if (render) {
  console.log("\nRendering through the lesson page's pipeline (vitest)...");
  const run = spawnSync("npx", ["vitest", "run", "tests/curriculum/mdx-render-smoke.test.tsx"], {
    stdio: "inherit",
    env: {
      ...process.env,
      MDX_RENDER_FILES: files.join("\n"),
      NODE_OPTIONS: [process.env.NODE_OPTIONS, "--require @prisma/client"].filter(Boolean).join(" "),
    },
  });
  renderFailed = run.status !== 0;
}
process.exit(errorCount || renderFailed ? 1 : 0);
