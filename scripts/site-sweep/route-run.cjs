"use strict";

// Drives one route in headless Chromium: load, hydrate, scroll through, then
// measure overflow (390 px) and text contrast (both themes) in the page.
// The contrast pass opens every closed <details> first, so text inside
// collapsed sections is measured.

const sharp = require("sharp");
const { installSweep } = require("./in-page.cjs");

const DEV_OVERLAY_CSS =
  "nextjs-portal,[data-nextjs-toast],[data-nextjs-dialog-overlay],#__next-build-watcher,[data-next-badge-root]{display:none!important}";
// Everything that draws text becomes transparent, so a screenshot shows only
// what is behind the text. Gradient text loses its clipped background too.
const HIDE_TEXT_CSS = [
  "*,*::before,*::after{-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important;-webkit-text-stroke-color:transparent!important}",
  "*::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important}",
  "::marker{color:transparent!important}",
  "svg text,svg tspan,svg textPath{fill:transparent!important;stroke:transparent!important}",
  "[data-sweep-cliptext]{background-image:none!important}",
].join("\n");
const FLOAT_CSS = "[data-sweep-float],[data-sweep-float] *{visibility:hidden!important}";
// Scroll cues: the edge fade over a horizontally scrolling diagram is a hint
// that more lies beyond; the learner scrolls the content out from under it.
// Hidden for the whole contrast pass, in both screenshots.
const SCROLL_CUE_CSS = "[data-scroll-fade]{visibility:hidden!important}";
// A cell is "crossed" when the background under the run's ink differs this
// much (as a contrast ratio) from the background of the whole glyph cell:
// the text runs over a line, wire, arrowhead or another node.
const CROSSED = 1.4;

// Dev-only console output that says nothing about the page.
const NOISE =
  /Download the React DevTools|\[HMR\]|\[Fast Refresh\]|webpack-hmr|hot-update|__nextjs_original-stack-frame|_next\/static\/webpack|React DevTools|Failed to load resource/i;
const HYDRATION = /hydrat|did not match|server rendered HTML|Text content does not match|Expected server HTML|while hydrating/i;

const lin = (v) => {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const cratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const hex = (c) => "#" + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const frames = (page) =>
  page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))).catch(() => {});

async function settle(page, ms = 0) {
  await page.evaluate(async () => {
    try {
      await document.fonts.ready;
    } catch {}
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  if (ms) await page.waitForTimeout(ms);
}

async function soft(promise) {
  try {
    await promise;
    return true;
  } catch {
    return false;
  }
}

const noPlaceholders = () => !document.querySelector("[data-interactive-snapshot],[data-interactive-placeholder]");

async function scrollThrough(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const step = Math.max(200, Math.round(innerHeight * 0.8));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 400; y += step, n++) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(r));
      await wait(120);
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await wait(300);
  });
  await soft(page.waitForFunction(noPlaceholders, null, { timeout: 30000 }));
  await soft(page.waitForLoadState("networkidle", { timeout: 10000 }));
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle(page, 400);
}

// A local address: localhost, 127.0.0.1, [::1] or a *.localhost name.
function isLocalBase(base) {
  const h = new URL(base).hostname.replace(/^\[|\]$/g, "");
  return h === "localhost" || h === "127.0.0.1" || h === "::1" || h.endsWith(".localhost");
}
const isPrefetch = (req) => {
  const h = req.headers();
  return "next-router-prefetch" in h || "rsc" in h || /[?&]_rsc=/.test(req.url());
};
// Against a deployed site, abort Next.js prefetch and RSC requests of the
// base origin, so a page load costs one document request plus static assets.
async function blockPrefetch(ctx, base, sink) {
  const origin = new URL(base).origin;
  await ctx.route(
    (url) => url.origin === origin,
    (r) => {
      if (isPrefetch(r.request())) {
        sink.prefetchAborted = (sink.prefetchAborted || 0) + 1;
        return r.abort("aborted").catch(() => {});
      }
      return r.fallback().catch(() => {});
    },
  );
}

// Open a route in a fresh context, wait for hydration and lazy interactives.
async function openRoute(browser, base, route, width, opts, sink) {
  const height = width <= 480 ? 844 : 900;
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  sink.contexts.push(ctx);
  if (opts.blockPrefetch) await blockPrefetch(ctx, base, sink);
  await ctx.addInitScript(() => {
    try {
      if (!sessionStorage.getItem("__sweep_theme_set")) {
        localStorage.setItem("theme", "light");
        sessionStorage.setItem("__sweep_theme_set", "1");
      }
    } catch {}
  });
  const page = await ctx.newPage();
  const origin = new URL(base).origin;
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    if (NOISE.test(text)) return;
    // The sweep's own aborted prefetches, not a fault of the page.
    if (sink.prefetchAborted && /Failed to fetch RSC payload|_rsc=/.test(text)) return;
    sink.errors.push({ subtype: HYDRATION.test(text) ? "hydration" : "console", message: text.slice(0, 600), width });
  });
  page.on("pageerror", (e) => {
    const text = String(e && e.message ? e.message : e);
    sink.errors.push({ subtype: HYDRATION.test(text) ? "hydration" : "pageerror", message: text.slice(0, 600), width });
  });
  page.on("response", (r) => {
    const status = r.status();
    const url = r.url();
    if (status < 400 || NOISE.test(url)) return;
    if (r.request().resourceType() === "document" && url.replace(/\/$/, "") === (base + route).replace(/\/$/, "")) return;
    sink.errors.push({ subtype: "http", message: `${status} ${url.startsWith(origin) ? url.slice(origin.length) : url}`, width });
  });
  const response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: opts.navTimeout });
  const status = response ? response.status() : 0;
  if (status >= 400 || !response)
    sink.errors.push({ subtype: "http", message: `${status || "no response"} document ${route}`, width, document: true });
  await soft(page.waitForLoadState("load", { timeout: opts.navTimeout }));
  await soft(page.waitForLoadState("networkidle", { timeout: 20000 }));
  const hydrated = await soft(
    page.waitForFunction(() => Object.keys(document.body).some((k) => k.startsWith("__reactFiber$") || k.startsWith("__reactProps$")), null, {
      timeout: 45000,
    }),
  );
  await soft(page.waitForFunction(noPlaceholders, null, { timeout: 30000 }));
  await page.addStyleTag({ content: DEV_OVERLAY_CSS });
  await settle(page, 300);
  await scrollThrough(page);
  await page.evaluate(installSweep);
  return { page, ctx, status, hydrated };
}

async function setTheme(page, theme) {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  const ok = await page.evaluate(async (t) => {
    try {
      localStorage.setItem("theme", t);
    } catch {}
    window.dispatchEvent(new StorageEvent("storage", { key: "theme", newValue: t }));
    for (let i = 0; i < 60 && document.documentElement.getAttribute("data-theme") !== t; i++) await new Promise((r) => setTimeout(r, 50));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return document.documentElement.getAttribute("data-theme") === t;
  }, theme);
  await settle(page, 250);
  return ok;
}

async function rawShot(page, style) {
  const tag = style ? await page.addStyleTag({ content: style }) : null;
  try {
    await frames(page);
    const buf = await page.screenshot({ animations: "disabled", caret: "hide", timeout: 30000 });
    return await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  } finally {
    if (tag) await tag.evaluate((e) => e.remove()).catch(() => {});
  }
}

// Background under each glyph cell from pixels. Each line box is cut into
// cells about one character wide. Only the cell's ink counts: the pixels where
// the page with text differs from the page with text made transparent. The
// background is the per-channel median of the text-free pixels under that ink,
// so a badge, rule or icon elsewhere in the line box does not decide it. A run
// with no ink anywhere (text drawn in its background colour) falls back to the
// whole cell, so an invisible run is still reported.
// Ink of this run, not of a neighbour (a badge digit, another label) that
// shares the line box: an antialiased glyph pixel lies on the line from the
// background towards the run's colour, a = b + t (fg - b) with t > 0.
function ownInk(a, b, fg) {
  const d = [fg[0] - b[0], fg[1] - b[1], fg[2] - b[2]];
  const e = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dd = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
  if (dd < 1) return false;
  const t = (d[0] * e[0] + d[1] * e[1] + d[2] * e[2]) / dd;
  if (t < 0.15) return false;
  const res = Math.hypot(e[0] - t * d[0], e[1] - t * d[1], e[2] - t * d[2]);
  return res <= 40 + 0.15 * Math.sqrt(dd);
}
function samplePixels(p, hidden, actual) {
  const { width: W, height: H } = hidden.info;
  const at = (img, x, y) => {
    const k = 3 * (y * W + x);
    return [img.data[k], img.data[k + 1], img.data[k + 2]];
  };
  const cellW = Math.max(6, Math.round(p.size * 0.9));
  const med = (v) => v.sort((a, b) => a - b)[v.length >> 1];
  const cells = [];
  let inkCells = 0;
  for (const r of p.rects) {
    const x0 = Math.max(0, Math.round(r.x)),
      x1 = Math.min(W, Math.round(r.x + r.w));
    const y0 = Math.max(0, Math.round(r.y)),
      y1 = Math.min(H, Math.round(r.y + r.h));
    if (x1 - x0 < 1 || y1 - y0 < 1) continue;
    for (let cx = x0; cx < x1; cx += cellW) {
      const cx1 = Math.min(x1, cx + cellW);
      if (cx1 - cx < Math.min(3, x1 - x0)) continue;
      const all = [[], [], []],
        under = [[], [], []];
      let ink = null,
        inkRatio = 0;
      for (let y = y0; y < y1; y++)
        for (let x = cx; x < cx1; x++) {
          const b = at(hidden, x, y);
          for (let j = 0; j < 3; j++) all[j].push(b[j]);
          if (!actual) continue;
          const a = at(actual, x, y);
          if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) > 24 && (p.gradient || ownInk(a, b, p.fg))) {
            for (let j = 0; j < 3; j++) under[j].push(b[j]);
            const cr = cratio(lum(...a), lum(...b));
            if (cr > inkRatio) {
              inkRatio = cr;
              ink = a;
            }
          }
        }
      const hasInk = under[0].length >= 2;
      if (hasInk) inkCells++;
      cells.push({ bgAll: all.map(med), bgInk: hasInk ? under.map(med) : null, ink, inkRatio });
    }
  }
  // Two worst cells: "plain" judges each cell against its own background (for
  // a crossed cell, the whole cell's); "crossed" judges crossed cells against
  // what lies under the ink. A run that passes plain but fails crossed is an
  // overlap (a collision or a designed strike), not a colour failure.
  let worst = null,
    worstCrossed = null;
  for (const c of cells) {
    let cr, fg, bg;
    if (p.gradient) {
      if (!c.ink || c.inkRatio < 1.1) continue; // a space between words
      bg = c.bgInk || c.bgAll;
      cr = c.inkRatio;
      fg = c.ink;
    } else {
      if (inkCells && !c.bgInk) continue; // a space, or a cell with no glyph
      bg = c.bgInk || c.bgAll;
      fg = p.fg.map((v, j) => p.alpha * v + (1 - p.alpha) * bg[j]);
      cr = cratio(lum(...fg), lum(...bg));
    }
    const crossed = c.bgInk && cratio(lum(...c.bgInk), lum(...c.bgAll)) >= CROSSED;
    if (crossed) {
      if (!worstCrossed || cr < worstCrossed.ratio) worstCrossed = { ratio: cr, bg, fg };
      // Plain: the better of the two readings, so a crossed cell is a colour
      // failure only when the text fails both under its ink and on the cell.
      const fgAll = p.gradient ? c.ink : p.fg.map((v, j) => p.alpha * v + (1 - p.alpha) * c.bgAll[j]);
      const crAll = cratio(lum(...fgAll), lum(...c.bgAll));
      if (crAll > cr) {
        cr = crAll;
        bg = c.bgAll;
        fg = fgAll;
      }
    }
    if (!worst || cr < worst.ratio) worst = { ratio: cr, bg, fg, ink: inkCells > 0 };
  }
  if (worst && worstCrossed && worst.ratio >= p.required && worstCrossed.ratio < p.required)
    return { ...worstCrossed, ink: worst.ink, overlap: { ratio: worst.ratio, bg: worst.bg } };
  return worst;
}

async function crop(page, rect, file, { fullPage = false } = {}) {
  const m = 40;
  const size = fullPage
    ? await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }))
    : page.viewportSize() && { w: page.viewportSize().width, h: page.viewportSize().height };
  const x = Math.max(0, Math.floor(rect.x - m)),
    y = Math.max(0, Math.floor(rect.y - m));
  const w = Math.min(size.w - x, Math.ceil(rect.width + 2 * m), 1600);
  const h = Math.min(size.h - y, Math.ceil(rect.height + 2 * m), 900);
  if (w < 4 || h < 4) return false;
  await page.screenshot({ path: file, clip: { x, y, width: w, height: h }, fullPage, animations: "disabled", caret: "hide", timeout: 30000 });
  return true;
}

// Contrast of every visible run at this width and theme. Scrolls a viewport
// at a time: elementsFromPoint only answers for points inside the viewport.
// Every closed <details> on the page is opened first (and left open), so text
// inside collapsed sections is measured too.
async function contrastPass(page, { theme, width, root, onFinding }) {
  const openedDetails = await page.evaluate(() => {
    let n = 0;
    document.querySelectorAll("details:not([open])").forEach((d) => {
      d.open = true;
      n++;
    });
    return n;
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle(page, 100);
  const info = await page.evaluate((o) => window.__sweep.collectTexts(o), { root });
  const stats = { runs: info.count, measured: 0, pixels: 0, unreached: 0, hidden: 0, failures: 0, skipped: info.skipped, openedDetails };
  const H = page.viewportSize().height;
  const stepPx = H - 80;
  let floatTag = null;
  const cueTag = await page.addStyleTag({ content: SCROLL_CUE_CSS });
  try {
    for (let y = 0, n = 0; n < 600; n++, y += stepPx) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await frames(page);
      if (n === 1 && !root) {
        await page.evaluate(() => window.__sweep.markFloats(true));
        floatTag = await page.addStyleTag({ content: FLOAT_CSS });
        await frames(page);
      }
      const res = await page.evaluate((o) => window.__sweep.measureStep(o), { theme });
      stats.measured += res.measured;
      stats.unreached += res.unreached;
      stats.hidden += res.hidden;
      const failures = res.failures;
      if (res.pixels.length) {
        stats.pixels += res.pixels.length;
        await page.evaluate(() => window.__sweep.markClipText());
        const actual = await rawShot(page, null);
        const hidden = await rawShot(page, HIDE_TEXT_CSS);
        const failed = [];
        for (const p of res.pixels) {
          const w = samplePixels(p, hidden, actual);
          if (!w) continue;
          if (w.ratio < p.required)
            failed.push({ ...p, ratio: w.ratio, bg: w.bg, fgPixel: p.gradient ? w.fg : null, fgFinal: p.gradient ? null : w.fg, overlap: w.overlap || null });
        }
        if (failed.length) {
          const described = await page.evaluate(([list, t]) => window.__sweep.describePixels(list, t), [failed, theme]);
          failures.push(...described);
        }
      }
      for (const f of failures) {
        stats.failures++;
        await onFinding(f, page);
      }
      const done = await page.evaluate(
        ([yy, h]) => yy + h >= document.documentElement.scrollHeight - 1 || window.scrollY + h >= document.documentElement.scrollHeight - 1,
        [y, H],
      );
      if (done || root) break;
    }
    const fin = await page.evaluate((o) => window.__sweep.measureStep(o), { theme, final: true });
    stats.unreached += fin.unreached;
    stats.hidden += fin.hidden;
    for (const f of fin.failures) {
      stats.failures++;
      await onFinding(f, page);
    }
  } finally {
    await cueTag.evaluate((e) => e.remove()).catch(() => {});
    if (floatTag) await floatTag.evaluate((e) => e.remove()).catch(() => {});
    await page.evaluate(() => window.__sweep.markFloats(false)).catch(() => {});
    await page.evaluate(() => window.scrollTo(0, 0)).catch(() => {});
  }
  return stats;
}

async function overflowPass(page, { root } = {}) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await settle(page, 100);
  return page.evaluate((o) => window.__sweep.overflow(o), { root });
}

// One route: 390 px (overflow, contrast light and dark) and 1280 px
// (contrast light and dark). `hooks.record(instance, page, cropInfo)` gets
// every instance and may take a crop while the page is in that state.
async function runRoute(browser, base, route, opts, hooks, sink) {
  const out = { route, status: null, hydrated: true, themeSwitch: "in-page", stats: {} };
  for (const width of opts.widths) {
    const { page, ctx, status, hydrated } = await openRoute(browser, base, route, width, opts, sink);
    out.status = out.status || status;
    out.hydrated = out.hydrated && hydrated;
    try {
      if (width === opts.overflowWidth && opts.kinds.overflow) {
        const o = await overflowPass(page);
        out.stats.pageScroll = o.pageScroll;
        out.stats.viewportHides = o.viewportHides;
        for (const inst of o.instances) {
          await hooks.record({ ...inst, theme: "light", width }, page, { fullPage: true, rect: inst.clipper ? union(inst.rect, inst.clipper.rect) : inst.rect });
        }
      }
      if (opts.kinds.contrast) {
        for (const theme of opts.themes) {
          if (theme !== "light") {
            let ok = !opts.reloadTheme && (await setTheme(page, theme));
            if (!ok) {
              // Fallback: reload with the stored choice.
              out.themeSwitch = opts.reloadTheme ? "reload" : "reload (in-page switch failed)";
              await page.evaluate((t) => localStorage.setItem("theme", t), theme);
              await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
              await page.reload({ waitUntil: "domcontentloaded", timeout: opts.navTimeout });
              await soft(page.waitForLoadState("networkidle", { timeout: 20000 }));
              await soft(page.waitForFunction(noPlaceholders, null, { timeout: 30000 }));
              await page.addStyleTag({ content: DEV_OVERLAY_CSS });
              await scrollThrough(page);
              await page.evaluate(installSweep);
              const now = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
              if (now !== theme) throw new Error(`theme ${theme} did not apply (data-theme=${now})`);
            }
          }
          const s = await contrastPass(page, {
            theme,
            width,
            onFinding: (f, p) => hooks.record({ ...f, kind: f.kind || "contrast", theme, width }, p, { fullPage: false, rect: f.viewRect }),
          });
          out.stats[`contrast-${width}-${theme}`] = s;
        }
      }
    } finally {
      await ctx.close().catch(() => {});
    }
  }
  return out;
}
function union(a, b) {
  const x = Math.min(a.x, b.x),
    y = Math.min(a.y, b.y);
  return { x, y, width: Math.max(a.x + a.width, b.x + b.width) - x, height: Math.max(a.y + a.height, b.y + b.height) - y };
}

module.exports = { runRoute, openRoute, isLocalBase, contrastPass, overflowPass, setTheme, crop, settle, hex, lum, cratio };
