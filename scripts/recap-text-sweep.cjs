#!/usr/bin/env node
/*
 * recap-text-sweep.cjs: list every recap picture whose text renders under 11 px.
 *
 * A VisualRecap card puts its picture in a cell of about 280 px beside the rule
 * (320 px when the picture is marked data-recap-picture="wide"). The phone
 * check at 390 does not see that cell: there the card is one column and the
 * picture is wider. This sweep opens every lesson that holds a recap card and
 * reads, in headless Chromium, the rendered size of the picture's text
 *   - at a 1280 px viewport,
 *   - at the viewport where the card's two-column cell is narrowest (near 600), and
 *   - at every 20 px from 480 to 1440, keeping the width with the smallest text
 *     (a kit diagram changes its layout with its own width, so its smallest
 *     text is not always in the narrowest cell).
 *
 * Usage:
 *   scripts/browser-slot.sh node scripts/recap-text-sweep.cjs \
 *     [--base https://sv-uvm-guide.rakesh-n99.workers.dev] [--match <regex>] \
 *     [--out <file.json>] [--md <file.md>] [--concurrency 2] [--floor 11]
 *
 * Run it against the live site or a production server, not a dev server (a
 * dev server keeps every page it compiles in memory). Against a base that is
 * not local, Next.js prefetch and RSC requests are aborted.
 * Exit code 0 when the sweep ran, whatever it found; 1 when a page failed.
 */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const { recapLayout, recapTexts } = require("./figure-gates/recap.cjs");

const REPO = path.resolve(__dirname, "..");
const { values: o } = parseArgs({
  options: {
    base: { type: "string", default: "https://sv-uvm-guide.rakesh-n99.workers.dev" },
    match: { type: "string" },
    out: { type: "string" },
    md: { type: "string" },
    concurrency: { type: "string", default: "2" },
    floor: { type: "string", default: "11" },
    timeout: { type: "string", default: "180" },
  },
});
const FLOOR = Number(o.floor);

// ---------- source: the lessons with a recap card ----------
function walk(dir, out = []) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) walk(p, out);
    else if (d.name.endsWith(".mdx")) out.push(p);
  }
  return out;
}
// The recap cards of one lesson file in source order: line, title and the
// first element of the picture (the card's child).
function sourceCards(file) {
  const text = fs.readFileSync(file, "utf8");
  const cards = [];
  for (const m of text.matchAll(/<VisualRecap\b/g)) {
    const end = text.indexOf("</VisualRecap>", m.index);
    const block = text.slice(m.index, end < 0 ? undefined : end);
    const line = text.slice(0, m.index).split("\n").length;
    const title = /\btitle=(?:"([^"]*)"|\{"([^"]*)"\}|\{'([^']*)'\}|\{`([^`]*)`\})/.exec(block);
    const child = /\n\s*<(svg|figure|div|[A-Z][\w.]*)\b/.exec(block);
    cards.push({ line, title: title ? title[1] ?? title[2] ?? title[3] ?? title[4] : null, child: child ? child[1] : null });
  }
  return cards;
}
function lessons() {
  const root = path.join(REPO, "content/curriculum");
  return walk(root)
    .map((abs) => {
      const file = path.relative(REPO, abs).split(path.sep).join("/");
      return { file, route: "/curriculum/" + file.slice("content/curriculum/".length, -4), cards: sourceCards(abs) };
    })
    .filter((l) => l.cards.length && (!o.match || new RegExp(o.match).test(l.file)))
    .sort((a, b) => a.file.localeCompare(b.file));
}

// ---------- browser ----------
const summarise = (card) => {
  const texts = card.svgs.flatMap((s) => s.texts);
  const small = texts.filter((t) => t.size < FLOOR);
  const htmlSmall = card.html.filter((t) => t.size < FLOOR);
  return {
    svgs: card.svgs.length,
    svgWidth: card.svgs.length ? Math.max(...card.svgs.map((s) => s.width)) : null,
    kit: card.svgs.find((s) => s.kit)?.kit || null,
    texts: texts.length,
    min: texts.length ? Math.min(...texts.map((t) => t.size)) : null,
    under: small.length,
    underLabels: small.sort((a, b) => a.size - b.size).map((t) => `${t.label} (${t.size})`),
    htmlTexts: card.html.length,
    htmlMin: card.html.length ? Math.min(...card.html.map((t) => t.size)) : null,
    htmlUnder: htmlSmall.map((t) => `${t.label} (${t.size})`),
  };
};
async function settle(page, expected) {
  // Bring every recap card into view once so a picture that loads when seen is there.
  await page.waitForFunction(
    (n) => document.querySelectorAll('section[aria-label^="Visual recap"]').length >= n,
    expected,
    { timeout: 60000 },
  );
  const count = await page.locator('section[aria-label^="Visual recap"]').count();
  for (let i = 0; i < count; i += 1) {
    const card = page.locator('section[aria-label^="Visual recap"]').nth(i);
    await card.scrollIntoViewIfNeeded();
    let last = -1;
    for (let tries = 0; tries < 12; tries += 1) {
      await page.waitForTimeout(350);
      const now = await card.locator("svg text").count();
      if (now === last) break;
      last = now;
    }
  }
}
async function sweepLesson(browser, lesson, local) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: "light", reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.message).slice(0, 200)));
  if (!local)
    await page.route("**/*", (route) => {
      const r = route.request();
      const h = r.headers();
      if (h["next-router-prefetch"] || h.rsc || /[?&]_rsc=/.test(r.url())) return route.abort();
      return route.continue();
    });
  try {
    const res = await page.goto(o.base + lesson.route, { waitUntil: "domcontentloaded", timeout: Number(o.timeout) * 1000 });
    if (!res || res.status() >= 400) throw new Error(`HTTP ${res ? res.status() : "no response"}`);
    await page.waitForLoadState("load", { timeout: 60000 }).catch(() => {});
    await settle(page, lesson.cards.length);
    // Every 20 px from 480 to 1440, then each width in the step below a card's
    // narrowest two-column width (a layout breakpoint can sit between two steps).
    const seen = new Map(); // card index -> { at1280, narrow, worst, title, wide }
    const measure = async (w) => {
      await page.setViewportSize({ width: w, height: 900 });
      const layout = await page.evaluate(recapLayout);
      const texts = await page.evaluate(recapTexts);
      for (const card of layout) {
        const s = { viewport: w, cols: card.cols, cell: card.cell, ...summarise(texts[card.index]) };
        const have = seen.get(card.index) || { title: card.title, wide: card.wide, at1280: null, narrow: null, worst: null };
        seen.set(card.index, have);
        if (w === 1280) have.at1280 = s;
        if (card.cols === 2 && (!have.narrow || card.cell < have.narrow.cell)) have.narrow = s;
        const low = (x) => Math.min(x.min ?? Infinity, x.htmlMin ?? Infinity);
        if (!have.worst || low(s) < low(have.worst)) have.worst = s;
      }
    };
    for (let w = 480; w <= 1440; w += 20) await measure(w);
    for (const w of new Set([...seen.values()].map((c) => c.narrow?.viewport).filter((w) => w != null)))
      for (let x = w - 1; x > w - 20; x -= 1) await measure(x);
    if (seen.size !== lesson.cards.length)
      errors.push(`source has ${lesson.cards.length} recap cards, the page ${seen.size}`);
    return {
      file: lesson.file,
      route: lesson.route,
      errors,
      cards: [...seen.entries()].sort((a, b) => a[0] - b[0]).map(([i, c]) => ({
        line: lesson.cards[i]?.line ?? null,
        title: c.title ?? lesson.cards[i]?.title ?? null,
        child: lesson.cards[i]?.child ?? null,
        wide: c.wide,
        at1280: c.at1280,
        atNarrow: c.narrow,
        worst: c.worst,
      })),
    };
  } catch (error) {
    return { file: lesson.file, route: lesson.route, errors: [...errors, String(error.message).split("\n")[0]], cards: [], failed: true };
  } finally {
    await ctx.close();
  }
}

// ---------- report ----------
const bad = (x) => (x ? x.under + x.htmlUnder.length : 0);
function markdown(result) {
  const rows = result.lessons.flatMap((l) => l.cards.map((c) => ({ l, c })));
  const failing = rows.filter(({ c }) => bad(c.at1280) || bad(c.atNarrow) || bad(c.worst));
  const cell = (v) => (v == null ? "n/a" : String(v));
  const view = (x, withViewport) =>
    x
      ? `${withViewport ? `${x.viewport}, ` : ""}${x.cell}, ${cell(x.min ?? x.htmlMin)}, ${bad(x)} of ${x.texts + x.htmlTexts}${x.cols === 1 ? " (one column)" : ""}`
      : "never two columns";
  const lines = [
    `# Recap pictures with text under ${FLOOR} px`,
    "",
    `Made by \`scripts/recap-text-sweep.cjs\` against ${result.base} on ${result.date}. Sizes are rendered CSS px, read in the browser (light theme).`,
    "",
    `- Lessons with a recap card: ${result.lessons.length}; recap cards: ${rows.length}; with a picture that holds text: ${rows.filter(({ c }) => c.at1280 && (c.at1280.texts || c.at1280.htmlTexts)).length}.`,
    `- Cards with picture text under ${FLOOR} px: **${failing.length}** (at 1280: ${rows.filter(({ c }) => bad(c.at1280)).length}; in the narrowest two-column cell: ${rows.filter(({ c }) => bad(c.atNarrow)).length}; only at some other width from 480 to 1440: ${rows.filter(({ c }) => bad(c.worst) && !bad(c.at1280) && !bad(c.atNarrow)).length}).`,
    `- Pages that failed to load or measure: ${result.lessons.filter((l) => l.failed).length}.`,
    "",
    "Columns: each view gives the picture cell's width, the smallest readable text, and how many texts are under the floor. `Narrow` is the viewport where the card's two cells are still side by side and the picture cell is narrowest. `Worst` is the viewport, in 20 px steps from 480 to 1440, with the smallest text.",
    "",
    "| Lesson | Line | Picture | Wide | 1280: cell, min, under | Narrow: viewport, cell, min, under | Worst: viewport, cell, min, under | Smallest texts (worst view) |",
    "|---|---|---|---|---|---|---|---|",
    ...failing.map(({ l, c }) => {
      const kind = c.worst?.kit || c.at1280?.kit ? `kit ${c.worst?.kit || c.at1280?.kit}` : c.child || "?";
      const labels = [...(c.worst?.underLabels || []), ...(c.worst?.htmlUnder || [])].slice(0, 4).join("; ");
      return `| ${l.file.replace("content/curriculum/", "").replace(/\.mdx$/, "")} | ${cell(c.line)} | ${kind} | ${c.wide ? "yes" : "no"} | ${view(c.at1280)} | ${view(c.atNarrow, true)} | ${view(c.worst, true)} | ${labels.replace(/\|/g, "\\|")} |`;
    }),
    "",
  ];
  const noted = result.lessons.filter((l) => l.errors.length);
  if (noted.length) lines.push("## Page notes", "", ...noted.map((l) => `- ${l.file}: ${l.errors.join("; ")}`), "");
  return lines.join("\n");
}

async function main() {
  const { chromium } = require("playwright");
  const list = lessons();
  const local = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])/.test(o.base);
  console.log(`recap-text-sweep: ${list.length} lessons, ${list.reduce((n, l) => n + l.cards.length, 0)} recap cards, base ${o.base}`);
  const browser = await chromium.launch();
  const done = [];
  try {
    const queue = [...list];
    const worker = async () => {
      for (let lesson = queue.shift(); lesson; lesson = queue.shift()) {
        let r = await sweepLesson(browser, lesson, local);
        if (r.failed) r = await sweepLesson(browser, lesson, local);
        done.push(r);
        const under = r.cards.filter((c) => bad(c.at1280) || bad(c.atNarrow) || bad(c.worst)).length;
        console.log(`  ${done.length}/${list.length} ${lesson.route} cards ${r.cards.length} under ${under}${r.errors.length ? ` [${r.errors.join("; ")}]` : ""}`);
      }
    };
    await Promise.all(Array.from({ length: Math.max(1, Number(o.concurrency)) }, worker));
  } finally {
    await browser.close();
  }
  done.sort((a, b) => a.file.localeCompare(b.file));
  const result = { base: o.base, date: new Date().toISOString().slice(0, 10), floor: FLOOR, lessons: done };
  if (o.out) fs.writeFileSync(path.resolve(o.out), JSON.stringify(result, null, 1) + "\n");
  const md = markdown(result);
  if (o.md) fs.writeFileSync(path.resolve(o.md), md);
  else console.log(md);
  process.exitCode = done.some((l) => l.failed) ? 1 : 0;
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(2); });
module.exports = { sourceCards, summarise, markdown };
