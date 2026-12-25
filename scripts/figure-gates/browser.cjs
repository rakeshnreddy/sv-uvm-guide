"use strict";

const { chromium } = require("playwright");
const path = require("node:path");
const fs = require("node:fs");
const { literalColours } = require("./source.cjs");
const { measure, collectRegions } = require("./pixels.cjs");
const { allWidths, auditVisual, captureArtwork, recordLooks, visualScreenshot } = require("./audit.cjs");
const { narrowTwoColumn } = require("./recap.cjs");
const { slow } = require("./slow.cjs");

const article = "[data-lesson-article]";
async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) =>
      requestAnimationFrame(() => requestAnimationFrame(r)),
    );
  });
}
// The lesson's <details> that React has not hydrated yet. React puts a
// __reactFiber key on each element it owns.
function unhydratedDetails(selector) {
  const details = [...document.querySelectorAll(selector)];
  return {
    total: details.length,
    waiting: details.filter((el) => !Object.keys(el).some((key) => key.startsWith("__reactFiber"))).length,
  };
}
// Opening a <details> before React hydrates it makes React log "Extra
// attributes from the server: open", which G10 would count as a page error.
// Wait for hydration first. After the limit, go on and return a note.
async function waitForHydratedDetails(page, limit = 30000) {
  const selector = article + " details";
  const deadline = Date.now() + limit;
  for (;;) {
    const { total, waiting } = await page.evaluate(unhydratedDetails, selector);
    if (!waiting) return null;
    if (Date.now() >= deadline)
      return `${waiting} of ${total} details elements not hydrated after ${limit / 1000} s; opened anyway, so G10 may show a React warning about "open"`;
    await new Promise((r) => setTimeout(r, 100));
  }
}
async function openDetails(page) {
  await page.locator(article + " details").evaluateAll((nodes) =>
    nodes.forEach((el) => {
      el.open = true;
    }),
  );
  await settle(page);
}

// One entry per embed and per independent drawing. Inner SVG glyphs are parts
// of their containing figure. Only UI icons and code samples are ignored.
function inventory() {
  const root = document.querySelector("[data-lesson-article]");
  const candidates = root.querySelectorAll(
    "[data-mdx-interactive], figure, svg, img, picture, canvas, video, object, iframe, [role=img]",
  );
  const found = [];
  for (const e of candidates) {
    if (e.closest("pre,code") || found.some((row) => row.element.contains(e)))
      continue;
    if (
      e.matches("svg") &&
      (e.matches(".lucide, .recharts-surface[aria-hidden=true]") ||
        (e.closest("a,button") &&
          !e.hasAttribute("viewBox") &&
          !e.hasAttribute("role")))
    )
      continue;
    const slot = e.getAttribute("data-mdx-interactive");
    const diagram = e.getAttribute("data-diagram");
    const drawing = e.matches("svg") || !!e.querySelector("svg:not(.lucide)");
    const key = slot || diagram || (drawing ? "drawing" : "picture");
    const tokens =
      '[class*="-fig-"],[class~="fig-well"],[class~="fig-solid"],[style*="--fig-"]';
    const stage =
      ".fig-stage, .fig-well, [class*='--fig-well'], [style*='--fig-well']";
    // A new kit diagram nested in an old interactive does not restyle its
    // containing instrument. Inspect the actual mounted component frame.
    // Step through what draws nothing of its own: display: contents, and a
    // bare wrapper (no class, no style, one element child), such as the
    // <div data-testid> the Axi visualizers put around their panel.
    const bare = (el) =>
      !el.hasAttribute("class") && !el.hasAttribute("style") && el.childElementCount === 1;
    let frame = e.firstElementChild;
    while (frame && (getComputedStyle(frame).display === "contents" || bare(frame)))
      frame = frame.firstElementChild;
    const panel = slot
      ? !!frame?.matches(".fig-panel")
      : e.matches(".fig-panel") ||
        !!e.querySelector(".fig-panel") ||
        !!e.closest(".fig-panel");
    const recap = e.closest('section.glass-liquid[aria-label^="Visual recap"]');
    const parts = [e, ...e.querySelectorAll("*")];
    // Browser style serialization resolves literal rgb() values in inline
    // style, but retains var() paints. Ignore a fragment URL or unrelated attrs.
    const paint = parts
      .flatMap((el) =>
        [...el.attributes]
          .filter((a) =>
            /^(class|style|fill|stroke|color|stop-color|flood-color|bgcolor)$/.test(
              a.name,
            ),
          )
          .map((a) => a.value),
      )
      .join("\n");
    const hasTokens = e.matches(tokens) || !!e.querySelector(tokens);
    const compositions =
      !slot && !diagram && drawing
        ? (e.matches("svg") ? [e] : [...e.querySelectorAll("svg")]).filter(
            (svg) =>
              !svg.closest(".fig-legend") &&
              (svg.getAttribute("aria-hidden") !== "true" || svg === e) &&
              svg.getBoundingClientRect().width > 0,
          )
        : [];
    const drawingWords = compositions.map((svg) => ({
      titles: [...svg.querySelectorAll("title")].map((e) =>
        e.textContent.trim(),
      ),
      descriptions: [...svg.querySelectorAll("desc")].map((e) =>
        e.textContent.trim(),
      ),
      words: [...svg.querySelectorAll("text")]
        .flatMap((e) => [e.textContent.trim()])
        .concat(
          [...e.querySelectorAll(".fig-legend .fig-chip")].map((el) =>
            el.textContent.trim(),
          ),
        ),
    }));
    // A drawing whose every svg is aria-hidden announces no drawing: its
    // words are the figure's HTML text, read whole for the G1 freshness check.
    const htmlText =
      drawing && !slot && !diagram && !compositions.length && e.matches("figure")
        ? e.textContent
        : null;
    const unstyled = compositions.filter(
      (svg) => !(svg.matches(tokens) || svg.querySelector(tokens)),
    ).length;
    const titleStrip =
      !!e.querySelector(".fig-titlebar") ||
      !compositions.some((svg) => svg.querySelector("title")) ||
      !!recap;
    const hasStage = e.matches(stage) || !!e.querySelector(stage);
    const controlOnly =
      !!slot &&
      !drawing &&
      !hasTokens &&
      !panel &&
      !!e.querySelector("[data-testid=interview-playground]");
    const name =
      slot ||
      e.querySelector("svg title, title")?.textContent ||
      e.getAttribute("aria-label") ||
      e.getAttribute("alt") ||
      e.querySelector("figcaption")?.textContent ||
      e.tagName;
    e.setAttribute("data-gate-item", String(found.length));
    found.push({
      element: e,
      key,
      name,
      panel,
      hasStage,
      hasTokens,
      drawingWords,
      htmlText,
      unstyled,
      titleStrip,
      recap: !!recap,
      controlOnly,
      paint,
      box: e.getBoundingClientRect().toJSON(),
    });
  }
  return found.map(({ element, box, ...row }) => row);
}
function reconcile(source, dom) {
  const rows = [];
  let pos = 0;
  for (const item of source) {
    if (dom[pos]?.key !== item.key) {
      rows.push({
        name: item.name,
        line: item.line,
        key: item.key,
        look: "old",
        reason:
          "Source visual has no matching rendered instance at this position",
      });
      continue;
    }
    const { paint, drawingWords, htmlText, ...el } = dom[pos++];
    // The source lists each text node; the page reads one textContent per
    // <text>, which joins its <tspan>s with no space ("▼" + "0" is "▼0").
    // Compare the characters without whitespace, so only the split differs.
    // G2 still compares the words and their spacing exactly.
    const sameWords = (a, b) =>
      a.join("").replace(/\s+/g, "") === b.join("").replace(/\s+/g, "");
    // A figure whose svgs are all aria-hidden (no announced drawing in the
    // source either) is fresh when the page shows no announced drawing and
    // its text is the source's words in the same order.
    const htmlFigure = item.kind === "drawing" && !item.words.versions.length && item.words.html;
    const stale = htmlFigure
      ? drawingWords.length > 0 || htmlText == null ||
        htmlText.replace(/\s+/g, "") !== item.words.html.words.join("").replace(/\s+/g, "")
      : item.kind === "drawing" &&
      (!drawingWords.length ||
        drawingWords.some(
          (d) =>
            !item.words.versions.some(
              (v) =>
                sameWords(d.titles, v.titles.flat()) &&
                sameWords(d.descriptions, v.descriptions.flat()) &&
                sameWords(d.words, v.words),
            ),
        ));
    const colours = literalColours(paint).map((c) => c.token);
    const kit = item.kind === "kit";
    const stage =
      el.hasStage || el.recap || (item.kind === "interactive" && el.hasTokens);
    const styled =
      (el.panel || el.recap) &&
      stage &&
      el.hasTokens &&
      !el.unstyled &&
      el.titleStrip;
    rows.push({
      ...el,
      kind: item.kind,
      name: item.name,
      line: item.line,
      domIndex: pos - 1,
      stale,
      colours: [...new Set(colours)],
      kitColours: kit ? [...new Set(colours)] : [],
      look: el.controlOnly
        ? "controls only"
        : (styled || kit) && !stale
          ? "new look"
          : "old",
    });
  }
  for (; pos < dom.length; pos++)
    rows.push({
      name: dom[pos].name,
      key: dom[pos].key,
      domIndex: pos,
      look: "old",
      reason: "Rendered visual absent from source inventory",
    });
  return rows;
}
// In the page: the rendered size of every text with a letter or digit in the
// recap pictures of the given rows that are not marked
// data-recap-picture="wide" (a wide picture gets a 320 px cell instead).
// `kit` names the diagram kit part that drew the text, null for a hand drawing.
function recapTextSizes(items) {
  const out = [];
  for (const { index, domIndex } of items) {
    const e = document.querySelector(`[data-gate-item="${domIndex}"]`);
    if (!e) continue;
    const svgs = e.matches("svg") ? [e] : [...e.querySelectorAll("svg")];
    for (const svg of svgs) {
      if (svg.closest("[data-recap-picture=wide]") || svg.parentElement?.closest("svg")) continue;
      const box = svg.getBoundingClientRect();
      if (!(box.width > 0)) continue;
      for (const t of svg.querySelectorAll("text")) {
        const label = t.textContent.trim();
        if (!/[\p{L}\p{N}]/u.test(label) || t.closest("defs,title,desc,[hidden],.sr-only")) continue;
        const r = t.getBoundingClientRect();
        if (!(r.width > 0 && r.height > 0)) continue;
        const m = t.getScreenCTM();
        out.push({
          index,
          label,
          width: Math.round(box.width * 10) / 10,
          kit: svg.closest("[data-figure-kit]")?.getAttribute("data-figure-kit") || null,
          size: parseFloat(getComputedStyle(t).fontSize) * (m ? Math.hypot(m.c, m.d) : 1),
        });
      }
    }
  }
  return out;
}
// The same texts in the narrowest cell each picture's card gives it while its
// two cells sit side by side at a viewport narrower than `width`, each with
// that viewport and cell width. A card that never shows two columns there
// adds nothing. The viewport is set back to width x height.
async function narrowRecapTexts(page, items, { width, height }) {
  const cards = await page.evaluate((rows) => {
    const sections = [...document.querySelectorAll('section[aria-label^="Visual recap"]')];
    return rows.map(({ domIndex }) =>
      sections.indexOf(document.querySelector(`[data-gate-item="${domIndex}"]`)?.closest('section[aria-label^="Visual recap"]')));
  }, items);
  const out = [];
  try {
    // From 479 in steps of 20 the scan ends at 1279 for a width of 1280.
    const spots = new Map((await narrowTwoColumn(page, { from: width - 801, to: width - 1, height }))
      .map((spot) => [spot.index, spot]));
    const views = new Map();
    items.forEach((item, i) => {
      const spot = spots.get(cards[i]);
      if (spot?.viewport == null) return;
      views.set(spot.viewport, [...views.get(spot.viewport) || [], { item, cell: spot.cell }]);
    });
    for (const [viewport, group] of views) {
      await page.setViewportSize({ width: viewport, height });
      await settle(page);
      for (const { item, cell } of group)
        out.push(...(await page.evaluate(recapTextSizes, [item])).map((text) => ({ ...text, viewport, cell })));
    }
  } finally {
    await page.setViewportSize({ width, height });
    await settle(page);
  }
  return out;
}
async function scrollLesson(page) {
  return page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const maxOverflow = () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth;
    let overflow = maxOverflow();
    window.scrollTo(0, 0);
    for (
      let y = 0;
      y < document.documentElement.scrollHeight;
      y += Math.max(1, window.innerHeight - 60)
    ) {
      window.scrollTo(0, y);
      await new Promise((r) => requestAnimationFrame(r));
      overflow = Math.max(overflow, maxOverflow());
    }
    window.scrollTo(0, 0);
    return overflow;
  });
}
async function captureArt(page, rows, dir, theme) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, row] of rows.entries()) {
    if (row.controlOnly || row.domIndex == null) continue;
    const node = page.locator(`[data-gate-item="${row.domIndex}"]`);
    const box = await node.boundingBox();
    const target = box?.height
      ? node
      : node.locator(":scope > :visible").first();
    await target.screenshot({
      path: path.join(dir, `${String(i + 1).padStart(2, "0")}-${theme}.png`),
      animations: "disabled",
      timeout: slow(30000),
    });
  }
}
// A learner must reveal a prediction before its plot exists. Capture the
// default words first, then open each available answer and nested disclosure.
async function reveal(page) {
  const answers = page
    .locator(article + " [data-mdx-interactive]")
    .getByRole("button", {
      name: /reveal without predicting|reveal (?:the )?answer|show without predicting/i,
    });
  for (const button of await answers.elementHandles()) {
    if (!(await button.isVisible()) || !(await button.isEnabled())) continue;
    try {
      await button.click({ timeout: 8000 });
    } catch (error) {
      if (error.name !== "TimeoutError") throw error;
      // Snapshot the first reveal even when an animated frame cannot settle
      // for pointer automation. This does not bypass a disabled control.
      await button.evaluate(element => { if (!element.disabled) element.click(); });
    }
  }
  await openDetails(page);
}

async function auditRows(page, rows, theme) {
  const audits = {};
  const overlay = await page.addStyleTag({
    content: "[data-gate-overlay]{visibility:hidden!important}",
  });
  try {
    for (const [index, row] of rows.entries()) {
      if (row.controlOnly || row.domIndex == null) continue;
      const visual = page.locator(`[data-gate-item="${row.domIndex}"]`);
      // Exactly one element carries the marker. A marker left on another visual (seen on 2026-12-22: an
      // interactive's section still marked when the next pass began) is removed first, so the strict
      // locator below cannot resolve to two elements and stop the whole measurement.
      const unmark = () => page.evaluate(() => {
        for (const e of document.querySelectorAll("[data-gate-audit-root]")) e.removeAttribute("data-gate-audit-root");
      });
      const mark = () => visual.evaluate(e => {
        for (const stale of document.querySelectorAll("[data-gate-audit-root]")) stale.removeAttribute("data-gate-audit-root");
        while (getComputedStyle(e).display === "contents" && e.firstElementChild)
          e = e.firstElementChild;
        if (e.getBoundingClientRect().height <= 0) return false;
        e.setAttribute("data-gate-audit-root", "");
        return true;
      });
      if (!(await mark())) continue;
      const root = page.locator("[data-gate-audit-root]");
      try {
        for (let attempt = 0; ; attempt++) {
          try {
            audits[index] = await auditVisual(root, theme);
            break;
          } catch (error) {
            // A second marked copy that appears while the visual is measured: mark again and measure once more.
            if (attempt >= 2 || !/strict mode violation/.test(String(error.message))) throw error;
            await page.waitForTimeout(400);
            if (!(await mark())) break;
          }
        }
      } finally {
        await unmark();
      }
    }
  } finally {
    await overlay.evaluate(e => e.remove());
  }
  return audits;
}

async function reviewCrops(page, rows, audits, pixels, dir, width, theme, state, missing = [], includeFindings = true) {
  const crops = {};
  if (!dir) return crops;
  const early = new Set(["G11", "G12", "G15", "G16", "G17"]);
  for (const [index, row] of rows.entries()) {
    if (row.controlOnly || row.domIndex == null) continue;
    const audit = audits[index];
    const focal = pixels.filter(item => item.index === index).flatMap(item =>
      item.marks.filter(mark => mark.focal));
    const finding = includeFindings && (
      audit?.findings.some(item => early.has(item.gate) && !item.kit) ||
      (audit?.focus && (!focal.length || focal.some(mark => !mark.kit && (mark.ratio == null || mark.ratio < 3)))));
    if (!missing.includes(index) && !finding) continue;
    const visual = page.locator(`[data-gate-item="${row.domIndex}"]`);
    const node = (await visual.boundingBox())?.height ? visual : visual.locator(":scope > :visible").first();
    const image = path.join(dir, `${row.line}-${width}-${theme}-${state}.png`);
    await visualScreenshot(node, { path: image,
      style: "[data-gate-overlay]{visibility:hidden!important}" });
    crops[index] = image;
  }
  return crops;
}
// Snapshot figure names and descriptions as well as innerText (which omits
// SVG text). Hydration-generated id values compare by their referenced text.
function interactiveWords() {
  const normalized = (s) => s.replace(/\s+/g, " ").trim();
  return [
    ...document.querySelectorAll(
      "[data-lesson-article] [data-mdx-interactive]",
    ),
  ].map((slot) => {
    const strings = [],
      aria = [];
    for (const el of slot.querySelectorAll("*")) {
      // Monaco's own editor DOM (its textarea, aria-hidden layers and live
      // regions) exists only once Monaco has mounted, so reading it made G2
      // depend on load timing. The component's own nodes around the editor
      // (step indicator, buttons, a fallback textarea) are still read.
      if (el.closest(".monaco-editor")) continue;
      if (
        el.matches("svg text,svg title,svg desc,figcaption") &&
        !el.closest("[data-fig-title]")
      ) {
        strings.push([el.localName, normalized(el.textContent)]);
      }
      const attributes = [];
      for (const a of el.attributes) {
        if (!a.name.startsWith("aria-")) continue;
        // Accessibility-neutral decorations may be added to the painting.
        if (
          a.name === "aria-hidden" &&
          a.value === "true" &&
          (el.closest(".fig-fx") || !el.textContent.trim())
        )
          continue;
        const value =
          /^aria-(labelledby|describedby|controls|owns|details|errormessage|activedescendant)$/.test(
            a.name,
          )
            ? a.value.split(/\s+/).map((id) => {
                const target = document.getElementById(id);
                return target
                  ? [target.localName, normalized(target.textContent)]
                  : ["missing", id];
              })
            : a.value;
        attributes.push([a.name, value]);
      }
      if (attributes.length)
        aria.push(attributes.sort((a, b) => a[0].localeCompare(b[0])));
    }
    return { name: slot.getAttribute("data-mdx-interactive"), strings, aria };
  });
}

// A closed lesson disclosure may suppress innerText for a display:contents
// slot. Reveal only the enclosing lesson details needed to read the default
// state. Leave the interactive's own controls and disclosures alone.
function openDetailsForEmptyEmbeds(slots) {
  let opened = false;
  for (const slot of slots) {
    if (slot.innerText.trim()) continue;
    for (
      let detail = slot.parentElement?.closest("details:not([open])");
      detail;
      detail = detail.parentElement?.closest("details:not([open])")
    ) {
      detail.open = true;
      opened = true;
    }
  }
  return opened;
}

async function scenario(browser, opts, width, theme) {
  const ctx = await browser.newContext({
    viewport: { width, height: 1000 },
    deviceScaleFactor: 2,
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  const errors = [];
  try {
    ctx.setDefaultTimeout(slow(30000));
    await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const page = await ctx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    const response = await page.goto(opts.url + "/curriculum/" + opts.route, {
      waitUntil: "networkidle",
      timeout: slow(180000),
    });
    if (!response?.ok()) throw Error("Lesson HTTP " + response?.status());
    await page.locator(article).waitFor();
    await page.waitForFunction(
      () =>
        !document.querySelector(
          "[data-interactive-snapshot],[data-interactive-placeholder]",
        ),
      null,
      { timeout: slow(60000) },
    );
    await settle(page);
    if (
      await page
        .locator("html")
        .evaluate((e, t) => e.getAttribute("data-theme") !== t, theme)
    )
      throw Error("Wrong rendered theme");
    // Before the first of the two steps below that open a <details>.
    const hydrationNote = await waitForHydratedDetails(page);
    if (hydrationNote) console.log(`NOTE hydration ${width} ${theme}: ${hydrationNote}`);
    const slots = page.locator(article + " [data-mdx-interactive]");
    if (await slots.evaluateAll(openDetailsForEmptyEmbeds)) await settle(page);
    const texts = await slots.evaluateAll((es) =>
      es.map((e) => ({
        name: e.dataset.mdxInteractive,
        text: e.innerText.replace(/\s+/g, " ").trim(),
      })),
    );
    const defaultWords = await page.evaluate(interactiveWords);
    await openDetails(page);
    const overflow = await scrollLesson(page);
    await page.evaluate(() => {
      const lesson = document.querySelector("[data-lesson-article]");
      for (const e of document.querySelectorAll("body *")) {
        if (lesson.contains(e) || e.contains(lesson)) continue;
        if (["sticky", "fixed"].includes(getComputedStyle(e).position))
          e.setAttribute("data-gate-overlay", "");
      }
    });
    const item = (index) => page.locator(`[data-gate-item="${index}"]`);
    const artwork = {};
    const selected = (index) => !opts.indexes || opts.indexes.includes(index);
    const selectRows = rows => rows.map((row, index) =>
      selected(index) ? row : { ...row, controlOnly: true });
    const initial = reconcile(opts.visuals, await page.evaluate(inventory));
    if (width === 1440 && !opts.skipPixels) {
      for (const [index, row] of initial.entries())
        if (selected(index) && row.domIndex != null && !row.controlOnly)
          artwork[index] = { ...await captureArtwork(item(row.domIndex)), state: "default" };
    }
    let measurementError = null;
    let initialAudits = {};
    let initialFocus = [];
    let initialCrops = {};
    if (!opts.capture && !opts.artworkOnly) {
      try {
        initialAudits = await auditRows(page, selectRows(initial), theme);
        const focused = selectRows(initial).map((row, index) =>
          initialAudits[index]?.focus ? row : { ...row, controlOnly: true });
        if (focused.some(row => !row.controlOnly))
          initialFocus = await measure(page, focused, { focusOnly: true });
        initialCrops = await reviewCrops(page, selectRows(initial), initialAudits, initialFocus,
          opts.reviewImages, width, theme, "default");
      } catch (error) {
        measurementError = error.message;
      }
    }
    await reveal(page);
    if (width === 1440 && !opts.skipPixels) {
      const revealed = reconcile(opts.visuals, await page.evaluate(inventory));
      for (const [index, row] of revealed.entries())
        if (selected(index) && row.domIndex != null && !row.controlOnly && !artwork[index]?.parts.length)
          artwork[index] = { ...await captureArtwork(item(row.domIndex)), state: "revealed" };
    }
    if (opts.artworkOnly) return { width, theme, artwork, errors };
    const revealedWords = await page.evaluate(interactiveWords);
    const dom = await page.evaluate(inventory);
    const staged = await page.evaluate(
      collectRegions,
      dom.map((row, domIndex) => ({ ...row, domIndex })),
    );
    // The shared fidelity badge, prediction controls and the code editor keep
    // the site's UI style. G1 checks paint inside the actual interactive art.
    const paints = await page.evaluate(
      (regions) =>
        regions.map((r) => {
          const el = document.querySelector(`[data-gate-region="${r.id}"]`);
          return [
            r.index,
            [el, ...el.querySelectorAll("*")]
              .flatMap((n) =>
                [...n.attributes]
                  .filter((a) =>
                    /^(class|style|fill|stroke|color|stop-color|flood-color|bgcolor)$/.test(
                      a.name,
                    ),
                  )
                  .map((a) => a.value),
              )
              .join("\n"),
          ];
        }),
      staged,
    );
    const rows = reconcile(
      opts.visuals,
      dom.map((e, i) => ({
        ...e,
        paint:
          e.key === e.name
            ? paints
                .filter(([index]) => index === i)
                .map(([, p]) => p)
                .join("\n")
            : e.paint,
      })),
    );
    const active = selectRows(rows);
    // G6 at 1280: the text of each recap picture that is not marked wide,
    // in the cell the card gives it at this width.
    const recapItems = width === 1280 ? active.flatMap((row, index) =>
      row.recap && row.domIndex != null && !row.controlOnly ? [{ index, domIndex: row.domIndex }] : []) : [];
    const recapTexts = await page.evaluate(recapTextSizes, recapItems);
    for (const [index, row] of rows.entries())
      if (selected(index) && row.domIndex != null) {
        const kitPaint = await page
          .locator(`[data-gate-item="${row.domIndex}"] [data-figure-kit]`)
          .evaluateAll((kits) => kits.map((kit) => kit.outerHTML).join("\n"));
        row.kitColours = [
          ...new Set([
            ...(row.kitColours || []),
            ...literalColours(kitPaint).map((c) => c.token),
          ]),
        ];
        if (row.kind === "interactive" && artwork[index]?.kitOnly)
          row.look = "kit-drawn, not redesigned";
      }
    recordLooks(artwork, rows);
    if (opts.images && width === 1440)
      await captureArt(page, rows, opts.images, theme);
    let pixels = [];
    let audits = {};
    let revealedCrops = {};
    if (!opts.capture) {
      try {
        audits = await auditRows(page, active, theme);
        const contrast = width === 1440 || width === 390;
        const measured = contrast ? active : active.map((row, index) =>
          audits[index]?.focus ? row : { ...row, controlOnly: true });
        pixels = await measure(page, measured, { focusOnly: !contrast });
        const missing = width === 1440 && !opts.skipPixels
          ? active.flatMap((row, i) => row.kind !== "kit" && !artwork[i]?.parts.length ? [i] : []) : [];
        revealedCrops = await reviewCrops(page, active, audits, pixels,
          opts.reviewImages || opts.decisionImages, width, theme, "revealed", missing, !!opts.reviewImages);
      } catch (error) {
        measurementError = error.message;
        pixels = [];
      }
    }
    // G6 in the narrowest two-column cell: last, so nothing that is measured
    // at this width follows a resize. One theme is enough for a text size.
    const measuredRecaps = recapItems.filter(({ index }) => recapTexts.some((text) => text.index === index));
    const recapNarrow = theme === "light" && measuredRecaps.length
      ? await narrowRecapTexts(page, measuredRecaps, { width, height: 1000 }) : [];
    if (await page.locator("[data-interactive-error]").count())
      errors.push("Interactive rendered its error boundary");
    return {
      width,
      theme,
      rows,
      texts,
      defaultWords,
      revealedWords,
      pixels,
      recapTexts,
      recapNarrow,
      audits,
      initialAudits,
      initialFocus,
      artwork,
      decisionCrops: revealedCrops,
      reviewCrops: { default: initialCrops, revealed: revealedCrops },
      measurementError,
      overflow: Math.max(overflow, await scrollLesson(page)),
      errors,
    };
  } finally {
    await ctx.close();
  }
}
async function inspectBrowser(opts) {
  const browser = await chromium.launch();
  try {
    const results = [];
    for (const width of opts.capture ? [1440] : allWidths) {
      // Independent contexts keep colours and the opened lesson states isolated.
      results.push(
        ...(await Promise.all(
          ["dark", "light"].map((theme) =>
            scenario(browser, opts, width, theme),
          ),
        )),
      );
    }
    return results;
  } finally {
    await browser.close();
  }
}
module.exports = { inspectBrowser, interactiveWords, inventory, narrowRecapTexts, openDetails, openDetailsForEmptyEmbeds, recapTextSizes, reconcile, waitForHydratedDetails };
