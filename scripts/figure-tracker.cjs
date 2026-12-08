"use strict";

const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const { files } = require("./figure-gates/repository.cjs");
const { inspectSource, loadEmbeds } = require("./figure-gates/source.cjs");

const root = path.resolve(__dirname, "..");
const curriculum = path.join(root, "content/curriculum");
const plan = path.join(root, "docs/planning/site-design-refresh-2026-11-10");
const kinds = ["hand-drawn", "kit", "interactive"];
const statuses = ["done", "kit-drawn", "new look", "old look"];
const rules = [
  "A reports/<slug>.released-baseline.json file marks a lesson as released. So does the explicit list (the F1A_The_Cost_of_Bugs index; F2A_Core_Data_Types/operators-and-expressions, released 2026-11-23 before its baseline file existed; the F2B_Dynamic_Structures index, released 2026-12-06 on the same terms; and the F2C_Procedural_Code_and_Flow_Control index, released at checkpoint 39 on the same terms). Every visual in a released lesson is done.",
  "Other kit figures are kit-drawn. hasFocus records an explicit focus prop. Whether the caption calls for one needs review.",
  "An interactive has the new look when its source uses a fig-* class, a Tailwind figure utility or a --fig-* variable. A thin wrapper inherits the look of the component it renders, one level deep.",
  "A hand-drawn figure has the new look when its own class, style or paint attributes use those tokens. This includes the gate’s HTML pictures as well as SVG drawings.",
  "Other drawings and interactives have the old look. Left counts old-look visuals. Finished means zero left by these source rules. Rendered review and release are separate.",
  "InterviewQuestionPlayground is the gate’s controls-only embed. Its instances are listed separately and excluded from all visual counts.",
];

const releasedLessons = new Set([
  "T1_Foundational/F1A_The_Cost_of_Bugs/index",
  "T1_Foundational/F2A_Core_Data_Types/operators-and-expressions",
  "T1_Foundational/F2B_Dynamic_Structures/index",
  "T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index",
]);
const token = /\bfig-[a-z][\w-]*/;
const parseTsx = (text) => ts.createSourceFile("source.tsx", text, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
function walk(node, visit) {
  visit(node);
  ts.forEachChild(node, (child) => walk(child, visit));
}

function componentTraits(source) {
  const tree = parseTsx(source);
  let usesTokens = false;
  const tags = [];
  const imports = new Map();
  let forwarded;
  walk(tree, (node) => {
    if ((ts.isStringLiteralLike(node) || ts.isTemplateMiddle(node) || ts.isTemplateHead(node) || ts.isTemplateTail(node)) && token.test(node.text))
      usesTokens = true;
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
      tags.push(node.tagName.getText(tree));
    if (ts.isImportDeclaration(node)) {
      const clause = node.importClause;
      const from = node.moduleSpecifier.text;
      if (clause?.name) imports.set(clause.name.text, from);
      if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings))
        for (const item of clause.namedBindings.elements) imports.set(item.name.text, from);
    }
    if (ts.isExportDeclaration(node) && node.moduleSpecifier && node.exportClause &&
        ts.isNamedExports(node.exportClause) && node.exportClause.elements.some((item) => item.name.text === "default"))
      forwarded = node.moduleSpecifier.text;
  });
  return { usesTokens, wrapper: tags.length === 1 ? imports.get(tags[0]) : tags.length === 0 && forwarded };
}

function componentLookup(readSource) {
  const cache = new Map();
  return (file) => {
    if (cache.has(file)) return cache.get(file);
    const { usesTokens, wrapper } = componentTraits(readSource(file));
    const result = { componentFile: file, status: usesTokens ? "new look" : "old look" };
    if (wrapper && (wrapper.startsWith("@/") || wrapper.startsWith("."))) {
      const base = wrapper.startsWith("@/") ? "src/" + wrapper.slice(2) : path.posix.join(path.posix.dirname(file), wrapper);
      const target = [base, base + ".tsx", base + ".ts", base + "/index.tsx", base + "/index.ts"]
        .find((candidate) => readSource(candidate) !== undefined);
      if (!target) throw Error(`Cannot resolve wrapper ${file} → ${wrapper}`);
      result.wrappedFile = target;
      if (componentTraits(readSource(target)).usesTokens) result.status = "new look";
    }
    cache.set(file, result);
    return result;
  };
}

function drawingUsesTokens(raw) {
  if (!token.test(raw)) return false;
  const tree = parseTsx(raw);
  let found = false;
  walk(tree, (node) => {
    if (ts.isJsxAttribute(node) && /^(className|class|style|fill|stroke|color|stopColor|floodColor)$/.test(node.name.text)
        && node.initializer && token.test(node.initializer.getText(tree))) found = true;
  });
  return found;
}

function declaresFocus(raw) {
  if (!/\bfocus\s*=/.test(raw)) return false;
  const { openingElement } = require("@babel/parser").parseExpression(raw, { plugins: ["jsx"] });
  return openingElement.attributes.some((attr) => attr.name?.name === "focus");
}

async function trackLesson(lesson, source, baselines, loaders, lookup) {
  const parts = lesson.split("/");
  const slug = parts.slice(1).filter((part) => part !== "index").join("--");
  const released = baselines.has(slug + ".released-baseline.json") || releasedLessons.has(lesson);
  const { visuals: inventory } = await inspectSource(source, loaders);
  const visuals = [];
  const controls = [];
  for (const item of inventory) {
    // figure-capture and the gate's --only selector accept tag@source-line.
    const row = { lesson, tier: parts[0], id: `${item.tag}@${item.line}`, line: item.line };
    if (item.kind === "interactive") {
      row.component = item.tag;
      const file = loaders.get(item.tag);
      if (item.tag === "InterviewQuestionPlayground") {
        controls.push({ ...row, componentFile: file });
        continue;
      }
      Object.assign(row, { kind: "interactive" }, lookup(file));
    } else if (item.kind === "kit") {
      Object.assign(row, { kind: "kit", hasFocus: declaresFocus(item.raw), status: "kit-drawn" });
    } else {
      Object.assign(row, { kind: "hand-drawn", status: drawingUsesTokens(item.raw) ? "new look" : "old look" });
      if (item.kind === "picture") row.gateKind = "picture";
    }
    if (released) row.status = "done";
    visuals.push(row);
  }
  return { lesson, tier: parts[0], visuals, controls };
}

function count(rows, field, value) {
  return rows.filter((row) => row[field] === value).length;
}

function renderMarkdown(lessons, visuals, controls) {
  const lines = ["# Figure redesign tracker", "", ...rules.map((rule) => "- " + rule), "",
    `${lessons.length} lessons · ${visuals.length} visuals · ${controls.length} controls listed separately in figure-tracker.json.`,
    "", "| Kind | Done | Kit-drawn | New look | Old look | Total |", "| --- | ---: | ---: | ---: | ---: | ---: |"];
  for (const kind of [...kinds, "All"]) {
    const rows = kind === "All" ? visuals : visuals.filter((v) => v.kind === kind);
    lines.push(`| ${[kind, ...statuses.map((s) => count(rows, "status", s)), rows.length].join(" | ")} |`);
  }
  const kit = visuals.filter((row) => row.kind === "kit");
  lines.push("", `${count(kit, "hasFocus", true)} of ${kit.length} kit figures declare a focus, including released figures.`);
  for (const tier of new Set(lessons.map((l) => l.tier))) {
    lines.push("", "## " + tier, "", "| Lesson | Hand-drawn | Kit | Interactive | Left | Status |",
      "| --- | ---: | ---: | ---: | ---: | --- |");
    for (const { lesson, visuals: rows } of lessons.filter((l) => l.tier === tier)) {
      const left = count(rows, "status", "old look");
      lines.push(`| ${[lesson.slice(tier.length + 1), ...kinds.map((k) => count(rows, "kind", k)), left, left ? "open" : "finished"].join(" | ")} |`);
    }
  }
  const components = new Map();
  for (const row of visuals) {
    if (row.kind !== "interactive" || row.status !== "old look") continue;
    if (!components.has(row.component)) components.set(row.component, { embeds: 0, lessons: new Set() });
    const group = components.get(row.component);
    group.embeds++;
    group.lessons.add(row.lesson);
  }
  lines.push("", "## Old-look components", "", "| Component | Old-look embeds | Lessons |", "| --- | ---: | ---: |");
  for (const [name, group] of [...components].sort(([a, x], [b, y]) => y.embeds - x.embeds || (a < b ? -1 : 1)))
    lines.push(`| ${name} | ${group.embeds} | ${group.lessons.size} |`);
  return lines.join("\n") + "\n";
}

async function main() {
  const { values } = require("node:util").parseArgs({ options: { check: { type: "boolean" } } });
  const baselines = new Set(fs.readdirSync(path.join(plan, "reports")));
  const loaders = loadEmbeds();
  const lookup = componentLookup((file) => {
    const absolute = path.join(root, file);
    if (fs.statSync(absolute, { throwIfNoEntry: false })?.isFile()) return fs.readFileSync(absolute, "utf8");
  });
  const lessons = [];
  for (const entry of fs.readdirSync(curriculum, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name.startsWith("T")).map((e) => e.name).sort()) {
    for (const file of files(path.join(curriculum, entry)).filter((f) => f.endsWith(".mdx")).sort()) {
      const lesson = path.relative(curriculum, file).split(path.sep).join("/").slice(0, -4);
      lessons.push(await trackLesson(lesson, fs.readFileSync(file, "utf8"), baselines, loaders, lookup));
    }
  }
  const visuals = lessons.flatMap((l) => l.visuals);
  const controls = lessons.flatMap((l) => l.controls);
  const outputs = {
    "figure-tracker.json": JSON.stringify({ rules, visuals, controls }, null, 2) + "\n",
    "figure-tracker.md": renderMarkdown(lessons, visuals, controls),
  };
  for (const [name, contents] of Object.entries(outputs)) {
    const file = path.join(plan, name);
    if (!values.check) fs.writeFileSync(file, contents);
    else if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== contents) {
      console.error(`Stale or missing ${name}. Run node scripts/figure-tracker.cjs.`);
      process.exitCode = 1;
    }
  }
  console.log(`${lessons.length} lessons, ${visuals.length} visuals, ${controls.length} controls only`);
  for (const [field, labels] of [["kind", kinds], ["status", statuses]])
    console.log(labels.map((label) => `${count(visuals, field, label)} ${label}`).join(", "));
}

module.exports = { componentLookup, componentTraits, drawingUsesTokens, trackLesson, renderMarkdown };
if (require.main === module) main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
