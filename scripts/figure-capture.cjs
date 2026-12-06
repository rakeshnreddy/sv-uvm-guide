#!/usr/bin/env node
"use strict";
/*
 * capture.cjs: the one capture tool for a lesson's visuals (figure redesign).
 *
 * Loads the lesson page ONCE per width and theme, finds every visual the same
 * way the figure gate does (scripts/figure-gates/browser.cjs: its inventory()
 * is read from that file at run time, and reconcile() is imported), and takes
 * the requested visuals from that one load. Each visual gets the same id the
 * gate's --only accepts: <component or figure tag>@<line in the current MDX>,
 * e.g. QueueOperationLab@457, figure@20, svg@989, SequenceDiagram@542.
 *
 * Run from the root of the checkout you want to measure (it loads playwright,
 * sharp and the gate modules from there, and reads the lesson MDX from there).
 * The page under --url must serve that same checkout, or the ids will be off.
 *
 * Outputs in --out:
 *   <id>--<width>-<theme>--<state>.png    the element at device scale 2
 *   sheet--<id>.png                       default state, every width x theme
 *   sheet--<id>--states-<n>.png           (with --states all) the states at
 *                                         the sheet width, both themes
 *   compare--<id>--<theme>.png            (with --compare DIR) before | after
 *   index.json                            what was captured, and any errors
 * Every sheet is kept under 2000 px on its long side.
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const USAGE = `usage: node capture.cjs --url URL --route ROUTE --out DIR [options]

  --url URL          site origin, e.g. http://127.0.0.1:3210
  --route ROUTE      lesson route, e.g. /curriculum/T1_Foundational/F2B_Dynamic_Structures/index
  --out DIR          output folder (created)
  --only ID          a visual id (Name@line), a component or tag name (all its
                     instances), or @line. Repeatable, or comma separated.
                     Default: every visual of the lesson.
  --widths LIST      default 390,768,1280,1440
  --themes LIST      default dark,light
  --states MODE      "default" (default) or "all": also operate each control a
                     reader would use (predict, reveal, step, tab, variant,
                     select option, disclosure) inside each interactive, in
                     document order, and capture after each one
  --max-states N     cap on operated states per interactive (default 10)
  --sheet-width W    width whose states go on the states sheets (default 1280,
                     or the widest captured)
  --lesson FILE      lesson MDX (default: content/curriculum/<route>.mdx)
  --repo DIR         checkout root (default: current folder)
  --compare DIR      an earlier capture folder (with index.json): also write
                     before|after sheets, pairing visuals by kind and order
                     (component name + nth instance), so line shifts are fine
  --sheets-only      do not open a browser: rebuild the sheets (and compare
                     sheets) from --out/index.json
  --list             print the visual ids of the lesson and exit
  -h, --help         this text

Skipped controls (never clicked): reset, start over, restore, undo, clear,
remove, delete, add step, add row, copy, random, shuffle, seed, back, previous, close, share, download,
and text or number fields. Step-like buttons (step, next, run, play) are
pressed up to 3 times. The same sequence runs at every width and theme.`;

// ---------------------------------------------------------------- arguments
function parse(argv) {
  const o = { only: [], widths: [390, 768, 1280, 1440], themes: ["dark", "light"], states: "default", maxStates: 10 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const [flag, inline] = a.includes("=") && a.startsWith("--") ? a.split(/=(.*)/s) : [a, undefined];
    const val = () => { const v = inline !== undefined ? inline : argv[++i]; if (v === undefined) die(`${flag} needs a value`); return v; };
    switch (flag) {
      case "-h": case "--help": console.log(USAGE); process.exit(0); break;
      case "--url": o.url = new URL(val()).origin; break;
      case "--route": o.route = val(); break;
      case "--out": o.out = path.resolve(val()); break;
      case "--only": o.only.push(...val().split(",").map((s) => s.trim()).filter(Boolean)); break;
      case "--widths": o.widths = val().split(",").map(Number); break;
      case "--themes": o.themes = val().split(","); break;
      case "--states": o.states = val(); break;
      case "--max-states": o.maxStates = Number(val()); break;
      case "--sheet-width": o.sheetWidth = Number(val()); break;
      case "--lesson": o.lesson = val(); break;
      case "--repo": o.repo = path.resolve(val()); break;
      case "--compare": o.compare = path.resolve(val()); break;
      case "--sheets-only": o.sheetsOnly = true; break;
      case "--list": o.list = true; break;
      default: die(`unknown option ${a}`);
    }
  }
  if (!["default", "all"].includes(o.states)) die("--states is default or all");
  if (o.widths.some((w) => !(w > 0))) die("bad --widths");
  if (o.themes.some((t) => !["dark", "light"].includes(t))) die("bad --themes");
  if (!o.sheetsOnly && !o.list && (!o.url || !o.route || !o.out)) die("--url, --route and --out are required");
  if (o.sheetsOnly && !o.out) die("--sheets-only needs --out");
  return o;
}
function die(msg) { console.error(msg + "\n\n" + USAGE); process.exit(2); }

const opts = parse(process.argv.slice(2));
const repo = opts.repo || process.cwd();
process.chdir(repo); // the gate modules read paths relative to the checkout
const need = (m) => require(require.resolve(m, { paths: [repo] }));
const sharp = need("sharp");

const routeOf = (r) => (r || "").replace(/^https?:\/\/[^/]+/, "").replace(/^\/?(curriculum\/)?/, "").replace(/\/$/, "");
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "x";
const fileId = (id) => id.replace(/[^A-Za-z0-9@._-]+/g, "_");

// ----------------------------------------------------------- source visuals
async function sourceVisuals(lessonFile) {
  const { inspectSource, loadEmbeds } = require(path.join(repo, "scripts/figure-gates/source.cjs"));
  const src = await inspectSource(fs.readFileSync(lessonFile, "utf8"), loadEmbeds());
  const seen = new Map();
  return src.visuals.map((v, index) => {
    const tag = v.tag || v.key;
    const n = seen.get(v.key) || 0;
    seen.set(v.key, n + 1);
    return { index, id: `${tag}@${v.line}`, tag, key: v.key, name: v.name, kind: v.kind, line: v.line, ordinal: `${v.key}#${n}`, visual: v };
  });
}
function select(visuals, only) {
  if (!only.length) return visuals;
  const picked = new Set();
  for (const q of only) {
    const at = q.match(/^(.*)@(\d+)$/);
    const name = at ? at[1] : q;
    const hits = visuals.filter((v) => (!name || v.id === q || v.tag === name || v.key === name || v.name === name) && (!at || v.line === Number(at[2])));
    if (!hits.length) die(`--only ${q}: no visual matches. Ids: ${visuals.map((v) => v.id).join(", ")}`);
    hits.forEach((v) => picked.add(v.index));
  }
  return visuals.filter((v) => picked.has(v.index));
}

// ------------------------------------------------------------------- browser
const inventorySource = () => {
  const text = fs.readFileSync(path.join(repo, "scripts/figure-gates/browser.cjs"), "utf8");
  const m = text.match(/\nfunction inventory\(\) \{[\s\S]*?\n\}\n/);
  if (!m) throw Error("Could not read inventory() from scripts/figure-gates/browser.cjs");
  return "(" + m[0].trim().replace(/^function inventory/, "function") + ")()";
};

// In page: the element that has a box (slots are display:contents).
function markTarget(el) {
  let e = el;
  while (e && getComputedStyle(e).display === "contents" && e.firstElementChild) e = e.firstElementChild;
  let r = e.getBoundingClientRect();
  if (r.height < 1 || r.width < 1) {
    const child = [...el.querySelectorAll("*")].find((c) => { const b = c.getBoundingClientRect(); return b.height > 0 && b.width > 0 && getComputedStyle(c).display !== "contents"; });
    if (child) e = child;
  }
  document.querySelectorAll("[data-cap-target]").forEach((n) => n.removeAttribute("data-cap-target"));
  e.setAttribute("data-cap-target", "");
  r = e.getBoundingClientRect();
  return { width: Math.round(r.width), height: Math.round(r.height) };
}

// In page: the controls a reader would use inside one interactive.
function listControls(root) {
  const SKIP = /\b(reset|start over|restart|restore|undo|clear|remove|delete|add step|add row|copy|random|randomi[sz]e|shuffle|re-?seed|seed|back|previous|prev|close|share|download|print|full ?screen)\b/i;
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
  const visible = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const out = [];
  const groups = new Set();
  const all = [...root.querySelectorAll("button, [role=tab], [role=radio], input[type=radio], input[type=checkbox], select, summary")];
  all.forEach((e, n) => {
    if (!visible(e) || e.disabled || e.getAttribute("aria-disabled") === "true") return;
    if (e.closest("a[href]")) return;
    const label = norm(e.getAttribute("aria-label") || (e.labels && e.labels[0] && e.labels[0].innerText) || e.closest("label")?.innerText || e.innerText || e.value || e.title);
    if (SKIP.test(label)) return;
    if (e.matches("select")) {
      [...e.options].forEach((o, k) => {
        if (o.disabled || k === e.selectedIndex) return;
        out.push({ n, kind: "select", label: norm(o.textContent), sig: `select:${n}:${o.value}`, value: o.value });
      });
      return;
    }
    if (e.matches("input[type=radio], [role=radio]")) {
      const group = e.name || e.closest("[role=radiogroup]")?.getAttribute("aria-label") || e.closest("fieldset")?.innerText?.slice(0, 40) || "radios";
      if (groups.has(group)) return;
      groups.add(group);
      const checked = e.matches("input") ? !!root.querySelector(`input[type=radio][name="${CSS.escape(e.name)}"]:checked`) : false;
      if (checked) return;
      out.push({ n, kind: "radio", label, sig: `radio:${group}` });
      return;
    }
    if (e.matches("summary")) { out.push({ n, kind: "summary", label, sig: `summary:${label}`, open: !!e.parentElement?.open }); return; }
    const tab = e.matches("[role=tab]");
    if (tab && e.getAttribute("aria-selected") === "true") return;
    const pressed = e.getAttribute("aria-pressed") === "true" || e.getAttribute("aria-checked") === "true";
    if (pressed) return;
    out.push({ n, kind: tab ? "tab" : e.matches("input") ? "checkbox" : "button", label, sig: `${tab ? "tab" : "btn"}:${label}`, step: /^(step|next|run|play|advance|▶|→|›)/i.test(label) });
  });
  return out;
}
function tagControl(root, n) {
  document.querySelectorAll("[data-cap-ctl]").forEach((e) => e.removeAttribute("data-cap-ctl"));
  const all = [...root.querySelectorAll("button, [role=tab], [role=radio], input[type=radio], input[type=checkbox], select, summary")];
  const e = all[n];
  if (e) e.setAttribute("data-cap-ctl", "");
  return !!e;
}

async function settle(page, ms = 250) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  await page.waitForTimeout(ms);
}

const OVERLAY_STYLE = "[data-cap-overlay]{visibility:hidden!important}";
async function shoot(page, file) {
  const target = page.locator("[data-cap-target]");
  let buf;
  try {
    buf = await target.screenshot({ animations: "disabled", style: OVERLAY_STYLE, timeout: 30000 });
  } catch (error) {
    if (error.name !== "TimeoutError") throw error;
    const clip = await target.evaluate((e) => { const r = e.getBoundingClientRect(); const x = Math.max(0, Math.floor(r.left + scrollX)); const y = Math.max(0, Math.floor(r.top + scrollY)); return { x, y, width: Math.ceil(r.right + scrollX) - x, height: Math.ceil(r.bottom + scrollY) - y }; });
    buf = await page.screenshot({ clip, fullPage: true, animations: "disabled", style: OVERLAY_STYLE, timeout: 90000 });
  }
  const png = await sharp(buf).png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
  fs.writeFileSync(file, png);
  const meta = await sharp(png).metadata();
  return { pxWidth: meta.width, pxHeight: meta.height };
}

async function openPage(browser, width, theme) {
  for (let attempt = 1; ; attempt++) {
    const ctx = await browser.newContext({ viewport: { width, height: 1000 }, deviceScaleFactor: 2, colorScheme: theme, reducedMotion: "reduce" });
    await ctx.addInitScript((t) => { try { localStorage.setItem("theme", t); } catch {} }, theme);
    const page = await ctx.newPage();
    try {
      const res = await page.goto(opts.url + "/curriculum/" + routeOf(opts.route), { waitUntil: "networkidle", timeout: 300000 });
      if (!res || !res.ok()) throw Error("HTTP " + (res && res.status()));
      await page.locator("[data-lesson-article]").waitFor({ timeout: 300000 });
      return { ctx, page };
    } catch (error) {
      await ctx.close();
      if (attempt >= 2) throw error;
      console.log(`  page load failed (${String(error.message).split("\n")[0]}); retrying once`);
    }
  }
}

async function captureView(browser, width, theme, picked, sourceAll, index) {
  const { ctx, page } = await openPage(browser, width, theme);
  const errors = [];
  try {
    const rendered = await page.locator("html").getAttribute("data-theme");
    if (rendered !== theme) errors.push(`rendered theme is ${rendered}, wanted ${theme}`);
    // Open lesson disclosures that hold visuals; leave each interactive's own alone.
    await page.evaluate(() => {
      for (const d of document.querySelectorAll("[data-lesson-article] details"))
        if (!d.closest("[data-mdx-interactive]")) d.open = true;
    });
    // Scroll the lesson once so every lazy interactive mounts, then wait for them.
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.documentElement.scrollHeight; y += Math.max(1, innerHeight - 60)) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo(0, 0);
    });
    await page.waitForFunction(() => !document.querySelector("[data-interactive-snapshot],[data-interactive-placeholder]"), null, { timeout: 120000 })
      .catch(() => errors.push("some interactive still showed a placeholder or snapshot after 120 s"));
    await settle(page, 500);
    const dom = await page.evaluate(inventorySource());
    const { reconcile } = require(path.join(repo, "scripts/figure-gates/browser.cjs"));
    const rows = reconcile(sourceAll.map((v) => v.visual), dom);
    // Sticky and fixed chrome (the "On this page" bar, header, progress) is hidden in every crop.
    await page.evaluate(() => {
      for (const e of document.querySelectorAll("body *")) {
        if (e.closest("[data-gate-item]") || e.querySelector("[data-lesson-article]")) continue;
        if (["sticky", "fixed"].includes(getComputedStyle(e).position)) e.setAttribute("data-cap-overlay", "");
      }
    });
    for (const v of picked) {
      const entry = index.visuals[v.id];
      const row = rows[v.index];
      if (!row || row.domIndex == null) { entry.errors.push(`${width} ${theme}: no rendered instance (${row?.reason || "not found"})`); continue; }
      const item = page.locator(`[data-gate-item="${row.domIndex}"]`);
      const shotAs = async (state, label) => {
        const size = await item.evaluate(markTarget);
        await page.locator("[data-cap-target]").evaluate((e) => e.scrollIntoView({ block: "center" }));
        await settle(page, 150);
        const file = `${fileId(v.id)}--${width}-${theme}--${state}.png`;
        const px = await shoot(page, path.join(opts.out, file));
        entry.captures.push({ width, theme, state, label, file, renderedTheme: rendered, cssWidth: size.width, cssHeight: size.height, ...px });
      };
      try {
        await item.evaluate((e) => {
          let t = e;
          while (t && getComputedStyle(t).display === "contents" && t.firstElementChild) t = t.firstElementChild;
          (t || e).scrollIntoView({ block: "center" });
        });
        await page.waitForFunction((e) => e && !e.querySelector("[data-interactive-placeholder],[data-interactive-snapshot]"), await item.elementHandle(), { timeout: 60000 })
          .catch(() => entry.errors.push(`${width} ${theme}: still a placeholder after 60 s`));
        await settle(page, 400);
        await shotAs("default", "default");
        if (opts.states !== "all" || v.kind !== "interactive") continue;
        const counts = new Map();
        let n = 0;
        for (let guard = 0; n < opts.maxStates && guard < opts.maxStates * 3; guard++) {
          const list = await item.evaluate(listControls);
          const next = list.find((c) => (counts.get(c.sig) || 0) < (c.step ? 3 : 1));
          if (!next) break;
          counts.set(next.sig, (counts.get(next.sig) || 0) + 1);
          if (!(await item.evaluate(tagControl, next.n))) continue;
          const ctl = page.locator("[data-cap-ctl]");
          try {
            if (next.kind === "select") await ctl.selectOption(next.value, { timeout: 4000 });
            else await ctl.click({ timeout: 4000 });
          } catch {
            const ok = await ctl.evaluate((e, value) => {
              if (e.disabled) return false;
              if (e.matches("select")) { e.value = value; e.dispatchEvent(new Event("change", { bubbles: true })); } else e.click();
              return true;
            }, next.value).catch(() => false);
            if (!ok) { entry.errors.push(`${width} ${theme}: could not operate "${next.label}"`); continue; }
          }
          await settle(page, 400);
          n++;
          const verb = next.kind === "select" ? "choose" : next.kind === "radio" ? "pick" : next.kind === "summary" ? (next.open ? "close" : "open") : "press";
          const times = counts.get(next.sig) > 1 ? ` (${counts.get(next.sig)})` : "";
          await shotAs(`s${String(n).padStart(2, "0")}-${slug(next.label)}`, `${verb} "${next.label}"${times}`);
        }
      } catch (error) {
        entry.errors.push(`${width} ${theme}: ${String(error.message).split("\n")[0]}`);
      }
    }
  } finally {
    await ctx.close();
  }
  return errors;
}

// -------------------------------------------------------------------- sheets
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LIMIT = 1990;
// cells: rows of { file, label } (file may be null). Each image is shown at CSS
// size (device px / 2), shrunk to fit its column, then the sheet is scaled to fit LIMIT.
async function sheet(out, title, rows, colWidth, dir) {
  const LABEL = 26, PAD = 12, HEAD = 34;
  const cols = Math.max(...rows.map((r) => r.length));
  const sizes = await Promise.all(rows.map((r) => Promise.all(r.map(async (c) => {
    if (!c.file || !fs.existsSync(path.join(dir, c.file))) return null;
    const m = await sharp(path.join(dir, c.file)).metadata();
    const w = m.width / 2, h = m.height / 2, k = Math.min(1, colWidth / w);
    return { w: w * k, h: h * k };
  }))));
  const rowH = sizes.map((r) => Math.max(40, ...r.map((s) => (s ? s.h : 40))));
  const W = PAD + cols * (colWidth + PAD);
  const H = HEAD + rowH.reduce((a, h) => a + LABEL + h + PAD, 0) + PAD;
  const f = Math.min(1, LIMIT / Math.max(W, H));
  const S = (x) => Math.max(1, Math.round(x * f));
  const layers = [];
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S(W)}" height="${S(H)}"><rect width="100%" height="100%" fill="#6b7280"/>` +
    `<text x="${S(PAD)}" y="${S(HEAD - 10)}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(11, S(18))}" fill="#ffffff" font-weight="bold">${esc(title)}</text>`;
  let y = HEAD;
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      const x = PAD + c * (colWidth + PAD);
      svg += `<text x="${S(x)}" y="${S(y + LABEL - 8)}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(10, S(15))}" fill="#ffffff">${esc(rows[r][c].label)}</text>`;
      const s = sizes[r][c];
      if (!s) { svg += `<text x="${S(x)}" y="${S(y + LABEL + 24)}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(10, S(14))}" fill="#fde68a">not captured</text>`; continue; }
      const input = await sharp(path.join(dir, rows[r][c].file)).resize(S(s.w), S(s.h), { fit: "fill" }).png().toBuffer();
      layers.push({ input, left: S(x), top: S(y + LABEL) });
    }
    y += LABEL + rowH[r] + PAD;
  }
  svg += "</svg>";
  await sharp(Buffer.from(svg)).composite(layers).png({ compressionLevel: 9 }).toFile(out);
  return path.basename(out);
}

async function buildSheets(index, dir) {
  const W = [...new Set(index.widths)], T = [...new Set(index.themes)];
  for (const v of Object.values(index.visuals)) {
    v.sheets = [];
    const find = (w, t, s) => v.captures.find((c) => c.width === w && c.theme === t && c.state === s);
    if (!v.captures.length) continue;
    const rows = W.map((w) => T.map((t) => ({ file: find(w, t, "default")?.file, label: `${w} px, ${t}, default` })));
    v.sheets.push(await sheet(path.join(dir, `sheet--${fileId(v.id)}.png`), `${v.id}  (${String(v.name).length > 90 ? String(v.name).slice(0, 89) + "…" : v.name})`, rows, 900, dir));
    const states = [...new Set(v.captures.filter((c) => c.state !== "default").map((c) => c.state))];
    if (states.length) {
      const sw = W.includes(index.sheetWidth) ? index.sheetWidth : Math.max(...W);
      const all = ["default", ...states];
      for (let p = 0; p * 3 < all.length; p++) {
        const part = all.slice(p * 3, p * 3 + 3);
        const rows2 = part.map((s) => T.map((t) => { const c = find(sw, t, s); return { file: c?.file, label: `${s === "default" ? "default" : c?.label || s}, ${t}` }; }));
        v.sheets.push(await sheet(path.join(dir, `sheet--${fileId(v.id)}--states-${p + 1}.png`), `${v.id} states at ${sw} px (${p + 1}/${Math.ceil(all.length / 3)})`, rows2, 900, dir));
      }
    }
  }
}

async function buildCompare(index, dir, beforeDir) {
  const before = JSON.parse(fs.readFileSync(path.join(beforeDir, "index.json"), "utf8"));
  const byOrdinal = new Map(Object.values(before.visuals).map((v) => [v.ordinal, v]));
  // Copy nothing: the sheet reads the before images from their own folder.
  for (const v of Object.values(index.visuals)) {
    const b = byOrdinal.get(v.ordinal);
    v.compare = [];
    if (!b) { v.errors.push(`compare: no visual ${v.ordinal} in ${beforeDir}`); continue; }
    for (const t of index.themes) {
      const rows = index.widths.map((w) => {
        const bc = b.captures.find((c) => c.width === w && c.theme === t && c.state === "default");
        const ac = v.captures.find((c) => c.width === w && c.theme === t && c.state === "default");
        return [
          { file: bc ? path.relative(dir, path.join(beforeDir, bc.file)) : null, label: `before ${b.id}, ${w} px` },
          { file: ac?.file, label: `after ${v.id}, ${w} px` },
        ];
      });
      v.compare.push(await sheet(path.join(dir, `compare--${fileId(v.id)}--${t}.png`), `${v.id}, ${t}: before | after`, rows, 900, dir));
    }
  }
}

// ---------------------------------------------------------------------- main
(async () => {
  const lessonFile = opts.lesson || (opts.route ? path.join("content/curriculum", routeOf(opts.route) + ".mdx") : null);
  if (opts.list) {
    if (!lessonFile) die("--list needs --route or --lesson");
    for (const v of await sourceVisuals(lessonFile)) console.log(`${v.id}\t${v.kind}\t${v.name}`);
    return;
  }
  fs.mkdirSync(opts.out, { recursive: true });
  const indexFile = path.join(opts.out, "index.json");
  if (opts.sheetsOnly) {
    const index = JSON.parse(fs.readFileSync(indexFile, "utf8"));
    if (opts.sheetWidth) index.sheetWidth = opts.sheetWidth;
    await buildSheets(index, opts.out);
    if (opts.compare) await buildCompare(index, opts.out, opts.compare);
    fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
    console.log("sheets rebuilt in " + opts.out);
    return;
  }
  const free = Number(execFileSync("df", ["-k", opts.out]).toString().trim().split("\n").pop().split(/\s+/)[3]) * 1024;
  if (free < 700e6) die(`only ${(free / 1e9).toFixed(2)} GB free on the output disk; stopping before it fills`);
  const all = await sourceVisuals(lessonFile);
  const picked = select(all, opts.only);
  let head = null;
  try { head = execFileSync("git", ["rev-parse", "HEAD"], { cwd: repo }).toString().trim(); } catch {}
  const index = {
    url: opts.url, route: "/curriculum/" + routeOf(opts.route), lesson: lessonFile, repo, head, when: new Date().toISOString(),
    widths: opts.widths, themes: opts.themes, states: opts.states, maxStates: opts.maxStates,
    sheetWidth: opts.sheetWidth || (opts.widths.includes(1280) ? 1280 : Math.max(...opts.widths)),
    pageErrors: [],
    visuals: Object.fromEntries(picked.map((v) => [v.id, { id: v.id, tag: v.tag, key: v.key, name: v.name, kind: v.kind, line: v.line, ordinal: v.ordinal, captures: [], errors: [] }])),
  };
  const { chromium } = need("playwright");
  const browser = await chromium.launch();
  try {
    for (const width of opts.widths) for (const theme of opts.themes) {
      const t0 = Date.now();
      try {
        const errs = await captureView(browser, width, theme, picked, all, index);
        index.pageErrors.push(...errs.map((e) => `${width} ${theme}: ${e}`));
      } catch (error) {
        index.pageErrors.push(`${width} ${theme}: ${String(error.message).split("\n")[0]}`);
      }
      console.log(`${width} ${theme}: ${Math.round((Date.now() - t0) / 1000)} s`);
      fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
    }
  } finally {
    await browser.close();
  }
  await buildSheets(index, opts.out);
  if (opts.compare) await buildCompare(index, opts.out, opts.compare);
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 1));
  const shots = Object.values(index.visuals).reduce((a, v) => a + v.captures.length, 0);
  const errs = Object.values(index.visuals).flatMap((v) => v.errors.map((e) => `${v.id} ${e}`)).concat(index.pageErrors);
  console.log(`${picked.length} visuals, ${shots} captures, ${errs.length} errors; ${indexFile}`);
  for (const e of errs) console.log("ERROR " + e);
  process.exitCode = errs.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(2); });
