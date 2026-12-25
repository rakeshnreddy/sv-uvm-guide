// Recap pictures (the picture cell of a VisualRecap card): where the card puts
// them and how large their text renders. Shared by the figure gate (G6) and by
// scripts/recap-text-sweep.cjs.
"use strict";

// In the page: every recap card in document order, with the layout of its two
// cells at the current viewport. `cols` is 2 when the picture cell and the
// rule cell sit side by side.
function recapLayout() {
  return [...document.querySelectorAll('section[aria-label^="Visual recap"]')].map((section, index) => {
    const grid = [...section.children].find((c) => c.tagName === "DIV");
    const cell = grid?.children[0];
    const rule = grid?.children[1];
    const a = cell?.getBoundingClientRect();
    const b = rule?.getBoundingClientRect();
    return {
      index,
      title: section.getAttribute("aria-label").replace(/^Visual recap:\s*/, ""),
      cols: a && b && b.left > a.left + 1 ? 2 : 1,
      cell: a ? Math.round(a.width * 10) / 10 : 0,
      wide: !!cell?.querySelector("[data-recap-picture=wide]"),
    };
  });
}

// In the page: the rendered size of every text with a letter or digit in the
// picture cell of each recap card. Svg text is scaled by the svg's own
// transform; HTML text is read as computed. A picture marked
// data-recap-picture="wide" is measured too and carries `wide`.
function recapTexts() {
  const round = (n) => Math.round(n * 100) / 100;
  const readable = (s) => /[\p{L}\p{N}]/u.test(s);
  return [...document.querySelectorAll('section[aria-label^="Visual recap"]')].map((section, index) => {
    const grid = [...section.children].find((c) => c.tagName === "DIV");
    const cell = grid?.children[0];
    const out = { index, svgs: [], html: [] };
    if (!cell) return out;
    for (const svg of cell.querySelectorAll("svg")) {
      if (svg.parentElement?.closest("svg")) continue;
      const box = svg.getBoundingClientRect();
      if (!(box.width > 0)) continue;
      const texts = [];
      for (const t of svg.querySelectorAll("text")) {
        const label = t.textContent.trim().replace(/\s+/g, " ");
        if (!readable(label) || t.closest("defs,title,desc,[hidden],.sr-only")) continue;
        const r = t.getBoundingClientRect();
        if (!(r.width > 0 && r.height > 0)) continue;
        const m = t.getScreenCTM();
        texts.push({ label, size: round(parseFloat(getComputedStyle(t).fontSize) * (m ? Math.hypot(m.c, m.d) : 1)) });
      }
      const kit = svg.closest("[data-figure-kit]");
      out.svgs.push({
        width: round(box.width),
        viewBox: svg.getAttribute("viewBox"),
        wide: !!svg.closest("[data-recap-picture=wide]"),
        hidden: svg.getAttribute("aria-hidden") === "true",
        kit: kit ? kit.getAttribute("data-figure-kit") || "kit" : null,
        texts,
      });
    }
    // HTML words in the picture (not the cell's own "Mental picture" label).
    const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || el.closest("svg,.sr-only,[hidden]") || el === cell.firstElementChild) continue;
      const label = n.textContent.trim().replace(/\s+/g, " ");
      if (!readable(label)) continue;
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0)) continue;
      const size = round(parseFloat(getComputedStyle(el).fontSize));
      const key = `${label}|${size}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.html.push({ label, size });
    }
    return out;
  });
}

// For each recap card of the page, the viewport width between `from` and `to`
// at which its picture cell is narrowest while the two cells still sit side
// by side. A coarse scan, then every width in the step below the best one, so
// a layout breakpoint between two scan widths is found. Returns
// [{ index, title, viewport, cell, wide }] (viewport null when the card never
// shows two columns). Leaves the viewport at the last width tried.
async function narrowTwoColumn(page, { from = 480, to = 1280, step = 20, height = 900 } = {}) {
  const best = new Map();
  const take = (w, layout) => {
    for (const card of layout) {
      const have = best.get(card.index);
      if (!have) best.set(card.index, { index: card.index, title: card.title, wide: card.wide, viewport: null, cell: null });
      if (card.cols !== 2) continue;
      const b = best.get(card.index);
      if (b.cell == null || card.cell < b.cell) Object.assign(b, { viewport: w, cell: card.cell });
    }
  };
  const at = async (w) => {
    await page.setViewportSize({ width: w, height });
    take(w, await page.evaluate(recapLayout));
  };
  for (let w = from; w <= to; w += step) await at(w);
  const coarse = [...new Set([...best.values()].map((b) => b.viewport).filter((w) => w != null))];
  for (const w of coarse) for (let x = w - 1; x > w - step && x >= from - step; x -= 1) await at(x);
  return [...best.values()];
}

module.exports = { recapLayout, recapTexts, narrowTwoColumn };
