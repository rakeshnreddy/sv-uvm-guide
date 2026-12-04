"use strict";

// --selftest: proof that the sweep measures. Loads one real page at 390 px,
// injects one case at a time at the top of the page and checks the finding
// (or its absence) by the case's data-sweep-selftest marker.

const { chromium } = require("playwright");
const { openRoute, contrastPass, overflowPass } = require("./route-run.cjs");

const CASES = [
  {
    id: "a",
    title: "500 px wide block at 390 px is reported",
    html: '<div data-sweep-selftest="a" style="width:500px;height:24px;background:#c33;color:#fff;font:16px sans-serif">wide block</div>',
    check: "overflow-or-clipped",
  },
  {
    id: "b",
    title: "child cut off by an overflow-x hidden parent is clipped",
    html:
      '<div data-sweep-selftest="b" style="overflow-x:hidden;width:200px;background:#fff;color:#000;font:16px sans-serif">' +
      '<div style="width:400px;white-space:nowrap">This child is wider than its clipping parent</div></div>',
    check: "clipped",
  },
  {
    id: "c",
    title: "#777777 text on #888888 fails contrast (computed colours)",
    html: '<p data-sweep-selftest="c" style="color:#777777;background:#888888;font:16px sans-serif;padding:8px;margin:0">Grey on grey sample text</p>',
    check: "contrast",
    expect: (f) => f.kind === "contrast" && !f.fromPixels && f.ratio < 1.5,
  },
  {
    id: "d",
    title: "white text over a dark-to-light gradient fails at the light end (pixels)",
    html:
      '<div data-sweep-selftest="d" style="background:linear-gradient(to right,#000,#fff);padding:8px;width:340px;font:16px sans-serif;margin:0">' +
      '<span style="color:#fff">White text across the gradient band</span></div>',
    check: "contrast",
    expect: (f) => f.kind === "contrast" && f.fromPixels && lightHex(f.background),
  },
  {
    id: "e",
    title: "control: black text on white is not reported",
    html: '<p data-sweep-selftest="e" style="color:#000;background:#fff;font:16px sans-serif;padding:8px;margin:0">Black on white control</p>',
    check: "none",
  },
  {
    id: "f",
    title: "control: wide table inside an overflow-x auto wrapper is not reported",
    html:
      '<div data-sweep-selftest="f" style="overflow-x:auto;max-width:100%;background:#fff;color:#000;font:16px sans-serif">' +
      '<table style="width:900px;border-collapse:collapse"><tr><td style="width:450px">wide table cell one</td><td>cell two at the far right</td></tr></table></div>',
    check: "none",
  },
  {
    id: "g",
    title: "control: screen-reader-only span is not reported",
    html:
      '<span data-sweep-selftest="g" class="sr-only" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0;color:#777;background:#888">' +
      "Screen-reader-only words long enough to run far past the right edge of a phone screen</span>",
    check: "none",
  },
  {
    id: "h",
    title: "control: large bold text at about 3.2:1 is not reported",
    html: '<p data-sweep-selftest="h" style="color:#8f8f8f;background:#fff;font:700 24px sans-serif;padding:8px;margin:0">Large bold text</p>',
    check: "none",
    contrastProbe: true,
  },
  {
    id: "i",
    title: "control: light SVG text on a dark panel under an opaque [data-scroll-fade] cue is not reported (cue hidden while measuring)",
    html:
      '<div data-sweep-selftest="i" style="position:relative;width:300px;background:#fff">' +
      '<svg width="300" height="40" style="display:block"><rect width="300" height="40" fill="#1f2937"/>' +
      '<text x="10" y="26" font-size="16" font-family="sans-serif" fill="#ffffff">Light text under a scroll cue</text></svg>' +
      '<span aria-hidden="true" data-scroll-fade="right" style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(to left,#fff,#fff)"></span></div>',
    check: "none",
  },
  {
    id: "j",
    title: "a failing placeholder is reported as kind 'placeholder' (advisory), not 'contrast'",
    html:
      '<style>[data-sweep-selftest="j"] input::placeholder{color:#bbbbbb;opacity:1}</style>' +
      '<div data-sweep-selftest="j" style="background:#fff;padding:4px"><label style="color:#000;font:16px sans-serif">Your hint ' +
      '<input placeholder="Hint in light grey" style="color:#000;background:#fff;font:16px sans-serif;width:240px;padding:6px;border:1px solid #000"></label></div>',
    check: "kind",
    expect: (list) => list.length > 0 && list.every((f) => f.kind === "placeholder" && f.textKind === "placeholder" && f.ratio < 2),
  },
  {
    id: "k",
    title: "control: a lone symbol glyph at about 3.2:1 passes the 3:1 rule for graphics",
    html: '<p data-sweep-selftest="k" style="color:#8f8f8f;background:#fff;font:16px sans-serif;padding:8px;margin:0">✓</p>',
    check: "none",
  },
  {
    id: "l",
    title: "a lone symbol glyph at about 2.3:1 is reported, with 3:1 required",
    html: '<p data-sweep-selftest="l" style="color:#aaaaaa;background:#fff;font:16px sans-serif;padding:8px;margin:0">▲</p>',
    check: "contrast",
    expect: (f) => f.kind === "contrast" && f.symbol && f.required === 3 && f.ratio < 3,
  },
  {
    id: "m",
    title: "control: the same failing symbol inside aria-hidden is skipped, not measured",
    html: '<p data-sweep-selftest="m" aria-hidden="true" style="color:#aaaaaa;background:#fff;font:16px sans-serif;padding:8px;margin:0">▲</p>',
    check: "none",
    noRuns: true,
  },
  {
    id: "p",
    title: "a lone '+' operator at about 3.5:1 is text: reported with 4.5:1 required, not the 3:1 for graphics",
    html: '<p data-sweep-selftest="p" style="color:#8a8a8a;background:#fff;font:16px sans-serif;padding:8px;margin:0">+</p>',
    check: "contrast",
    expect: (f) => f.kind === "contrast" && !f.symbol && f.required === 4.5 && f.ratio >= 3 && f.ratio < 4.5,
  },
  {
    id: "n",
    title: "SVG text that passes on its panel but crosses a dark wire is kind 'overlap' with both ratios",
    html:
      '<svg data-sweep-selftest="n" width="300" height="40" style="display:block"><rect width="300" height="40" fill="#ffffff"/>' +
      '<rect x="0" y="17" width="300" height="9" fill="#000000"/>' +
      '<text x="10" y="26" font-size="16" font-family="sans-serif" fill="#666666">screen narrows</text></svg>',
    check: "contrast",
    expect: (f) => f.kind === "overlap" && f.fromPixels && f.ratio < 4.5 && f.ratioOwn >= 4.5,
  },
  {
    id: "o",
    title: "SVG text sharing its <text> with a step-number tspan is measured at its own glyphs, not the whole <text> box",
    // The SequenceDiagram pattern: <text><tspan>2</tspan><tspan fill-opacity=0>. </tspan>label</text>.
    html:
      '<div data-sweep-selftest="o" style="background:#fff">' +
      '<svg width="300" height="30" style="display:block"><rect x="4" y="5" width="16" height="20" fill="#333333"/>' +
      '<text x="8" y="20" font-size="14" font-family="monospace" fill="#222222"><tspan fill="#ffffff">2</tspan><tspan fill-opacity="0">. </tspan>wait for the event</text></svg></div>',
    check: "eval",
    // In the page: the label's measured box starts past the badge and is
    // narrower than the <text> element's box.
    evaluate: () => {
      const text = document.querySelector('[data-sweep-selftest="o"] text');
      const whole = text.getBoundingClientRect();
      const own = window.__sweep.svgRect(text, text.lastChild);
      const badge = document.querySelector('[data-sweep-selftest="o"] rect').getBoundingClientRect();
      return { ok: own.left >= badge.right - 1 && own.width < whole.width - 10, own: [own.left, own.width], whole: [whole.left, whole.width], badgeRight: badge.right };
    },
  },
  {
    id: "q",
    title: "#777777 text inside a closed <details> is measured (the details is opened first) and fails",
    html:
      '<details data-sweep-selftest="q" style="background:#888888;font:16px sans-serif;padding:8px;margin:0"><summary style="color:#000">Closed section</summary>' +
      '<p style="color:#777777;margin:0">Grey on grey inside a collapsed section</p></details>',
    check: "contrast",
    expect: (f) => f.kind === "contrast" && /collapsed section/.test(f.text || "") && f.ratio < 1.5,
  },
];

// Offline: the known-false list loads, every group id matches its key, and an
// entry matches by key and text only.
function knownFalseCheck() {
  const { loadKnownFalse, applyKnownFalse, keyOf, gid } = require("../site-sweep.cjs");
  const entries = loadKnownFalse();
  const e = entries[0];
  const f = {
    kind: "contrast",
    theme: "light",
    foreground: "#123456",
    fromPixels: true,
    fgSource: "selftest",
    bgSource: "selftest",
    text: "?",
  };
  const fake = [{ ...f, key: e ? e.key : "", text: e && e.text != null ? e.text : "?" }, { ...f, key: e ? e.key : "", text: "other text" }, { ...f, key: keyOf(f) }];
  applyKnownFalse(fake, entries);
  const ok =
    entries.length > 0 &&
    entries.every((x) => x.reason && (!x.group || x.group === gid(x.key))) &&
    !!fake[0].knownFalse &&
    (e.text == null ? !!fake[1].knownFalse : !fake[1].knownFalse) &&
    !fake[2].knownFalse;
  console.log(
    `  ${ok ? "PASS" : "FAIL"} (kf) known-false list: ${entries.length} entries, ids match keys, matched by key${e && e.text != null ? " and text" : ""}; an unlisted key is not matched`,
  );
  return ok;
}
function lightHex(h) {
  const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (v[0] + v[1] + v[2]) / 3 > 170;
}

const describeFinding = (f) =>
  `${f.kind} ratio ${f.ratio} (needs ${f.required}) fg ${f.foreground} bg ${f.background}${f.fromPixels ? " (pixels)" : ""}${
    f.ratioOwn != null ? `, own bg ${f.backgroundOwn} ratio ${f.ratioOwn}` : ""
  }`;

async function selftest(o) {
  let pass = knownFalseCheck();
  const browser = await chromium.launch();
  const sink = { contexts: [], errors: [] };
  try {
    const opts = { navTimeout: 120000, blockPrefetch: o.blockPrefetch };
    const { page } = await openRoute(browser, o.base, o.selftestRoute, 390, opts, sink);
    console.log(`selftest on ${o.base}${o.selftestRoute} at 390x844, light theme`);
    const baseline = await overflowPass(page);
    for (const c of CASES) {
      await page.evaluate((html) => {
        const host = document.createElement("div");
        host.setAttribute("data-sweep-selftest-host", "");
        host.innerHTML = html;
        document.body.prepend(host);
      }, c.html);
      const sel = `[data-sweep-selftest="${c.id}"]`;
      const ov = await overflowPass(page);
      const layout = ov.instances.filter((i) => i.selftestCase === c.id);
      const contrast = [];
      const st = await contrastPass(page, { theme: "light", width: 390, root: sel, onFinding: async (f) => contrast.push(f) });
      const mine = contrast.filter((f) => f.selftestCase === c.id);
      let ok, detail;
      if (c.check === "overflow-or-clipped") {
        const want = baseline.viewportHides ? "clipped" : "overflow";
        const hit = layout.find((i) => i.kind === want);
        ok = !!hit && ov.pageScroll > 1 === (want === "overflow");
        detail = `expected ${want} (page hides its overflow: ${baseline.viewportHides}); got ${layout.map((i) => `${i.kind} ${i.amount}px`).join(", ") || "nothing"}`;
      } else if (c.check === "clipped") {
        const hit = layout.find((i) => i.kind === "clipped");
        ok = !!hit && !layout.some((i) => i.kind === "overflow");
        detail = layout.map((i) => `${i.kind} ${i.amount}px in ${i.clipper ? i.clipper.label : "viewport"}`).join(", ") || "nothing";
      } else if (c.check === "contrast") {
        const hit = mine.find((f) => c.expect(f));
        ok = !!hit;
        detail = mine.map(describeFinding).join("; ") || "nothing";
      } else if (c.check === "eval") {
        const r = await page.evaluate(c.evaluate);
        ok = !!r.ok && !layout.length && !mine.length;
        detail = JSON.stringify(r) + (mine.length ? "; " + mine.map(describeFinding).join("; ") : "");
      } else if (c.check === "kind") {
        ok = c.expect(mine);
        detail = mine.map(describeFinding).join("; ") || "nothing";
      } else {
        ok = !layout.length && !mine.length;
        detail = [...layout.map((i) => `${i.kind} ${i.amount}px`), ...mine.map((f) => `contrast ${f.ratio}`)].join(", ") || "nothing reported";
        // Visible controls must have been measured, not skipped.
        if (c.id === "g" || c.noRuns) ok = ok && st.runs === 0;
        else ok = ok && st.measured > 0;
        if (c.noRuns) ok = ok && st.skipped.hiddenSymbol > 0;
        detail += `; runs ${st.runs}, measured ${st.measured}${c.noRuns ? `, aria-hidden symbols skipped ${st.skipped.hiddenSymbol}` : ""}`;
        if (c.contrastProbe) {
          // Prove the control was measured and sits between 3 and 4.5.
          const r = await page.evaluate(() => {
            const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
            const l = 0.2126 * lin(0x8f) + 0.7152 * lin(0x8f) + 0.0722 * lin(0x8f);
            return 1.05 / (l + 0.05);
          });
          detail += `; its ratio is ${r.toFixed(2)}:1 (fails 4.5, passes 3)`;
          ok = ok && r > 3 && r < 4.5;
        }
      }
      console.log(`  ${ok ? "PASS" : "FAIL"} (${c.id}) ${c.title}: ${detail}`);
      pass = pass && ok;
      await page.evaluate(() => document.querySelectorAll("[data-sweep-selftest-host]").forEach((e) => e.remove()));
    }
  } finally {
    for (const c of sink.contexts) await c.close().catch(() => {});
    await browser.close();
  }
  console.log(pass ? "selftest: PASS" : "selftest: FAIL");
  return pass;
}

module.exports = { selftest, CASES };
