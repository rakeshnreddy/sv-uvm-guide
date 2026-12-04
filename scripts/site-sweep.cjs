#!/usr/bin/env node
/*
 * site-sweep.cjs: the closing sweep of every learner-facing route.
 *
 * What it measures, per route, in headless Chromium:
 *   overflow   at 390x844 (device scale 1): the page scrolls sideways. The
 *              culprit is the outermost box that crosses the viewport edge while
 *              its parent fits; a box inside a horizontal scroller is reachable
 *              and is not reported (the scroller itself is checked instead).
 *   clipped    at 390x844: visible content (text or a replaced element) cut off
 *              by an ancestor that clips horizontally (overflow-x hidden or clip,
 *              contain: paint), or by the viewport when the page hides its own
 *              overflow or the box is position: fixed. Screen-reader-only text,
 *              invisible boxes, aria-hidden or inert decoration, and content wholly
 *              outside its clip box (closed off-canvas panels, carousel slides)
 *              are left out. Ellipsis truncation is kept but marked.
 *   contrast   at 390 and 1280, light and dark: every visible text run, SVG
 *              text, form value and placeholder. The background is the exact
 *              composite of the boxes painted under the run (from
 *              elementsFromPoint, opacity groups honoured). Where any of them is
 *              not a plain colour (gradient, image, SVG, canvas, backdrop-filter,
 *              a painted pseudo-element) the background comes from pixels: a
 *              screenshot with all text made transparent, sampled per glyph cell.
 *              WCAG 2: 4.5:1, or 3:1 at 24 px, or 18.66 px and bold. A run that
 *              is one symbol glyph (✓ ✕ ◆ ▶ · and the like) is a graphic and
 *              needs 3:1 (WCAG 1.4.11); one inside aria-hidden is skipped.
 *              Scroll-edge fades ([data-scroll-fade]) are hidden while measuring.
 *              Every closed <details> is opened before measuring, so text in
 *              collapsed sections is measured (the overflow pass at 390 runs
 *              first, with them closed).
 *   overlap    (for review) a run that passes on its own background but fails
 *              where it crosses a line, wire or node; carries both ratios.
 *   placeholder (advisory) a placeholder that fails; the input has a label.
 *   page-error HTTP 400+ (document and subresources), uncaught page errors,
 *              hydration errors and console errors (dev-only noise ignored).
 *
 * Usage:
 *   node scripts/site-sweep.cjs --base http://localhost:3000 [--name run1]
 *     [--out test-results/closure-sweep] [--match <regex>] [--routes <file>]
 *     [--concurrency 2] [--timeout 300] [--resume] [--reload-theme]
 *     [--no-shots] [--wait 120] [--allow-prefetch | --block-prefetch]
 *
 * Against a base that is not a local address, Next.js prefetch and RSC
 * requests (Next-Router-Prefetch or RSC header, or an _rsc query) are aborted
 * by default, so each page load costs one document request plus static
 * assets; --allow-prefetch turns that off, --block-prefetch forces it on.
 * Memory: one browser, one page per worker (--concurrency pages at most),
 * each page closed before the next width; the browser closes at the end.
 *   node scripts/site-sweep.cjs --base http://localhost:3000 --selftest
 *   node scripts/site-sweep.cjs --base <url> --list   (print the routes, run nothing)
 *
 * Output (default test-results/closure-sweep/<name>/): findings.jsonl,
 * groups.json, groups.md, shots/<group-id>.png, summary.json, routes.jsonl,
 * groups-known-false.json. Groups listed in scripts/site-sweep/known-false.json
 * (reviewed, keyed by group key, each with a reason) are kept apart and not
 * counted.
 * Exit code 0 when the sweep ran, whatever it found; 2 on a usage error.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { chromium } = require("playwright");
const { runRoute, crop, isLocalBase } = require("./site-sweep/route-run.cjs");

const REPO = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const o = {
    base: "http://localhost:3000",
    out: "test-results/closure-sweep",
    name: null,
    match: null,
    routes: null,
    concurrency: 2,
    blockPrefetch: null,
    timeout: 300,
    resume: false,
    reloadTheme: false,
    shots: true,
    wait: 120,
    selftest: false,
    selftestRoute: "/privacy-policy",
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) usage(`missing value for ${a}`);
      return argv[++i];
    };
    if (a === "--base") o.base = next().replace(/\/+$/, "");
    else if (a === "--out") o.out = next();
    else if (a === "--name") o.name = next();
    else if (a === "--match") o.match = new RegExp(next());
    else if (a === "--routes") o.routes = next();
    else if (a === "--concurrency") o.concurrency = Math.max(1, parseInt(next(), 10));
    else if (a === "--timeout") o.timeout = Math.max(30, parseInt(next(), 10));
    else if (a === "--wait") o.wait = parseInt(next(), 10);
    else if (a === "--resume") o.resume = true;
    else if (a === "--reload-theme") o.reloadTheme = true;
    else if (a === "--no-shots") o.shots = false;
    else if (a === "--allow-prefetch") o.blockPrefetch = false;
    else if (a === "--block-prefetch") o.blockPrefetch = true;
    else if (a === "--selftest") o.selftest = true;
    else if (a === "--list") o.list = true;
    else if (a === "--selftest-route") o.selftestRoute = next();
    else if (a === "-h" || a === "--help") usage();
    else usage(`unknown option ${a}`);
  }
  if (o.resume && !o.name) usage("--resume needs --name of the run to resume");
  if (o.blockPrefetch == null) o.blockPrefetch = !isLocalBase(o.base);
  if (!o.name) o.name = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16);
  return o;
}
function usage(msg) {
  if (msg) console.error("site-sweep: " + msg);
  const head = fs.readFileSync(__filename, "utf8").split("\n");
  console.error(head.slice(1, head.indexOf(" */") + 1).join("\n"));
  process.exit(2);
}

async function waitForServer(base, seconds) {
  const until = Date.now() + seconds * 1000;
  for (;;) {
    try {
      const r = await fetch(base + "/", { signal: AbortSignal.timeout(60000) });
      if (r.status < 500) return true;
    } catch {}
    if (Date.now() > until) throw new Error(`server at ${base} did not answer within ${seconds}s`);
    await new Promise((r) => setTimeout(r, 3000));
  }
}

// ---------- routes ----------
const normal = (p) => {
  p = decodeURI(p).replace(/\/+$/, "");
  return p === "" ? "/" : encodeURI(p);
};
function lessonPathsFromData() {
  const file = path.join(REPO, "src/lib/curriculum-data.tsx");
  const src = fs.readFileSync(file, "utf8");
  const start = src.indexOf("= [", src.indexOf("export const curriculumData")) + 2;
  const end = src.indexOf("\n];", start);
  const data = JSON.parse(src.slice(start, end + 2));
  return data.flatMap((tier) =>
    tier.sections.flatMap((s) => s.topics.map((t) => "/curriculum/" + [tier.slug, s.slug, t.slug].map(encodeURIComponent).join("/"))),
  );
}
function staticAppPages() {
  const root = path.join(REPO, "src/app");
  const out = [];
  const walk = (dir, segs) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      if (d.isDirectory()) {
        if (d.name === "api" || d.name.startsWith("_") || d.name.startsWith("@")) continue;
        walk(path.join(dir, d.name), /^\(.*\)$/.test(d.name) ? segs : [...segs, d.name]);
      } else if (/^page\.(tsx|ts|jsx|js|mdx)$/.test(d.name)) {
        if (segs.some((s) => s.includes("["))) continue; // dynamic: covered by the sitemap
        out.push("/" + segs.join("/"));
      }
    }
  };
  walk(root, []);
  return out.map(normal);
}
async function buildRoutes(o) {
  const notes = { added: [], skipped404: [], lessonCount: 0, lessonsInData: 0, lessonsMissingFromSitemap: [] };
  let routes;
  if (o.routes) {
    routes = fs
      .readFileSync(path.resolve(o.routes), "utf8")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"))
      .map((l) => normal(l.replace(/^https?:\/\/[^/]+/, "")));
  } else {
    const xml = await (await fetch(o.base + "/sitemap.xml", { signal: AbortSignal.timeout(120000) })).text();
    routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => normal(new URL(m[1].trim()).pathname));
    const have = new Set(routes);
    for (const p of lessonPathsFromData()) if (!have.has(normal(p))) {
      notes.lessonsMissingFromSitemap.push(p);
      routes.push(normal(p));
      have.add(normal(p));
    }
    for (const p of staticAppPages()) {
      if (have.has(p)) continue;
      let status = 0;
      try {
        status = (await fetch(o.base + p, { redirect: "manual", signal: AbortSignal.timeout(120000) })).status;
      } catch {}
      if (status >= 200 && status < 300) {
        routes.push(p);
        have.add(p);
        notes.added.push(p);
      } else notes.skipped404.push(`${p} (${status})`);
    }
  }
  routes = [...new Set(routes)];
  if (o.match) routes = routes.filter((r) => o.match.test(r));
  const lessons = new Set(lessonPathsFromData().map(normal));
  notes.lessonsInData = lessons.size;
  notes.lessonCount = routes.filter((r) => lessons.has(r)).length;
  return { routes, notes };
}

// ---------- grouping ----------
const gid = (key) => crypto.createHash("sha1").update(key).digest("hex").slice(0, 10);
const normMessage = (m) =>
  m
    .replace(/https?:\/\/[^\s)'"]+/g, "<url>")
    .replace(/\/curriculum\/[^\s)'"]+/g, "/curriculum/<lesson>")
    .replace(/\b[0-9a-f]{8,}\b/gi, "<id>")
    .replace(/\d+/g, "#")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
// Kinds measured as a ratio. "contrast" is a failure; "overlap" (text that
// fails only where it crosses a line, wire or node) goes to a reviewer;
// "placeholder" (an input hint on a labelled input) is an advisory.
const RATIO_KINDS = new Set(["contrast", "overlap", "placeholder"]);
const KIND_STATUS = { overlap: "review", placeholder: "advisory" };
function keyOf(f) {
  if (RATIO_KINDS.has(f.kind))
    return [f.kind, f.theme, f.foreground, f.fromPixels ? "pixels" : f.background, "fg " + f.fgSource, "bg " + f.bgSource].join(" | ");
  if (f.kind === "overflow") return ["overflow", f.where, f.component || "-", f.elementKind, f.unattributed ? "unattributed" : f.label].join(" | ");
  if (f.kind === "clipped")
    return [
      "clipped",
      f.where,
      f.component || "-",
      f.label,
      "in " + (f.clipper ? f.clipper.label : f.fixed ? "viewport (fixed box)" : "viewport"),
      f.ellipsis ? "ellipsis" : "",
    ].join(" | ");
  return ["page-error", f.subtype, normMessage(f.message || "")].join(" | ");
}
// ---------- known false ----------
// scripts/site-sweep/known-false.json: groups a reviewer judged not to be
// faults, keyed by group key with a reason. An entry with "text" matches only
// the instances whose text is exactly that. Matching instances are kept in
// findings.jsonl (marked knownFalse) but leave the counts and groups.json.
const KNOWN_FALSE_FILE = path.join(__dirname, "site-sweep", "known-false.json");
function loadKnownFalse(file = KNOWN_FALSE_FILE) {
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const entries = Array.isArray(data) ? data : data.entries || [];
  for (const e of entries) {
    if (!e.key || !e.reason) throw new Error(`known-false entry without key or reason: ${JSON.stringify(e).slice(0, 200)}`);
    if (e.group && e.group !== gid(e.key)) throw new Error(`known-false entry ${e.group}: group does not match its key (expected ${gid(e.key)})`);
  }
  return entries;
}
function knownFalseOf(f, entries) {
  const e = entries.find((x) => x.key === f.key && (x.text == null || x.text === f.text));
  return e ? (e.rootCause ? e.rootCause + ": " : "") + e.reason : null;
}
function applyKnownFalse(findings, entries) {
  for (const f of findings) {
    const why = knownFalseOf(f, entries);
    if (why) f.knownFalse = why;
    else delete f.knownFalse;
  }
  return findings;
}

function buildGroups(findings) {
  const groups = new Map();
  for (const f of findings) {
    let g = groups.get(f.group);
    if (!g) {
      g = { id: f.group, kind: f.kind, key: f.key, instances: 0, pages: new Set(), wheres: {}, samples: [], worst: null, themes: new Set(), widths: new Set() };
      groups.set(f.group, g);
    }
    g.instances++;
    g.pages.add(f.route);
    if (f.where) g.wheres[f.where] = (g.wheres[f.where] || 0) + 1;
    if (f.theme) g.themes.add(f.theme);
    if (f.width) g.widths.add(f.width);
    if (g.samples.length < 5 && !g.samples.includes(f.route)) g.samples.push(f.route);
    const ratioKind = RATIO_KINDS.has(f.kind);
    const v = ratioKind ? f.ratio : f.kind === "page-error" ? null : f.amount;
    if (v != null) g.worst = g.worst == null ? v : ratioKind ? Math.min(g.worst, v) : Math.max(g.worst, v);
    if (f.kind === "overlap" && f.ratioOwn != null) g.worstOwn = g.worstOwn == null ? f.ratioOwn : Math.min(g.worstOwn, f.ratioOwn);
    if (f.knownFalse && !g.knownFalse) g.knownFalse = f.knownFalse;
    if (f.shot && !g.shot) g.shot = f.shot;
  }
  return [...groups.values()]
    .map((g) => ({
      id: g.id,
      kind: g.kind,
      status: g.knownFalse ? "known-false" : KIND_STATUS[g.kind] || "finding",
      ...(g.knownFalse ? { knownFalse: g.knownFalse } : {}),
      key: g.key,
      where: Object.entries(g.wheres).sort((a, b) => b[1] - a[1]).map(([w]) => w).slice(0, 3),
      instanceCount: g.instances,
      pageCount: g.pages.size,
      sampleRoutes: g.samples,
      worst: g.worst,
      ...(g.worstOwn != null ? { worstOwn: g.worstOwn } : {}),
      worstUnit: RATIO_KINDS.has(g.kind) ? "ratio" : g.kind === "page-error" ? null : "px",
      themes: [...g.themes],
      widths: [...g.widths],
      shot: g.shot || null,
    }))
    .sort(
      (a, b) =>
        STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
        b.pageCount - a.pageCount ||
        b.instanceCount - a.instanceCount ||
        a.key.localeCompare(b.key),
    );
}
const STATUS_ORDER = ["finding", "review", "advisory", "known-false"];
const STATUS_TITLE = {
  finding: "Findings",
  review: "For review: overlap (text fails only where it crosses a line, wire or node)",
  advisory: "Advisory: placeholders (input hints on labelled inputs)",
  "known-false": "Known false (scripts/site-sweep/known-false.json)",
};
function groupsMarkdown(groups, summary) {
  const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
  const counts = (o) =>
    Object.entries(o)
      .map(([k, v]) => `${k} ${v}`)
      .join(", ") || "none";
  const lines = [
    `# Site sweep: ${summary.run}`,
    "",
    `${summary.routesSwept} routes swept, ${summary.routesFailed.length} failed, ${summary.seconds}s. Instances: ${counts(summary.countsPerKind)}. Groups: ${counts(
      summary.groupCountsPerKind,
    )}. Known false (not counted): ${summary.knownFalse.instances} instances in ${summary.knownFalse.groups.length} groups.`,
  ];
  for (const status of STATUS_ORDER) {
    const list = groups.filter((g) => g.status === status);
    if (!list.length) continue;
    lines.push("", `## ${STATUS_TITLE[status]}`, "");
    const own = status === "review";
    lines.push(
      `| id | kind | pages | inst | worst |${own ? " own bg |" : ""} where | key | samples |${status === "known-false" ? " reason |" : ""}`,
      `|---|---|---|---|---|${own ? "---|" : ""}---|---|---|${status === "known-false" ? "---|" : ""}`,
    );
    for (const g of list) {
      const key = g.key.split(" | ").slice(1).join(" | ");
      const worst = g.worst == null ? "" : RATIO_KINDS.has(g.kind) ? g.worst.toFixed(2) : Math.round(g.worst) + "px";
      lines.push(
        `| ${g.id} | ${g.kind} | ${g.pageCount} | ${g.instanceCount} | ${worst} |${own ? ` ${g.worstOwn == null ? "" : g.worstOwn.toFixed(2)} |` : ""} ${esc(
          g.where.join(", "),
        )} | ${esc(key.length > 150 ? key.slice(0, 147) + "..." : key)} | ${esc(g.sampleRoutes.slice(0, 2).join(" "))} |${
          status === "known-false" ? ` ${esc(g.knownFalse)} |` : ""
        }`,
      );
    }
  }
  return lines.join("\n") + "\n";
}

// ---------- run ----------
function withTimeout(promise, ms, onTimeout) {
  let timer;
  return Promise.race([
    promise.finally(() => clearTimeout(timer)),
    new Promise((_, reject) => {
      timer = setTimeout(() => {
        onTimeout();
        reject(new Error(`route timed out after ${Math.round(ms / 1000)}s`));
      }, ms);
    }),
  ]);
}

async function sweep(o) {
  const dir = path.resolve(o.out, o.name);
  const shotsDir = path.join(dir, "shots");
  fs.mkdirSync(shotsDir, { recursive: true });
  const findingsFile = path.join(dir, "findings.jsonl");
  const routesFile = path.join(dir, "routes.jsonl");
  const knownFalse = loadKnownFalse(); // fail early on a malformed list
  await waitForServer(o.base, o.wait);
  const { routes, notes } = await buildRoutes(o);

  // Resume: keep the routes that completed; drop stray findings of the rest.
  const done = new Map();
  if (o.resume && fs.existsSync(routesFile)) {
    for (const l of fs.readFileSync(routesFile, "utf8").split("\n").filter(Boolean)) {
      const r = JSON.parse(l);
      done.set(r.route, r);
    }
    for (const [r, rec] of done) if (rec.result !== "ok") done.delete(r);
    const keep = fs.existsSync(findingsFile)
      ? fs.readFileSync(findingsFile, "utf8").split("\n").filter(Boolean).filter((l) => done.has(JSON.parse(l).route))
      : [];
    fs.writeFileSync(findingsFile, keep.map((l) => l + "\n").join(""));
    fs.writeFileSync(routesFile, [...done.values()].map((r) => JSON.stringify(r) + "\n").join(""));
  } else {
    fs.writeFileSync(findingsFile, "");
    fs.writeFileSync(routesFile, "");
  }
  const shotTaken = new Set(fs.readdirSync(shotsDir).map((f) => f.replace(/\.png$/, "")));
  const todo = routes.filter((r) => !done.has(r));
  console.log(
    `site-sweep: ${routes.length} routes (${notes.lessonCount} lessons of ${notes.lessonsInData} in the curriculum data; ${todo.length} to run), concurrency ${o.concurrency}, out ${path.relative(process.cwd(), dir)}`,
  );
  if (notes.added.length) console.log(`  added (not in the sitemap): ${notes.added.join(" ")}`);
  if (notes.lessonsMissingFromSitemap.length) console.log(`  lessons missing from the sitemap: ${notes.lessonsMissingFromSitemap.length}`);

  const t0 = Date.now();
  const browser = await chromium.launch();
  const opts = {
    widths: [390, 1280],
    overflowWidth: 390,
    themes: ["light", "dark"],
    kinds: { overflow: true, contrast: true },
    navTimeout: 120000,
    reloadTheme: o.reloadTheme,
    blockPrefetch: o.blockPrefetch,
  };
  let index = 0,
    finished = done.size;
  const total = routes.length;
  async function one(route) {
    const started = Date.now();
    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const sink = { contexts: [], errors: [] };
      const buffer = [];
      const pendingShots = [];
      const hooks = {
        async record(inst, page, cropInfo) {
          const f = { ...inst, route };
          delete f.viewRect;
          delete f.id;
          f.key = keyOf(f);
          f.group = gid(f.key);
          if (o.shots && !shotTaken.has(f.group) && cropInfo && cropInfo.rect) {
            shotTaken.add(f.group); // claimed before any await
            const file = path.join(shotsDir, f.group + ".png");
            try {
              if (await crop(page, cropInfo.rect, file, { fullPage: cropInfo.fullPage })) {
                f.shot = path.relative(dir, file);
                pendingShots.push(f.group);
              } else shotTaken.delete(f.group);
            } catch {
              shotTaken.delete(f.group);
            }
          }
          buffer.push(f);
        },
      };
      try {
        const res = await withTimeout(runRoute(browser, o.base, route, opts, hooks, sink), o.timeout * 1000, () => {
          for (const c of sink.contexts) c.close().catch(() => {});
        });
        // Page errors, one per distinct message and kind on this route.
        const seen = new Set();
        for (const e of sink.errors) {
          const k = e.subtype + "|" + normMessage(e.message);
          if (seen.has(k)) continue;
          seen.add(k);
          const f = { kind: "page-error", route, subtype: e.subtype, message: e.message, width: e.width, where: "page" };
          f.key = keyOf(f);
          f.group = gid(f.key);
          buffer.push(f);
        }
        if (!res.hydrated) {
          const f = { kind: "page-error", route, subtype: "no-hydration", message: "React did not hydrate within 45s", where: "page" };
          f.key = keyOf(f);
          f.group = gid(f.key);
          buffer.push(f);
        }
        fs.appendFileSync(findingsFile, buffer.map((f) => JSON.stringify(f) + "\n").join(""));
        const counts = {};
        for (const f of buffer) counts[f.kind] = (counts[f.kind] || 0) + 1;
        const seconds = Math.round((Date.now() - started) / 100) / 10;
        fs.appendFileSync(
          routesFile,
          JSON.stringify({ route, result: "ok", attempt, seconds, status: res.status, themeSwitch: res.themeSwitch, counts, stats: res.stats }) + "\n",
        );
        finished++;
        console.log(
          `[${finished}/${total}] ${route} ok ${seconds}s overflow=${counts.overflow || 0} clipped=${counts.clipped || 0} contrast=${counts.contrast || 0} overlap=${counts.overlap || 0} placeholder=${counts.placeholder || 0} errors=${
            counts["page-error"] || 0
          }${attempt > 1 ? " (retry)" : ""}`,
        );
        return;
      } catch (err) {
        lastError = err;
        for (const c of sink.contexts) await c.close().catch(() => {});
        for (const g of pendingShots) {
          shotTaken.delete(g);
          fs.rmSync(path.join(shotsDir, g + ".png"), { force: true });
        }
        if (attempt === 1) console.log(`  ${route} attempt 1 failed: ${String(err.message).split("\n")[0]}; retrying`);
      }
    }
    const seconds = Math.round((Date.now() - started) / 100) / 10;
    fs.appendFileSync(routesFile, JSON.stringify({ route, result: "failed", seconds, error: String(lastError && lastError.message).slice(0, 400) }) + "\n");
    finished++;
    console.log(`[${finished}/${total}] ${route} FAILED ${seconds}s: ${String(lastError && lastError.message).split("\n")[0]}`);
  }
  try {
    await Promise.all(
      Array.from({ length: Math.min(o.concurrency, todo.length) }, async () => {
        while (index < todo.length) await one(todo[index++]);
      }),
    );
  } finally {
    await browser.close();
  }

  // ---------- aggregate ----------
  const findings = applyKnownFalse(
    fs.readFileSync(findingsFile, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)),
    knownFalse,
  );
  fs.writeFileSync(findingsFile, findings.map((f) => JSON.stringify(f) + "\n").join(""));
  const records = fs.readFileSync(routesFile, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
  const latest = new Map(records.map((r) => [r.route, r]));
  const active = findings.filter((f) => !f.knownFalse);
  const groups = buildGroups(active);
  const falseGroups = buildGroups(findings.filter((f) => f.knownFalse));
  const countsPerKind = {},
    groupCountsPerKind = {};
  for (const f of active) countsPerKind[f.kind] = (countsPerKind[f.kind] || 0) + 1;
  for (const g of groups) groupCountsPerKind[g.kind] = (groupCountsPerKind[g.kind] || 0) + 1;
  const ok = [...latest.values()].filter((r) => r.result === "ok");
  const summary = {
    run: o.name,
    base: o.base,
    routesListed: routes.length,
    routesSwept: ok.length,
    routesFailed: [...latest.values()].filter((r) => r.result === "failed").map((r) => ({ route: r.route, error: r.error })),
    seconds: Math.round((Date.now() - t0) / 1000),
    secondsPerRouteMean: ok.length ? Math.round((ok.reduce((s, r) => s + r.seconds, 0) / ok.length) * 10) / 10 : null,
    lessonRoutes: notes.lessonCount,
    lessonsInCurriculumData: notes.lessonsInData,
    lessonsMissingFromSitemap: notes.lessonsMissingFromSitemap,
    routesAddedBeyondSitemap: notes.added,
    unlistedPagesSkipped: notes.skipped404,
    themeSwitch: [...new Set(ok.map((r) => r.themeSwitch))],
    countsPerKind,
    groupCountsPerKind,
    kindStatus: { contrast: "finding", overlap: "review", placeholder: "advisory" },
    knownFalse: { instances: findings.length - active.length, groups: falseGroups.map((g) => g.id) },
  };
  fs.writeFileSync(path.join(dir, "groups.json"), JSON.stringify(groups, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "groups-known-false.json"), JSON.stringify(falseGroups, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "groups.md"), groupsMarkdown([...groups, ...falseGroups], summary));
  fs.writeFileSync(path.join(dir, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
  console.log(
    `site-sweep: done in ${summary.seconds}s. ${summary.routesSwept} ok, ${summary.routesFailed.length} failed. Groups: ${JSON.stringify(groupCountsPerKind)}. See ${path.relative(
      process.cwd(),
      path.join(dir, "groups.md"),
    )}`,
  );
}

async function main() {
  const o = parseArgs(process.argv);
  if (o.selftest) {
    await waitForServer(o.base, o.wait);
    const { selftest } = require("./site-sweep/selftest.cjs");
    const passed = await selftest(o);
    process.exit(passed ? 0 : 1);
  }
  if (o.list) {
    const { routes, notes } = await buildRoutes(o);
    for (const r of routes) console.log(r);
    console.error(JSON.stringify({ routes: routes.length, ...notes }));
    process.exit(0);
  }
  await sweep(o);
  process.exit(0);
}
if (require.main === module)
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });

module.exports = { keyOf, gid, buildGroups, normMessage, buildRoutes, loadKnownFalse, applyKnownFalse, KNOWN_FALSE_FILE };
