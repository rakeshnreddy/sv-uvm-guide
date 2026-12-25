import { describe, expect, it } from "vitest";
import { interactiveWords, inventory, narrowRecapTexts, openDetailsForEmptyEmbeds, recapTextSizes, reconcile, waitForHydratedDetails } from "../../scripts/figure-gates/browser.cjs";
import { auditResults, recapKitNotes, recapSummary, recapText, recordLooks } from "../../scripts/figure-gates/audit.cjs";
import { factor, slow } from "../../scripts/figure-gates/slow.cjs";
import { collectRegions, markContrast, splitStrikes, struckTexts, textContrast, thinStrike, visibleRect } from "../../scripts/figure-gates/pixels.cjs";
import {
  addedPaints,
  changedLineColours,
  changedLineMap,
  classifyLineColours,
  compareWords,
  inspectSource,
  literalColours,
  shadeOnlyChange,
} from "../../scripts/figure-gates/source.cjs";

it("G2 reads an InteractiveCode embed the same before and after Monaco mounts, and still sees its own aria", () => {
  const embed = (editor: string, nextLabel = "Next step") => {
    document.body.innerHTML = `
      <article data-lesson-article><div data-mdx-interactive="InteractiveCode">
        <div class="code-section">${editor}</div>
        <button aria-label="${nextLabel}">Next</button>
        <span role="status" aria-live="polite">Step 1 of 3</span>
      </div></article>`;
    return JSON.stringify(interactiveWords());
  };
  const loading = embed(`<div>Loading editor</div>`);
  const mounted = embed(`<section class="monaco-editor" role="code">
    <div class="overflow-guard"><textarea aria-label="a.sv (read-only)" aria-roledescription="editor" aria-multiline="true"></textarea>
    <div aria-hidden="true">1</div><div aria-hidden="true">2</div></div>
    <div aria-live="assertive" role="alert">Line 3</div></section>`);
  expect(mounted).toBe(loading);
  expect(embed(`<div>Loading editor</div>`, "Go to the next step")).not.toBe(loading);
});

const draw = (body: string) =>
  `<figure><svg role="img" aria-label="Trace">${body}</svg><figcaption>A trace.</figcaption></figure>`;

it("opens the lesson disclosures needed to read an embed's default text", () => {
  const fixture = document.createElement("div");
  fixture.innerHTML = `
    <details id="lesson"><details id="section"><div id="hidden"><details id="internal"></details></div></details></details>
    <details id="other"><div id="visible"></div></details>
  `;
  const outer = fixture.querySelector<HTMLDetailsElement>("#lesson")!;
  const section = fixture.querySelector<HTMLDetailsElement>("#section")!;
  const hidden = fixture.querySelector("#hidden")!;
  const visible = fixture.querySelector("#visible")!;
  Object.defineProperty(hidden, "innerText", {
    get: () => (outer.open && section.open ? "Default value" : ""),
  });
  Object.defineProperty(visible, "innerText", { value: "Already readable" });

  expect(openDetailsForEmptyEmbeds([hidden, visible])).toBe(true);
  expect(outer.open).toBe(true);
  expect(section.open).toBe(true);
  expect(fixture.querySelector("#internal")?.hasAttribute("open")).toBe(false);
  expect(fixture.querySelector("#other")?.hasAttribute("open")).toBe(false);
  expect(openDetailsForEmptyEmbeds([hidden, visible])).toBe(false);
});

describe("figure gate wait for hydration before details are opened (batch 13)", () => {
  const page = { evaluate: async (fn: (arg?: unknown) => unknown, arg?: unknown) => fn(arg) };
  const hydrate = (id: string) => Object.assign(document.getElementById(id)!, { [`__reactFiber$${id}`]: {} });
  const lesson = () => {
    document.body.innerHTML = `
      <details id="outside"></details>
      <article data-lesson-article><details id="a"></details><details id="b"></details></article>`;
  };
  it("waits until every details element of the article has its React key, and opens none itself", async () => {
    lesson();
    hydrate("a");
    let done = false;
    const wait = waitForHydratedDetails(page, 5000).then((note: string | null) => {
      done = true;
      return note;
    });
    await new Promise((r) => setTimeout(r, 250));
    expect(done).toBe(false);
    hydrate("b");
    expect(await wait).toBeNull();
    expect(document.querySelectorAll("details[open]")).toHaveLength(0);
  });
  it("goes on after the limit and says how many were not hydrated", async () => {
    lesson();
    hydrate("a");
    expect(await waitForHydratedDetails(page, 200)).toContain("1 of 2 details elements not hydrated after 0.2 s; opened anyway");
  });
  it("does not wait on an article with no details", async () => {
    document.body.innerHTML = `<details></details><article data-lesson-article></article>`;
    expect(await waitForHydratedDetails(page, 0)).toBeNull();
  });
});

describe("figure gate word proof", () => {
  it("compares every composition, aria value, caption and ordered repeated label", async () => {
    const before = draw(
      '<text>{"A"}</text><text>{"B"}</text><text>{"A"}</text>',
    );
    const twice = before.replace(
      "</svg>",
      '</svg><svg role="img" aria-label="Trace"><text>A</text><text>B</text><text>A</text></svg>',
    );
    const base = await inspectSource(before);
    expect(compareWords(base, await inspectSource(twice))).toEqual([]);
    for (const changed of [
      twice.replace("<text>B", "<text>C"),
      twice.replace('aria-label="Trace"', 'aria-label="Other"'),
      twice.replace("A trace.", "A trace!"),
    ]) {
      expect(
        compareWords(base, await inspectSource(changed)).length,
      ).toBeGreaterThan(0);
    }
  });

  it("skips examples, preserves prose bytes, and scopes permitted keys to kit data", async () => {
    const lesson =
      'Example\n\n```mdx\n<svg></svg>\n```\n\n<ArchitectureDiagram title="Demo" nodes={[{ id: "n", label: "role: design" }]} />\n';
    const base = await inspectSource(lesson);
    expect(base.visuals.map((v: { kind: string }) => v.kind)).toEqual(["kit"]);
    const allowed = lesson
      .replace(" nodes=", '\n  focus="n" nodes=')
      .replace(
        'label: "role: design"',
        'label: "role: design", role: "design"',
      );
    expect(compareWords(base, await inspectSource(allowed))).toEqual([]);
    expect(
      compareWords(
        base,
        await inspectSource(allowed.replace("Example", "Example ")),
      ),
    ).not.toEqual([]);
    expect(
      compareWords(
        base,
        await inspectSource(allowed.replace("role: design", "role: testbench")),
      ),
    ).not.toEqual([]);
  });

  it("leaves numeric layout props of kit diagrams out of the compared prose, and nothing else", async () => {
    const lesson = [
      "Intro",
      "",
      '<ArchitectureDiagram title="Bus" caption="Two blocks." cellWidth={130} gapX={48} nodes={[{ id: "a", label: "A" }]} />',
      "",
      '<SequenceDiagram title="Handshake" caption="One message." columnWidth={140} participants={[]} messages={[]} />',
      "",
      '<TimingDiagram title="Clock" caption="Edges." edges={4} cycleWidth={52} signals={[]} />',
      "",
    ].join("\n");
    const base = await inspectSource(lesson);
    const respaced = lesson
      .replace("cellWidth={130}", "cellWidth={153}")
      .replace("gapX={48}", 'gapX="61" gapY={-4} cellHeight={56}')
      .replace("columnWidth={140}", "columnWidth={130}")
      .replace("cycleWidth={52}", "cycleWidth={60}");
    expect(compareWords(base, await inspectSource(respaced))).toEqual([]);
    // Words, non-numeric values, other numeric props and prose outside a kit still count.
    for (const changed of [
      lesson.replace('caption="Two blocks."', 'caption="Two parts."'),
      lesson.replace('title="Handshake"', 'title="Hand shake"'),
      lesson.replace('label: "A"', 'label: "B"'),
      lesson.replace("gapX={48}", "gapX={wide}"),
      lesson.replace("edges={4}", "edges={5}"),
      lesson.replace("Intro", "Intro gapX={48}"),
    ])
      expect(compareWords(base, await inspectSource(changed))).not.toEqual([]);
  });

  it("detects a dangling phone aria reference and stray visible words in the panel", async () => {
    const svg =
      '<svg role="img" aria-labelledby="n"><title id="n">Title</title><text>9</text></svg>';
    const before = "<figure>" + svg + "</figure>";
    const base = await inspectSource(before);
    expect(
      compareWords(
        base,
        await inspectSource(
          before.replace(
            "</figure>",
            svg.replace('id="n"', 'id="n-s"') + "</figure>",
          ),
        ),
      ),
    ).not.toEqual([]);
    expect(
      compareWords(
        base,
        await inspectSource(
          before.replace("</figure>", "<span>extra</span></figure>"),
        ),
      ),
    ).not.toEqual([]);
  });
});

describe("figure gate literal colour scan", () => {
  it("finds literals, arbitrary values, alpha colours, side borders and responsive variants", () => {
    const input =
      'fill="#abc" #abcf #aabbcc #aabbccdd bg-[rgb(12 34 56)] hsl(20deg 80% 50%) rgba(1,2,3,.5)\nsm:dark:border-l-cyan-400/50 fill-rose-950 text-white';
    const hits = literalColours(input);
    expect(hits.length).toBe(10);
    expect(hits.at(-1)).toEqual({ token: "text-white", line: 2 });
  });
  it("preserves fragment references, variables, figure classes, and SVG IDs", () => {
    expect(
      literalColours(
        'stroke="url(#abc)" href="#def" fill-fig-rose-text hsl(var(--fig-rose)) id="face" #abc-route',
      ),
    ).toEqual([]);
  });
});

describe("figure gate G7 shade-only changes", () => {
  it("accepts darkening the same hue with the same utility prefix", () => {
    const before =
      '<span className="text-sky-600 bg-emerald-50 border-slate-900">';
    const after =
      '<span className="text-sky-700 bg-emerald-100 border-slate-950">';
    expect(shadeOnlyChange(before, after)).toBe(true);
    expect(classifyLineColours(before, after)).toEqual({
      shadeOnly: [
        {
          token: "text-sky-700",
          before: "text-sky-600",
          after: "text-sky-700",
        },
        {
          token: "bg-emerald-100",
          before: "bg-emerald-50",
          after: "bg-emerald-100",
        },
        {
          token: "border-slate-950",
          before: "border-slate-900",
          after: "border-slate-950",
        },
      ],
      unchanged: [],
      failed: [],
    });
  });

  it("accepts lightening the same hue across prefixes (border, fill, stroke, ring, gradients)", () => {
    const before =
      'className="text-sky-700 border-cyan-600 border-l-cyan-600 fill-rose-700 stroke-amber-700 ring-indigo-600 from-sky-700 via-sky-600 to-sky-500"';
    const after =
      'className="text-sky-500 border-cyan-400 border-l-cyan-400 fill-rose-500 stroke-amber-500 ring-indigo-400 from-sky-500 via-sky-400 to-sky-300"';
    expect(shadeOnlyChange(before, after)).toBe(true);
    const result = classifyLineColours(before, after);
    expect(result.shadeOnly).toHaveLength(9);
    expect(result.failed).toEqual([]);
  });

  it("accepts opacity suffix changes on the same hue (numeric and arbitrary)", () => {
    expect(
      shadeOnlyChange(
        'className="bg-sky-500/50 border-cyan-500/[0.07] text-sky-600 ring-sky-600/80 fill-sky-500/40"',
        'className="bg-sky-600/80 border-cyan-600/[0.12] text-sky-700/90 ring-sky-700 fill-sky-500/75"',
      ),
    ).toBe(true);
    expect(
      classifyLineColours(
        'className="bg-sky-500/50"',
        'className="bg-sky-600/80"',
      ),
    ).toEqual({
      shadeOnly: [
        {
          token: "bg-sky-600",
          before: "bg-sky-500/50",
          after: "bg-sky-600/80",
        },
      ],
      unchanged: [],
      failed: [],
    });
  });

  it("accepts dark: and hover: variant prefixes when matched, and keeps unchanged siblings out of failures", () => {
    const before =
      'className="text-sky-600 dark:text-sky-400 hover:bg-sky-100 sm:dark:border-l-cyan-400/50 text-white"';
    const after =
      'className="text-sky-700 dark:text-sky-300 hover:bg-sky-200 sm:dark:border-l-cyan-300/70 text-white"';
    expect(shadeOnlyChange(before, after)).toBe(true);
    const result = classifyLineColours(before, after);
    expect(result.shadeOnly).toHaveLength(4);
    expect(result.unchanged).toEqual([
      { token: "text-white", before: "text-white", after: "text-white" },
    ]);
    expect(result.failed).toEqual([]);

    expect(
      shadeOnlyChange(
        'className="text-sky-600 dark:text-sky-400"',
        'className="text-sky-700 dark:text-sky-400"',
      ),
    ).toBe(true);

    // Adding or changing a variant or utility prefix must still fail.
    expect(
      shadeOnlyChange(
        'className="text-sky-400"',
        'className="dark:text-sky-300"',
      ),
    ).toBe(false);
    expect(
      shadeOnlyChange(
        'className="hover:text-sky-600"',
        'className="focus:text-sky-700"',
      ),
    ).toBe(false);
    expect(
      shadeOnlyChange('className="text-sky-600"', 'className="bg-sky-700"'),
    ).toBe(false);
    expect(
      shadeOnlyChange(
        'className="border-sky-600"',
        'className="border-l-sky-700"',
      ),
    ).toBe(false);
  });

  it("rejects a hue change", () => {
    const before = 'className="text-sky-600"';
    const after = 'className="text-blue-700"';
    expect(shadeOnlyChange(before, after)).toBe(false);
    expect(classifyLineColours(before, after)).toEqual({
      shadeOnly: [],
      unchanged: [],
      failed: [{ token: "text-blue-700" }],
    });
    expect(
      shadeOnlyChange('className="text-white"', 'className="text-slate-100"'),
    ).toBe(false);
  });

  it("rejects a new token with no counterpart on the base line", () => {
    expect(shadeOnlyChange("", 'className="text-sky-700"')).toBe(false);
    expect(
      shadeOnlyChange('className="p-2"', 'className="p-2 text-sky-700"'),
    ).toBe(false);
    // One base token cannot excuse two tokens of the same hue on the after line.
    expect(
      classifyLineColours(
        'className="text-sky-600"',
        'className="text-sky-700 text-sky-800"',
      ),
    ).toEqual({
      shadeOnly: [
        {
          token: "text-sky-700",
          before: "text-sky-600",
          after: "text-sky-700",
        },
      ],
      unchanged: [],
      failed: [{ token: "text-sky-800" }],
    });
    // Exact match is consumed before shade-only so an extra token still fails.
    expect(
      classifyLineColours(
        'className="text-sky-600"',
        'className="text-sky-600 text-sky-700"',
      ),
    ).toEqual({
      shadeOnly: [],
      unchanged: [
        {
          token: "text-sky-600",
          before: "text-sky-600",
          after: "text-sky-600",
        },
      ],
      failed: [{ token: "text-sky-700" }],
    });
  });

  it("rejects arbitrary colour values such as text-[#123456]", () => {
    expect(
      shadeOnlyChange(
        'className="text-[#123456]"',
        'className="text-[#234567]"',
      ),
    ).toBe(false);
    expect(
      shadeOnlyChange('className="text-sky-600"', 'className="text-[#123456]"'),
    ).toBe(false);
    expect(
      shadeOnlyChange('className="text-[#123456]"', 'className="text-sky-700"'),
    ).toBe(false);
    expect(
      shadeOnlyChange(
        'className="text-[#123456]"',
        'className="text-[#123456]"',
      ),
    ).toBe(false);
    expect(
      classifyLineColours(
        'className="text-[#123456]"',
        'className="text-[#234567]"',
      ),
    ).toEqual({
      shadeOnly: [],
      unchanged: [],
      failed: [{ token: "#234567" }],
    });
    expect(
      classifyLineColours(
        'className="bg-[rgb(12 34 56)]"',
        'className="bg-[rgb(10 20 30)]"',
      ).failed,
    ).toEqual([{ token: "rgb(1" }]);
  });

  it("matches colours in order, so swapping hues is not a shade-only change", () => {
    const before = 'className={ok ? "text-emerald-600" : "text-rose-600"}';
    const after = 'className={ok ? "text-rose-600" : "text-emerald-600"}';
    const swapped = classifyLineColours(before, after);
    expect(swapped.shadeOnly).toEqual([]);
    expect(swapped.failed).toHaveLength(1);
    expect(shadeOnlyChange(before, after)).toBe(false);
    expect(changedLineColours(before, after)).toEqual({
      shadeOnly: [],
      accepted: [],
      failed: [{ token: "text-rose-600" }, { token: "text-emerald-600" }],
    });

    const crossed = classifyLineColours(
      'a="text-sky-600" b="text-rose-600"',
      'a="text-rose-700" b="text-sky-700"',
    );
    expect(crossed.shadeOnly).toHaveLength(1);
    expect(crossed.failed).not.toEqual([]);
    expect(
      changedLineColours(
        'a="text-sky-600" b="text-rose-600"',
        'a="text-rose-700" b="text-sky-700"',
      ).failed,
    ).not.toEqual([]);
  });

  it("fails unchanged colours on a changed line that has no shade-only change", () => {
    const before = '<p className="text-sky-600">A</p>';
    const after = '<p className="text-sky-600">B</p>';
    expect(classifyLineColours(before, after).unchanged).toHaveLength(1);
    expect(changedLineColours(before, after)).toEqual({
      shadeOnly: [],
      accepted: [],
      failed: [{ token: "text-sky-600" }],
    });
    // With a shade-only change on the same line, unchanged siblings are accepted.
    expect(
      changedLineColours(
        'className="text-sky-600 text-white"',
        'className="text-sky-700 text-white"',
      ),
    ).toEqual({
      shadeOnly: [
        { token: "text-sky-700", before: "text-sky-600", after: "text-sky-700" },
      ],
      accepted: [
        { token: "text-white", before: "text-white", after: "text-white" },
      ],
      failed: [],
    });
  });

  it("maps changed lines to their corresponding base lines across shifted diff hunks", () => {
    const diff = [
      "@@ -5,0 +6,2 @@",
      "@@ -40 +42 @@ export function Card() {",
      "@@ -50,2 +52,0 @@",
      "@@ -60 +60,2 @@",
    ].join("\n");
    const map = changedLineMap(diff);
    expect(map.get(6)).toBeNull();
    expect(map.get(7)).toBeNull();
    expect(map.get(42)).toBe(40);
    expect(map.has(52)).toBe(false);
    expect(map.get(60)).toBe(60);
    expect(map.get(61)).toBeNull();
  });
});

describe("per-visual figure gates", () => {
  it("selects a single source line without losing its inventory index", async () => {
    const { selectVisuals } = await import("../../scripts/figure-gates/audit.cjs");
    const visuals = [
      { key: "drawing", name: "Two curves", line: 12 },
      { key: "Chart", name: "Chart", line: 24 },
      { key: "Chart", name: "Chart", line: 40 },
    ];
    expect(selectVisuals(visuals, "Chart@40")).toEqual([2]);
    expect(selectVisuals(visuals, "Two curves")).toEqual([0]);
    expect(() => selectVisuals(visuals, "Chart")).toThrow(/24.*40/);
    expect(() => selectVisuals(visuals, "absent")).toThrow(/absent/);
  });

  it("requires a substantial change to the drawing pixels", async () => {
    const { artworkDifference } = await import("../../scripts/figure-gates/audit.cjs");
    const image = (bytes: number[]) => Buffer.from(bytes).toString("base64");
    const original = [image([40, 40, 40, 60, 60, 60, 120, 120, 120])];
    expect(artworkDifference(original, original)).toBe(0);
    expect(artworkDifference(original, [image([40, 40, 40, 62, 62, 62, 119, 119, 119])])).toBe(0);
    expect(artworkDifference(original, [image([40, 40, 40, 60, 60, 60, 200, 120, 120])])).toBeCloseTo(1 / 3);
    expect(artworkDifference(undefined, original)).toBeNull();
    expect(artworkDifference([], original)).toBe(1);
    expect(artworkDifference(original, [])).toBe(0);
  });

  describe("G14 drawing selection", () => {
    const original = Buffer.from([30, 30, 30]).toString("base64");
    const reused = Buffer.from([90, 90, 90]).toString("base64");
    const changed = Buffer.from([180, 180, 180]).toString("base64");

    it("keeps every drawing of a kit-only visual and prefers a shared part over the kit", async () => {
      const { selectArtwork } = await import("../../scripts/figure-gates/audit.cjs");
      const parts = [original, reused];
      expect(selectArtwork({ parts, partKinds: ["kit", "kit"] })).toEqual(parts);
      expect(selectArtwork({ parts, partKinds: ["shared", "kit"] })).toEqual([original]);
      expect(selectArtwork({ parts })).toEqual(parts);
    });

    it.each(["kit", "shared"])("ignores an unchanged %s drawing beside a redrawn one", async (kind) => {
      const { auditResults } = await import("../../scripts/figure-gates/audit.cjs");
      // Older base captures have pixels but no per-drawing metadata.
      const base = { artwork: { light: { 0: { parts: [original, reused] } } } };
      const view = {
        rows: [{ name: "Trace", line: 20, domIndex: 0, hasStage: true, hasTokens: true }],
        width: 1440, theme: "light", pixels: [],
        audits: { 0: { findings: [], depth: true, focus: 1 } },
        artwork: { 0: { parts: [changed, reused], partKinds: ["own", kind] } },
      };
      expect(auditResults([view], base, "", []).G14.status).toBe("PASS");
    });

    it("passes a redrawn shared part beside an unchanged kit drawing (TimeSlotTraceVisualizer@280)", async () => {
      const { auditResults } = await import("../../scripts/figure-gates/audit.cjs");
      const base = { artwork: { light: { 0: { parts: [original, reused] } } } };
      const view = {
        rows: [{ name: "Trace", line: 20, domIndex: 0, hasStage: true, hasTokens: true }],
        width: 1440, theme: "light", pixels: [],
        audits: { 0: { findings: [], depth: true, focus: 1 } },
        artwork: { 0: { parts: [changed, reused], partKinds: ["shared", "kit"] } },
      };
      expect(auditResults([view], base, "", []).G14.status).toBe("PASS");
    });

    it("still fails an unchanged drawing of the visual beside kit and changed drawings", async () => {
      const { artworkDifference, selectArtwork } = await import("../../scripts/figure-gates/audit.cjs");
      const own = selectArtwork({ parts: [reused, original, changed], partKinds: ["kit", "own", "own"] });
      expect(own).toEqual([original, changed]);
      expect(artworkDifference([original, reused], own)).toBe(0);
    });

    it("recognizes both kit markers and shared parts on a drawing or its ancestor", async () => {
      const { markArtwork } = await import("../../scripts/figure-gates/audit.cjs");
      const root = document.createElement("div");
      root.innerHTML = `
        <figure data-figure-kit="timing"><svg></svg></figure>
        <svg data-diagram="block"></svg>
        <figure data-figure-part="ProcessLanes"><svg></svg></figure>
        <svg data-figure-part="RegionLadder"></svg>
        <svg></svg>`;
      for (const svg of root.querySelectorAll("svg")) {
        svg.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
      }
      expect(markArtwork(root)).toMatchObject({
        kitOnly: false, partKinds: ["kit", "kit", "shared", "shared", "own"],
      });
    });
  });

  it("requires a reason tied to the visual to waive a focal part", async () => {
    const { focalWaiver } = await import("../../scripts/figure-gates/audit.cjs");
    const report = "## Two curves\nno focal part: the shape of both curves carries the comparison.\n\n## Another chart\n";
    expect(focalWaiver(report, { name: "Two curves", line: 20 })).toContain("comparison");
    expect(focalWaiver(report, { name: "Another chart", line: 38 })).toBeNull();
    expect(focalWaiver("no focal part: unspecified", { name: "Two curves", line: 20 })).toBeNull();
    expect(focalWaiver("Chart@20 — no focal part: time is the subject", { name: "Chart", line: 20 })).toContain("time");
  });

  it("accepts a named focal record only for a released lesson", async () => {
    const { focalWaiver } = await import("../../scripts/figure-gates/audit.cjs");
    const row = { name: "Chart", line: 20 };
    const report = "- Chart@20 — focal part: the most recent bar (lesson report)";
    expect(focalWaiver(report, row)).toBeNull();
    expect(focalWaiver(report, row, true)).toContain("most recent bar");
  });

  it("sends an undetected drawing to review and still checks reference depth", async () => {
    const { auditResults } = await import("../../scripts/figure-gates/audit.cjs");
    const row = { name: "Chart", line: 20, domIndex: 0, hasStage: true, hasTokens: true };
    const view = { rows: [row], width: 1440, theme: "light", artwork: { 0: { parts: [] } },
      audits: { 0: { findings: [], depth: false, focus: 1 } }, pixels: [],
      decisionCrops: { 0: "chart.png" } };
    const options = { decisions: [] };
    expect(auditResults([view], null, "", [], options).G14.status).toBe("PASS");
    expect(options.decisions).toContainEqual(expect.objectContaining({ crop: "chart.png" }));
    expect(auditResults([view], null, "", [], { skipPixels: true }).G14.status).toBe("FAIL");
    view.audits[0].depth = true;
    expect(auditResults([view], null, "", [], { skipPixels: true }).G14.status).toBe("SKIPPED");
  });
});

it("accepts only exact released-baseline findings and limits cleared rows to the focused visual", async () => {
  const { releaseStatus } = await import("../../scripts/figure-gates/released.cjs");
  const existing = { gate: "G11", visual: "First@10", label: "100%", width: 390, theme: "light" };
  const other = { ...existing, visual: "Second@20" };
  const added = { ...existing, width: 768 };
  const gates = { G11: { status: "FAIL", summary: "two findings", details: [] } };
  expect(releaseStatus(gates, [existing, added], [existing, other], "First@10")).toEqual({
    retained: 1, cleared: [], newFindings: [added],
  });
  expect(gates.G11.status).toBe("FAIL");
  expect(releaseStatus(gates, [existing], [existing, other]).cleared).toEqual([other]);
  expect(gates.G11.status).toBe("PASS");
});

it("keeps an exception recorded at the released baseline's base when a run uses a newer base", async () => {
  const { matchException } = await import("../../scripts/figure-gates/released.cjs");
  const exception = {
    gate: "G5", lesson: "F1A", base: "released", figure: "ShiftLeftTimeline",
    width: 1440, theme: "dark", element: "passed tape-out", value: 1.45,
  };
  const finding = { figure: "ShiftLeftTimeline", label: "passed tape-out", width: 1440, theme: "dark", line: 886 };
  const query = { gate: "G5", lesson: "F1A", finding, value: 1.449 };
  expect(matchException([exception], { ...query, bases: ["newer"] })).toBeNull();
  expect(matchException([exception], { ...query, bases: ["newer", "released"] })).toBe(exception);
  expect(matchException([exception], { ...query, bases: ["newer", "released"], value: 1.2 })).toBeNull();
  expect(matchException([exception], { ...query, bases: ["released"], finding: { ...finding, theme: "light" } })).toBeNull();
});

it("accepts a changed accessible name in an interactive embed only where a reviewer recorded it", async () => {
  const { onlyAcceptedNames } = await import("../../scripts/figure-gates/released.cjs");
  const was = { name: "Lab", strings: [["figcaption", "Program"]], aria: [[["aria-label", "Lab"]], [["aria-checked", "false"]]] };
  const renamed = { ...was, aria: [[["aria-label", "Lab: slices"]], [["aria-checked", "false"]]] };
  const accepted = (attribute: string, value: string) => attribute === "aria-label" && value === "Lab: slices";
  expect(onlyAcceptedNames(renamed, was, accepted)).toBe(true);
  expect(onlyAcceptedNames(renamed, was, () => false)).toBe(false);
  expect(onlyAcceptedNames({ ...renamed, strings: [["figcaption", "Other"]] }, was, accepted)).toBe(false);
  expect(onlyAcceptedNames({ ...renamed, aria: [...renamed.aria, [["aria-hidden", "true"]]] }, was, accepted)).toBe(false);
  expect(onlyAcceptedNames({ ...was, aria: [[["aria-label", "Lab"]], [["aria-checked", "true"]]] }, was, accepted)).toBe(false);
  expect(onlyAcceptedNames(undefined, was, accepted)).toBe(false);
});

it("accepts a drawing string split into tspans only where a reviewer recorded it and the joined words are unchanged", async () => {
  const base = await inspectSource(draw('<text>{"All enabled, no order"}</text><text>{"end"}</text>'));
  const split = await inspectSource(draw('<text><tspan>{"All enabled, "}</tspan><tspan>{"no order"}</tspan></text><text>{"end"}</text>'));
  const reworded = await inspectSource(draw('<text><tspan>{"All enabled, "}</tspan><tspan>{"no orders"}</tspan></text><text>{"end"}</text>'));
  const seen: string[] = [];
  const accept = (figure: string, element: string, value: string) => {
    seen.push(`${figure}|${element}|${value}`);
    return element === "composition 1: words[0]" && value === "All enabled, ";
  };
  expect(compareWords(base, split)).toHaveLength(1);
  expect(compareWords(base, split, accept)).toEqual([]);
  expect(seen).toEqual(["figure|composition 1: words[0]|All enabled, "]);
  expect(compareWords(base, reworded, accept)).toHaveLength(1);
  expect(compareWords(base, split, () => false)).toHaveLength(1);
});

it("G7 reports only the literal paints a lesson visual did not have in the base", () => {
  const before = '<div className="bg-emerald-100 text-amber-700">\n<span className="bg-emerald-100" /></div>';
  const moved = "\n\n" + before;
  expect(addedPaints(moved, before).added).toEqual([]);
  expect(addedPaints(moved, before).kept).toHaveLength(3);
  const more = before.replace("<span", '<span data-x="1" className="text-rose-500" /><span');
  expect(addedPaints(more, before).added.map((m: { token: string }) => m.token)).toEqual(["text-rose-500"]);
  const third = before.replace("<span", '<i className="bg-emerald-100" /><span');
  expect(addedPaints(third, before).added.map((m: { token: string }) => m.token)).toEqual(["bg-emerald-100"]);
  expect(addedPaints(before, null).added).toHaveLength(3);
});

it("G1 drops an old-look visual only where a reviewer exception names it", async () => {
  const { matchException, oldLooks } = await import("../../scripts/figure-gates/released.cjs");
  const exception = { gate: "G1", lesson: "F2C", base: "b", figure: "EventRegionGame", line: 415, value: "old" };
  const view = (theme: string) => ({ theme, rows: [
    { name: "EventRegionGame", line: 415, look: "old" },
    { name: "EventRegionGame", line: 1642, look: "old" },
    { name: "ForkJoinVisualizer", line: 478, look: "new" },
  ] });
  const matrix = [view("dark"), view("light")];
  const asked: number[] = [];
  const acknowledged = (row: { name: string; line: number }) => {
    asked.push(row.line);
    return Boolean(matchException([exception], {
      gate: "G1", lesson: "F2C", bases: ["b"], finding: { figure: row.name, line: row.line }, value: "old",
    }));
  };
  expect(oldLooks(matrix)).toEqual(["EventRegionGame @415", "EventRegionGame @1642"]);
  expect(oldLooks(matrix, acknowledged)).toEqual(["EventRegionGame @1642"]);
  expect(asked).toEqual([415, 1642]);
  expect(matchException([exception], {
    gate: "G1", lesson: "F2C", bases: ["other"], finding: { figure: "EventRegionGame", line: 415 }, value: "old",
  })).toBeNull();
});

it("prints a known G1 exception with its figure and line, and no undefined field", async () => {
  const { knownLine } = await import("../../scripts/figure-gates/released.cjs");
  const exceptions = (await import("../../scripts/figure-gates.exceptions.json")).default as Array<{ gate: string; figure?: string; line?: number }>;
  const g1 = exceptions.find((e) => e.gate === "G1");
  if (!g1) throw new Error("no G1 exception recorded");
  const line = knownLine({ ...g1, measured: "old" });
  expect(line).toBe(`KNOWN G1 ${g1?.figure} @${g1?.line}: old (reviewer)`);
  expect(line).not.toMatch(/undefined|null/);
  expect(knownLine({ gate: "G5", figure: "Graph", width: 1440, theme: "dark", element: "rect bar", measured: 2.67 }))
    .toBe("KNOWN G5 Graph dark 1440 rect bar: 2.67 (reviewer)");
  expect(knownLine({ gate: "G7", file: "src/x.tsx", line: 282, element: "border-cyan-500", measured: "border-cyan-500" }))
    .toBe("KNOWN G7 src/x.tsx @282 border-cyan-500: border-cyan-500 (reviewer)");
});

describe("figure gate G5 overflow clipping", () => {
  const box = { x: 10, y: 20, width: 100, height: 50 };

  it("keeps a rectangle wholly inside a clipper or with no clippers unchanged", () => {
    expect(visibleRect(box, [])).toEqual(box);
    expect(visibleRect(box, [{ x: 0, y: 0, width: 200, height: 100 }])).toEqual(box);
    expect(visibleRect(box, [box])).toEqual(box);
  });

  it("clips a rectangle partly outside on each side and across multiple sides", () => {
    expect(visibleRect(box, [{ x: 30, y: 0, width: 200, height: 200 }])).toEqual({
      x: 30,
      y: 20,
      width: 80,
      height: 50,
    });
    expect(visibleRect(box, [{ x: 0, y: 0, width: 80, height: 200 }])).toEqual({
      x: 10,
      y: 20,
      width: 70,
      height: 50,
    });
    expect(visibleRect(box, [{ x: 0, y: 35, width: 200, height: 200 }])).toEqual({
      x: 10,
      y: 35,
      width: 100,
      height: 35,
    });
    expect(visibleRect(box, [{ x: 0, y: 0, width: 200, height: 55 }])).toEqual({
      x: 10,
      y: 20,
      width: 100,
      height: 35,
    });
    expect(visibleRect(box, [{ x: 25, y: 30, width: 60, height: 25 }])).toEqual({
      x: 25,
      y: 30,
      width: 60,
      height: 25,
    });
  });

  it("returns null when a rectangle is wholly outside or only touches an edge", () => {
    expect(visibleRect(box, [{ x: 120, y: 0, width: 50, height: 100 }])).toBeNull();
    expect(visibleRect(box, [{ x: 0, y: 0, width: 5, height: 100 }])).toBeNull();
    expect(visibleRect(box, [{ x: 0, y: 80, width: 200, height: 50 }])).toBeNull();
    expect(visibleRect(box, [{ x: 0, y: 0, width: 200, height: 15 }])).toBeNull();
    expect(visibleRect(box, [{ x: 110, y: 20, width: 40, height: 50 }])).toBeNull();
    expect(visibleRect(box, [{ x: 10, y: 70, width: 100, height: 40 }])).toBeNull();
  });

  it("intersects nested clippers and drops disjoint ones", () => {
    expect(
      visibleRect(box, [
        { x: 20, y: 10, width: 80, height: 100 },
        { x: 0, y: 30, width: 90, height: 30 },
      ]),
    ).toEqual({
      x: 20,
      y: 30,
      width: 70,
      height: 30,
    });
    expect(
      visibleRect(box, [
        { x: 0, y: 0, width: 50, height: 100 },
        { x: 60, y: 0, width: 100, height: 100 },
      ]),
    ).toBeNull();
  });

  it("returns null for a zero-size clipper or zero-size rectangle", () => {
    expect(visibleRect(box, [{ x: 20, y: 20, width: 0, height: 50 }])).toBeNull();
    expect(visibleRect(box, [{ x: 20, y: 20, width: 50, height: 0 }])).toBeNull();
    expect(visibleRect(box, [{ x: 20, y: 20, width: 0, height: 0 }])).toBeNull();
    expect(visibleRect({ x: 10, y: 20, width: 0, height: 50 }, [{ x: 0, y: 0, width: 200, height: 200 }])).toBeNull();
  });

  it("clips only along the axes marked as clipping", () => {
    expect(
      visibleRect(box, [{ x: 30, y: 40, width: 50, height: 10, clipX: true, clipY: false }]),
    ).toEqual({
      x: 30,
      y: 20,
      width: 50,
      height: 50,
    });
    expect(
      visibleRect(box, [{ x: 30, y: 40, width: 50, height: 10, clipX: false, clipY: true }]),
    ).toEqual({
      x: 10,
      y: 40,
      width: 100,
      height: 10,
    });
  });
});

describe("figure gate G2 on HTML pictures (batch 10 closing)", () => {
  const picture = (rows: string) =>
    `Intro paragraph.\n\n<figure className="my-6" aria-label="Update order">\n  <div className="rounded border">${rows}</div>\n  <figcaption>The update happens last.</figcaption>\n</figure>\n\nOutro paragraph.\n`;
  const plain = picture('<div className="row"><code>a = b</code> runs first</div><div className="row">then <code>{"q <= d"}</code> updates</div>');

  it("passes a restyled picture whose words, order and aria are the same", async () => {
    const restyled = picture(
      '<div className="glass-liquid fig-panel" style={{ padding: 4 }}><div className="row bg-fig-amber-body" data-fig-focus="row"><code className="font-mono">a = b</code> <span className="text-muted-foreground">runs first</span></div></div><div className="row border-fig-amber">then <code>{"q <= d"}</code> updates<span aria-hidden="true" className="fig-fx" /></div>',
    );
    const base = await inspectSource(plain);
    expect(base.visuals[0].kind).toBe("picture");
    expect(compareWords(base, await inspectSource(restyled))).toEqual([]);
  });

  it("fails a changed, added, removed or reordered word, a changed aria-label, and a changed prose character", async () => {
    const base = await inspectSource(plain);
    for (const changed of [
      plain.replace("runs first", "runs second"),
      plain.replace("runs first", "runs first now"),
      plain.replace("runs first", "runs"),
      plain.replace("runs first", "first runs"),
      plain.replace("The update happens last.", "The update happens first."),
      plain.replace('aria-label="Update order"', 'aria-label="Update orders"'),
      plain.replace('<div className="row">then', '<div className="row" role="note">then'),
      plain.replace("Outro paragraph.", "Outro paragraph!"),
    ]) {
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
    }
  });

  it("derives the base the same way when only the figure's source is compared (--only)", async () => {
    const base = await inspectSource(plain);
    const raw = (await inspectSource(plain.replace('className="rounded border"', 'className="glass-liquid"'))).visuals[0].raw;
    expect(compareWords(await inspectSource(base.visuals[0].raw), await inspectSource(raw))).toEqual([]);
    const reworded = (await inspectSource(plain.replace("updates", "update"))).visuals[0].raw;
    expect(compareWords(await inspectSource(base.visuals[0].raw), await inspectSource(reworded))).not.toEqual([]);
  });
});

describe("figure gate G2 on what else gives an HTML picture's words meaning (batch 10 closing review)", () => {
  const table =
    'Intro.\n\n<figure role="group" aria-label="Order">\n  <table lang="en">\n    <thead><tr><th scope="col">Step</th><th scope="col">Code</th></tr></thead>\n    <tbody><tr><td>one</td><td><code>a = b</code></td></tr><tr><td colSpan={2}>then</td></tr></tbody>\n  </table>\n  <figcaption>Order.</figcaption>\n</figure>\n\nOutro.\n';

  it("passes added div and span wrappers, layout classes and layout style", async () => {
    const base = await inspectSource(table);
    const restyled = table
      .replace("<table", '<div className="glass-liquid fig-panel overflow-x-auto"><table className="w-full"')
      .replace("</table>", "</table></div>")
      .replace("<td>one</td>", '<td className="px-2 sm:px-4" style={{ padding: 4 }}><span className="font-mono">one</span></td>')
      .replace("<code>", '<code className="text-fig-ink">');
    expect(compareWords(base, await inspectSource(restyled))).toEqual([]);
  });

  it("fails a role-giving element replaced by a div or span", async () => {
    const base = await inspectSource(table);
    for (const changed of [
      table.replace(/<(\/?)(table|thead|tbody|tr|th|td)\b/g, "<$1div"),
      table.replace('<th scope="col">Step</th>', '<td scope="col">Step</td>'),
      table.replace("<code>a = b</code>", "<span>a = b</span>"),
    ])
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
  });

  it("fails a hiding class, the hidden or inert attribute, or an inline style that hides a cell with words", async () => {
    const base = await inspectSource(table);
    for (const cell of [
      '<td className="hidden">one</td>',
      '<td className="sr-only">one</td>',
      '<td className="sm:invisible">one</td>',
      '<td className="opacity-0">one</td>',
      '<td className={cn("px-2", "hidden")}>one</td>',
      "<td hidden>one</td>",
      "<td inert>one</td>",
      '<td style={{ display: "none" }}>one</td>',
      '<td style={{ visibility: "hidden" }}>one</td>',
      "<td style={{ opacity: 0 }}>one</td>",
    ])
      expect(compareWords(base, await inspectSource(table.replace("<td>one</td>", cell))), cell).not.toEqual([]);
    // A reveal class changes when a hidden cell shows.
    const hiddenBase = await inspectSource(table.replace("<td>one</td>", '<td className="hidden">one</td>'));
    expect(
      compareWords(hiddenBase, await inspectSource(table.replace("<td>one</td>", '<td className="hidden sm:table-cell">one</td>'))),
    ).not.toEqual([]);
  });

  it("passes a hiding class on a decorative element with no words", async () => {
    const base = await inspectSource(table);
    const decorated = table.replace("<td>one</td>", '<td>one<span className="hidden sm:block fig-fx" /></td>');
    expect(compareWords(base, await inspectSource(decorated))).toEqual([]);
  });

  it("fails a changed or removed scope, colSpan or lang", async () => {
    const base = await inspectSource(table);
    for (const changed of [
      table.replace('<th scope="col">Step</th>', "<th>Step</th>"),
      table.replace('scope="col">Code', 'scope="row">Code'),
      table.replace("<td colSpan={2}>", "<td>"),
      table.replace("colSpan={2}", "colSpan={1}"),
      table.replace(' lang="en"', ""),
      table.replace("<td>one</td>", '<td rowSpan={2}>one</td>'),
    ])
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
  });
});

describe("figure gate G2 on a figure with two different drawings (batch 10 closing)", () => {
  const two = (first: string, second: string, cls = "") =>
    `<figure><svg role="img" aria-label="Bars"${cls}><text>SPI</text><text>${first}</text></svg><svg role="img" aria-label="Cross"${cls}><text>CPU</text><text>${second}</text></svg><figcaption>Two views.</figcaption></figure>`;

  it("compares each drawing with its own base drawing, not the second with the first", async () => {
    const base = await inspectSource(two("100%", "HOLE"));
    expect(compareWords(base, await inspectSource(two("100%", "HOLE", ' className="text-foreground"')))).toEqual([]);
  });

  it("still fails a changed word or aria-label in the second drawing", async () => {
    const base = await inspectSource(two("100%", "HOLE"));
    expect(compareWords(base, await inspectSource(two("100%", "HOLES")))).not.toEqual([]);
    expect(compareWords(base, await inspectSource(two("100%", "HOLE").replace('"Cross"', '"Crossed"')))).not.toEqual([]);
    expect(compareWords(base, await inspectSource(two("90%", "HOLE")))).not.toEqual([]);
  });

  it("pairs a wide and a phone copy of one drawing with that drawing, and each with its own copy", async () => {
    const one = '<figure><svg role="img" aria-label="Handles"><text>b</text><text>c</text></svg></figure>';
    const copies = '<figure><svg role="img" aria-label="Handles" className="hidden sm:block"><text>b</text><text>c</text></svg><svg role="img" aria-label="Handles" className="block sm:hidden"><text>b</text><text>c</text></svg></figure>';
    const base = await inspectSource(one);
    expect(compareWords(base, await inspectSource(copies))).toEqual([]);
    expect(compareWords(base, await inspectSource(copies.replace("<text>c</text></svg></figure>", "<text>d</text></svg></figure>")))).not.toEqual([]);
    // Two drawings, each with a wide and a phone copy: the second pair is
    // compared with the base's second drawing.
    const pair = (w: string) => copies.replace(/<\/?figure>/g, "").replaceAll("Handles", w);
    const both = await inspectSource(`<figure>${pair("One")}${pair("Two")}</figure>`);
    expect(compareWords(both, await inspectSource(`<figure>${pair("One")}${pair("Two")}</figure>`))).toEqual([]);
    expect(compareWords(both, await inspectSource(`<figure>${pair("One")}${pair("Too")}</figure>`))).not.toEqual([]);
  });
});

describe("figure gate G5 on struck glyphs (batch 10 closing)", () => {
  // A 20 x 10 device-pixel crop (10 x 5 CSS px at DPR 2). The glyph box is the
  // whole crop; a strike crosses its middle rows.
  const w = 20, h = 10;
  const image = (paint: (x: number, y: number) => number) => {
    const data = new Uint8Array(w * h * 3);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) data.fill(paint(x, y), 3 * (y * w + x), 3 * (y * w + x) + 3);
    return data;
  };
  const onStrike = (y: number) => y >= 4 && y < 6;
  const glyph = (x: number) => x % 4 === 0;
  const rects: Array<[number, number, number, number]> = [[0, 0, 10, 5]];
  const text = (ink: number) => ({ rgba: [ink, ink, ink, 255], opacity: 1, rects });
  // The surface is white, the strike is drawn in a dark colour close to the ink.
  const scene = (ink: number) => ({
    actual: image((x, y) => (glyph(x) ? ink : onStrike(y) ? 34 : 255)),
    withStrike: image((x, y) => (onStrike(y) ? 34 : 255)),
    surface: image(() => 255),
  });

  it("flags only texts whose glyph boxes meet a strike's box", () => {
    expect(struckTexts([{ rects }, { rects: [[40, 40, 5, 5]] }], [[2, 1, 6, 1]])).toEqual([true, false]);
    expect(struckTexts([{ rects }], [])).toEqual([false]);
  });

  it("passes a struck digit with good contrast against the surface under its strike", () => {
    const { actual, withStrike, surface } = scene(30);
    // The old measurement read the strike as the glyph's background.
    expect(textContrast(text(30), rects, actual, withStrike, w, h)).toBeLessThan(1.1);
    expect(textContrast(text(30), rects, actual, surface, w, h)).toBeGreaterThan(4.5);
  });

  it("still fails text that is low-contrast against its real background, struck or not", () => {
    const { actual, surface } = scene(200);
    expect(textContrast(text(200), rects, actual, surface, w, h)).toBeLessThan(4.5);
    const unstruck = image((x) => (glyph(x) ? 200 : 255));
    expect(textContrast(text(200), rects, unstruck, image(() => 255), w, h)).toBeLessThan(4.5);
  });
});

describe("figure gate G17 on an HTML focal part (batch 10 closing)", () => {
  it("reads a lesson figure with no svg as one region for its focal part only", () => {
    document.body.innerHTML = `
      <figure data-gate-item="0"><div class="border-fig-amber" data-fig-focus="update">q &lt;= d</div></figure>
      <figure data-gate-item="1"><div>no focal part</div></figure>
      <figure data-gate-item="2"><svg></svg></figure>`;
    for (const e of document.querySelectorAll("figure,svg"))
      e.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    const rows = [0, 1, 2].map((domIndex) => ({ domIndex, line: 10 + domIndex, name: "F" + domIndex, key: "picture" }));
    const regions = collectRegions(rows);
    expect(regions.map((r: { index: number; focusOnly?: boolean }) => [r.index, !!r.focusOnly])).toEqual([[0, true], [2, false]]);
    document.body.innerHTML = "";
  });

  it("measures a plain outline as strong and a faint one as weak", () => {
    const w = 10, h = 10;
    const fill = (v: number) => new Uint8Array(w * h * 3).fill(v);
    // Amber-like dark outline on a light card, against the card under it.
    expect(markContrast(fill(90), fill(250), w, h, 2, 2)).toBeGreaterThan(3);
    expect(markContrast(fill(225), fill(250), w, h, 2, 2)).toBeLessThan(3);
  });

  it("fails G17 for a faint HTML focal outline and for one with no measurement, and passes a plain one", async () => {
    const { auditResults } = await import("../../scripts/figure-gates/audit.cjs");
    const view = (marks: Array<{ focal: boolean; ratio: number | null; label: string }>) => ({
      rows: [{ name: "Picture", line: 20, domIndex: 0, hasStage: true, hasTokens: true }],
      width: 1440, theme: "light", artwork: { 0: { parts: [] } },
      audits: { 0: { findings: [], depth: true, focus: 1 } },
      pixels: [{ index: 0, kit: false, marks, texts: [] }],
    });
    const g17 = (marks: Array<{ focal: boolean; ratio: number | null; label: string }>) =>
      auditResults([view(marks)], null, "", []).G17.status;
    expect(g17([{ focal: true, ratio: 4.2, label: "DIV border-fig-amber" }])).toBe("PASS");
    expect(g17([{ focal: true, ratio: 1.6, label: "DIV border-fig-amber" }])).toBe("FAIL");
    expect(g17([{ focal: true, ratio: null, label: "DIV border-fig-amber" }])).toBe("FAIL");
    expect(g17([])).toBe("FAIL");
  });
});

describe("figure gate G1 on drawing words split by tspans (batch 10 last items)", () => {
  // The source reader lists each text node of a drawing; the page reads one
  // textContent per <text>, which joins its <tspan>s with no space.
  const source = {
    kind: "drawing", key: "drawing", name: "Recap", line: 392,
    words: { versions: [{ titles: [], descriptions: [], words: ["clk", "▼", "0", "✓ ", "$rose(req) true", "edge 1"] }] },
  };
  const dom = (words: string[]) => [{
    key: "drawing", name: "Recap", panel: false, hasStage: true, hasTokens: true, unstyled: 0,
    titleStrip: true, recap: true, controlOnly: false, paint: "",
    drawingWords: [{ titles: [], descriptions: [], words }],
  }];
  it("reads a recap drawing whose <text> joins a tspan glyph and a digit as the new look", () => {
    const [row] = reconcile([source], dom(["clk", "▼0", "✓ $rose(req) true", "edge 1"]));
    expect(row.stale).toBe(false);
    expect(row.look).toBe("new look");
  });
  it("still reads a drawing whose words changed as old (stale)", () => {
    for (const words of [["clk", "▼1", "✓ $rose(req) true", "edge 1"], ["clk", "▼0", "✓ $rose(req) true", "edge 2"], ["clk", "▼0", "✓ $rose(req) true"]]) {
      const [row] = reconcile([source], dom(words));
      expect(row.stale).toBe(true);
      expect(row.look).toBe("old");
    }
  });
});

describe("figure gate G5: only a thin strike counts as one (batch 10 last items)", () => {
  const glyph = { rects: [[10, 10, 8, 12]] as Array<[number, number, number, number]> };
  const box: [number, number, number, number] = [0, 0, 40, 40];
  const strike = (over: Record<string, unknown>) => ({ index: 0, box, tag: "rect", width: 1.2, height: 30, strokeWidth: 0, label: "rect fig-solid", ...over });
  it("keeps the batch's thin rotated card strike (1.2 x 30 rect) and a thin line as strikes", () => {
    const s = splitStrikes([strike({}), strike({ index: 1, tag: "line", width: 0, height: 0, strokeWidth: 1.5, label: "line" })]);
    expect(s.boxes).toHaveLength(2);
    expect(s.thick).toEqual([]);
    expect(s.hide).toBe('[data-gate-strike="0"],[data-gate-strike="1"]{visibility:hidden!important}');
    expect(struckTexts([glyph], s.boxes)).toEqual([true]);
    expect(thinStrike(strike({ width: 3, height: 30 }))).toBe(true);
  });
  it("reads a plate, a thick bar, a thick line or a path marked data-fig-strike as paint and names it", () => {
    for (const over of [
      { width: 40, height: 16, label: "rect plate" },
      { width: 3.5, height: 30, label: "rect bar" },
      { tag: "line", width: 0, height: 0, strokeWidth: 6, label: "line thick" },
      { tag: "path", width: 0, height: 0, strokeWidth: 1, label: "path" },
    ]) {
      const s = splitStrikes([strike(over)]);
      expect(s.boxes).toEqual([]);
      expect(s.hide).toBe("");
      expect(s.thick).toEqual([over.label]);
      // The text over it is not struck, so it is measured against the plate.
      expect(struckTexts([glyph], s.boxes)).toEqual([false]);
    }
    // Before the bound, every marked element counted as a strike: the plate's box struck the text.
    expect(struckTexts([glyph], [box])).toEqual([true]);
  });
});

describe("figure gate G2: more hiding on HTML pictures (batch 10 last items)", () => {
  const table =
    'Intro.\n\n<figure role="group" aria-label="Order">\n  <table>\n    <tbody><tr><td>one</td><td>two</td></tr></tbody>\n  </table>\n  <figcaption>Order.</figcaption>\n</figure>\n\nOutro.\n';
  it("fails a cell with words hidden by scale-0, text-[0px] or opacity-[0], with or without a variant", async () => {
    const base = await inspectSource(table);
    for (const cell of [
      '<td className="scale-0">one</td>',
      '<td className="sm:scale-0">one</td>',
      '<td className="text-[0px]">one</td>',
      '<td className="dark:text-[0px]">one</td>',
      '<td className="opacity-[0]">one</td>',
      '<td className="md:hover:opacity-[0]">one</td>',
    ])
      expect(compareWords(base, await inspectSource(table.replace("<td>one</td>", cell))), cell).not.toEqual([]);
  });
  it("passes hidden={false} and inert={false}, and near classes that do not hide", async () => {
    const base = await inspectSource(table);
    for (const cell of [
      "<td hidden={false}>one</td>",
      "<td inert={false}>one</td>",
      '<td className="scale-95 text-[11px] opacity-[0.8]">one</td>',
    ])
      expect(compareWords(base, await inspectSource(table.replace("<td>one</td>", cell))), cell).toEqual([]);
    for (const cell of ["<td hidden={true}>one</td>", "<td inert={true}>one</td>"])
      expect(compareWords(base, await inspectSource(table.replace("<td>one</td>", cell))), cell).not.toEqual([]);
  });
});

describe("figure gate G2 and G1 on a figure whose svgs are all aria-hidden (batch 11 closing)", () => {
  // The shape of F2D figure@2749: a visible heading, then tiles of words, each
  // beside a decorative svg that is aria-hidden.
  const tile = (svg: string, words: string) =>
    `<div className="flex gap-3"><svg viewBox="0 0 72 44" aria-hidden="true">${svg}</svg><div><strong>${words}</strong> <span>are traps.</span></div></div>`;
  const recall = (heading: string, tiles: string, wrap = (s: string) => s) =>
    `Intro.\n\n<figure className="my-6" aria-labelledby="recall-title">\n${wrap(`  ${heading}\n  <div className="grid">${tiles}</div>`)}\n</figure>\n\nOutro.\n`;
  const heading = '<div id="recall-title" className="mb-2 text-sm font-semibold">Traps at a glance</div>';
  const tiles = tile('<text x="36" y="15">int x = 0</text><line x1="8" y1="12" x2="64" y2="12" />', "Static locals") +
    tile('<text x="36" y="15">+VECTORS=</text>', "Plusargs");
  const plain = recall(heading, tiles);
  const redrawn = recall(
    '<div id="recall-title" className="fig-titlebar">Traps at a glance</div>',
    tiles
      .replace(/<svg viewBox="0 0 72 44" aria-hidden="true">/g, '<svg viewBox="0 0 72 44" width="90" aria-hidden="true"><defs><linearGradient id="g1" className="fig-grad-rest"><stop offset="0" className="fig-stop-top" /></linearGradient></defs><rect x="2" y="2" width="68" height="40" fill="url(#g1)" />')
      .replace(/className="flex gap-3"/g, 'className="flex gap-3 rounded-lg bg-card/70"'),
    (s) => `<div className="glass-liquid fig-panel">\n${s.replace('<div className="grid">', '<div className="fig-stage"><div className="grid">').replace(/<\/div>$/, "</div></div>")}\n</div>`,
  );

  it("passes the base against itself (it failed with 'missing drawing or incorrect title strip')", async () => {
    const base = await inspectSource(plain);
    expect(base.visuals[0].kind).toBe("drawing");
    expect(base.visuals[0].words.versions).toEqual([]);
    expect(compareWords(base, base)).toEqual([]);
  });

  it("passes the redrawn figure: new paint inside the hidden svgs, the heading now a fig-titlebar strip", async () => {
    expect(compareWords(await inspectSource(plain), await inspectSource(redrawn))).toEqual([]);
  });

  it("fails one changed word, two words swapped, a word added inside a hidden svg, and a changed heading", async () => {
    const base = await inspectSource(plain);
    for (const changed of [
      redrawn.replace("Static locals", "Static local"),
      redrawn.replace("Static locals", "locals Static"),
      redrawn.replace(">int x = 0<", ">int x = 1<"),
      redrawn.replace('<rect x="2" y="2"', '<text x="4" y="40">new</text><rect x="2" y="2"'),
      redrawn.replace(">Traps at a glance<", ">Traps at a look<"),
      redrawn.replace('aria-labelledby="recall-title"', 'aria-label="Traps"'),
    ])
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
  });

  it("fails when a drawing that was announced at base is now hidden", async () => {
    const announced = plain.replace('<svg viewBox="0 0 72 44" aria-hidden="true">', '<svg viewBox="0 0 72 44" role="img" aria-label="x">');
    expect(compareWords(await inspectSource(announced), await inspectSource(plain))).not.toEqual([]);
  });

  it("fails words moved, in order, from the visible HTML into an aria-hidden svg, and back", async () => {
    const base = await inspectSource(plain);
    const svgWords = '<text x="36" y="15">int x = 0</text>';
    // The same words in the same order: "Static locals" now lies in the hidden svg before it.
    const moved = redrawn
      .replace(svgWords, `${svgWords}<text x="36" y="30">Static locals</text>`)
      .replace("<strong>Static locals</strong>", "<strong></strong>");
    expect(moved).not.toBe(redrawn);
    const failures = compareWords(base, await inspectSource(moved));
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain("silent[4] differs");
    expect(compareWords(await inspectSource(moved), base)).not.toEqual([]);
  });

  it("fails the same move beside an announced drawing", async () => {
    const beside = (hidden: string, note: string) =>
      `Intro.\n\n<figure>\n  <svg viewBox="0 0 10 10" role="img" aria-label="Clocks"><text>clk</text></svg>\n  <svg viewBox="0 0 10 10" aria-hidden="true"><text>edge</text>${hidden}</svg>\n  <div>${note}</div>\n</figure>\n\nOutro.\n`;
    const base = await inspectSource(beside("", "sampled here"));
    expect(compareWords(base, await inspectSource(beside('<rect width="4" height="4" />', "sampled here")))).toEqual([]);
    expect(compareWords(base, await inspectSource(beside("<text>sampled here</text>", "")))).toEqual([
      expect.stringContaining("words moved into or out of an aria-hidden svg"),
    ]);
  });

  const row = (htmlText: string | null, drawingWords: unknown[] = []) => [{
    key: "drawing", name: "Recall", panel: true, hasStage: true, hasTokens: true, unstyled: 0,
    titleStrip: true, recap: false, controlOnly: false, paint: "", drawingWords, htmlText,
  }];
  it("G1 reads it as the new look when the page shows the source's words in order, and as old when they differ", async () => {
    const [source] = (await inspectSource(redrawn)).visuals;
    const text = "Traps at a glance int x = 0 Static locals are traps. +VECTORS= Plusargs are traps.";
    expect(reconcile([source], row(text))[0]).toMatchObject({ stale: false, look: "new look" });
    for (const [changed, words] of [
      [text.replace("Static locals", "Static local"), []],
      [text.replace("Static locals", "locals Static"), []],
      [null, []],
      [text, [{ titles: [], descriptions: [], words: ["int x = 0"] }]],
    ] as const)
      expect(reconcile([source], row(changed, [...words]))[0]).toMatchObject({ stale: true, look: "old" });
  });
});

describe("figure gate G2 on a title strip made from a visible heading (batch 11 closing)", () => {
  // The shape of E-PERF-1 figure@59 at base: a plain <p> heading above an
  // announced svg with an aria-label and no <title>.
  const svg = '<svg viewBox="0 0 340 40" role="img" aria-label="Three clocks"><text x="0" y="20">wait</text><text x="70" y="20">simulate</text></svg>';
  const fig = (inner: string) => `Intro.\n\n<figure className="my-6">\n  ${inner}\n</figure>\n\nOutro.\n`;
  const plain = fig(`<p className="mb-2 text-sm font-semibold">Three clocks of one regression job</p>\n  ${svg}`);
  const panel = (head: string) => fig(`<div className="glass-liquid fig-panel">\n  ${head}\n  <div className="fig-stage">${svg}</div>\n  </div>`);
  // The hand-made strip of the batch: a <p> with a wordless indicator span.
  const handMade = panel('<p className="m-0 flex items-center gap-2.5 border-b px-3.5 py-2 text-sm font-semibold"><span className="h-2 w-2 rounded-sm bg-tier-current" style={{ boxShadow: "0 0 10px hsl(var(--tier-current) / 0.8)" }} />Three clocks of one regression job</p>');
  const strip = panel('<p className="fig-titlebar">Three clocks of one regression job</p>');

  it("passes the heading that now carries fig-titlebar (it failed as 'incorrect title strip'), with or without the removed indicator span", async () => {
    const base = await inspectSource(plain);
    expect(compareWords(base, await inspectSource(handMade))).toEqual([]);
    const current = await inspectSource(strip);
    expect(current.visuals[0].words.strips).toEqual(["Three clocks of one regression job"]);
    expect(compareWords(base, current)).toEqual([]);
    expect(compareWords(await inspectSource(handMade), current)).toEqual([]);
  });

  it("passes a base that already holds the heading strip, against itself and against the strip changed back to a plain heading", async () => {
    const released = await inspectSource(strip);
    expect(compareWords(released, released)).toEqual([]);
    expect(compareWords(released, await inspectSource(plain))).toEqual([]);
    expect(compareWords(released, await inspectSource(strip.replace("one regression", "a regression")))).not.toEqual([]);
  });

  it("passes F2D's shape: a heading div with an id that keeps its tag, id and words", async () => {
    const base = await inspectSource(fig(`<div id="t1" className="mb-2">Title words</div>\n  ${svg}`));
    expect(compareWords(base, await inspectSource(fig(`<div className="fig-panel"><div id="t1" className="fig-titlebar">Title words</div>\n  ${svg}</div>`)))).toEqual([]);
  });

  it("still fails a strip whose words are not in the base, one that repeats words already shown, and one that changes tag, id, place, visibility or how its words are read", async () => {
    const base = await inspectSource(plain);
    for (const changed of [
      strip.replace(">Three clocks of one regression job<", ">Three clocks of a regression job<"),
      panel('<p className="fig-titlebar">Three clocks</p><p>Three clocks of one regression job</p>'),
      panel('<p className="fig-titlebar">Three clocks of one regression job</p><p>Three clocks of one regression job</p>'),
      panel('<div className="fig-titlebar">Three clocks of one regression job</div>'),
      panel('<p id="t" className="fig-titlebar">Three clocks of one regression job</p>'),
      fig(`<div className="glass-liquid fig-panel">\n  <div className="fig-stage">${svg}</div>\n  <p className="fig-titlebar">Three clocks of one regression job</p>\n  </div>`),
      panel('<p className="fig-titlebar sr-only">Three clocks of one regression job</p>'),
      panel('<p className="fig-titlebar">Three clocks of one regression job</p><p className="fig-titlebar">Three clocks of one regression job</p>'),
    ])
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
    // A strip read differently from the base heading: a changed name or role,
    // a tooltip, the strip or a child holding its words hidden (closing review).
    const W = "Three clocks of one regression job";
    for (const changed of [
      panel(`<p className="fig-titlebar" aria-hidden="true">${W}</p>`),
      panel(`<p className="fig-titlebar" aria-label="Other words">${W}</p>`),
      panel(`<p className="fig-titlebar" role="presentation">${W}</p>`),
      panel(`<p className="fig-titlebar" title="tooltip words">${W}</p>`),
      panel(`<p className="fig-titlebar"><span aria-hidden="true">${W}</span></p>`),
      panel(`<p className="fig-titlebar"><span className="sr-only">${W}</span></p>`),
      panel(`<p className="fig-titlebar"><span className="hidden">${W}</span></p>`),
    ])
      expect(compareWords(base, await inspectSource(changed)), changed).not.toEqual([]);
    // A strip made from a hidden base heading is not a visible heading.
    const hiddenBase = await inspectSource(plain.replace('className="mb-2 text-sm font-semibold"', 'className="sr-only"'));
    expect(compareWords(hiddenBase, await inspectSource(strip))).not.toEqual([]);
    // A strip with words of a base without that heading.
    const noHeading = await inspectSource(fig(svg));
    expect(compareWords(noHeading, await inspectSource(strip))).not.toEqual([]);
  });

  it("keeps the strip made from a <title>", async () => {
    const titled = (s: string) => fig(`${s}<svg viewBox="0 0 10 10" role="img" aria-labelledby="tt"><title id="tt">Clocks</title><text>a</text></svg>`);
    const base = await inspectSource(titled(""));
    expect(compareWords(base, await inspectSource(titled('<div className="fig-titlebar" aria-hidden="true">Clocks</div>')))).toEqual([]);
    expect(compareWords(base, await inspectSource(titled('<div className="fig-titlebar" aria-hidden="true">Clock</div>')))).not.toEqual([]);
  });
});

describe("figure gate G6 on recap pictures at 1280 (batch 11 closing)", () => {
  // B-AXI-1 svg@388: 13-unit text in a 360-unit viewBox, drawn in a 279 px cell.
  const view = (size: number, theme = "light") => ({
    width: 1280, theme, rows: [{ name: "AW handshake and WLAST", line: 388 }],
    recapTexts: [{ index: 0, label: "✓ AW handshake", size, width: 279.1 }],
  });
  it("fails 13-unit text in a 360-unit recap picture at 1280 (10.08 px) and passes it at 11 px or more", () => {
    const small = recapText([view((13 * 279.1) / 360)]);
    expect(small.measured).toBe(1);
    expect(small.small).toHaveLength(1);
    expect(small.small[0]).toMatchObject({ width: 1280, theme: "light", line: 388, figure: "AW handshake and WLAST" });
    expect(small.small[0].size).toBeCloseTo(10.08, 2);
    expect(recapText([view(11.05)]).small).toEqual([]);
  });
  it("reads the light view, takes an exception, and measures nothing without a 1280 view", () => {
    expect(recapText([view(12, "light"), view(9, "dark")]).small).toEqual([]);
    expect(recapText([view(9, "dark")]).small).toHaveLength(1);
    expect(recapText([view(10.08)], () => true).small).toEqual([]);
    expect(recapText([{ ...view(9), width: 1440 }])).toMatchObject({ measured: 0, small: [] });
  });
  it("measures the text of a recap picture in the page and leaves out one marked wide", () => {
    document.body.innerHTML = `
      <section data-gate-item="0"><svg viewBox="0 0 360 130"><text style="font-size:13px">✓ AW handshake</text><text style="font-size:13px">→</text><title>t</title></svg></section>
      <section data-gate-item="1"><svg viewBox="0 0 360 130" data-recap-picture="wide"><text style="font-size:13px">✓ AR handshake</text></svg></section>
      <section data-gate-item="2"><div data-recap-picture="wide"><svg viewBox="0 0 360 130"><text style="font-size:13px">✓ B</text></svg></div></section>`;
    const rect = { x: 0, y: 0, left: 0, top: 0, width: 279.1, height: 20, right: 279.1, bottom: 20, toJSON() { return this; } };
    for (const e of document.querySelectorAll("svg, text")) {
      (e as unknown as { getBoundingClientRect: () => typeof rect }).getBoundingClientRect = () => rect;
      (e as unknown as { getScreenCTM: () => object }).getScreenCTM = () => ({ a: 279.1 / 360, b: 0, c: 0, d: 279.1 / 360 });
    }
    const sizes = recapTextSizes([{ index: 0, domIndex: 0 }, { index: 1, domIndex: 1 }, { index: 2, domIndex: 2 }]);
    expect(sizes).toHaveLength(1);
    expect(sizes[0]).toMatchObject({ index: 0, label: "✓ AW handshake" });
    expect(sizes[0].size).toBeCloseTo(10.08, 2);
  });
});

describe("figure gate G6 on recap pictures in the narrowest two-column cell (batch 13)", () => {
  const narrow = (size: number, viewport = 687, cell = 318.5) =>
    ({ index: 0, label: "AW handshake", size, width: cell - 40, viewport, cell });
  const view = (texts: ReturnType<typeof narrow>[]) => ({
    width: 1280, theme: "light", rows: [{ name: "Recap", line: 388 }],
    recapTexts: [{ index: 0, label: "AW handshake", size: 11.3, width: 279.1 }], recapNarrow: texts,
  });
  it("fails a text that is under 11 px only there, at that viewport, unless an exception names it", () => {
    const recap = recapText([view([narrow(10.91)])]);
    expect(recap.small).toEqual([]);
    expect(recap.narrow.small).toEqual([expect.objectContaining({ width: 687, theme: "light", figure: "Recap", line: 388, size: 10.91 })]);
    expect(recapText([view([narrow(11.02)])]).narrow.small).toEqual([]);
    const asked: unknown[] = [];
    const accepted = recapText([view([narrow(10.91)])], (gate: string, e: { width: number }, value: number) => {
      asked.push([gate, e.width, value]);
      return true;
    });
    expect(accepted.narrow.small).toEqual([]);
    expect(asked).toEqual([["G6", 687, 10.91]]);
  });
  it("reports both views, with the viewport and cell width of the narrow one", () => {
    expect(recapSummary(recapText([view([narrow(10.91)])]))).toBe(
      "recap pictures at 1280: 1 texts (min 11.30 px), 0 under 11 px; in the narrowest two-column cell below 1280: " +
      "1 texts (min 10.91 px), 1 under 11 px (Recap@388), at viewport 687 (cell 318.5 px)");
    expect(recapSummary(recapText([view([])]))).toContain("below 1280: none measured (one column at every width)");
  });

  it("reports kit-drawn text under 11 px as a kit note, not as a finding of the lesson", () => {
    const kit = (size: number) => ({ index: 0, label: "SCB", size, width: 279.1, kit: "block" });
    const recap = recapText([{
      width: 1280, theme: "light", rows: [{ name: "Two streams in", line: 606 }],
      recapTexts: [kit(8.62), kit(9.1), kit(11.4), { index: 0, label: "by hand", size: 10.4, width: 279.1 }],
      recapNarrow: [{ ...kit(8.62), viewport: 686, cell: 318 }],
    }]);
    expect(recap.small).toEqual([expect.objectContaining({ label: "by hand", size: 10.4 })]);
    expect(recap.kit).toHaveLength(2);
    expect(recap.narrow.small).toEqual([]);
    expect(recapSummary(recap)).toBe(
      "recap pictures at 1280: 4 texts (min 8.62 px), 1 under 11 px (Two streams in@606), 2 kit-drawn under 11 px (kit note); " +
      "in the narrowest two-column cell below 1280: 1 texts (min 8.62 px), 0 under 11 px, 1 kit-drawn under 11 px (kit note), at viewport 686 (cell 318.0 px)");
    expect(recapKitNotes(recap)).toEqual([
      { gate: "G6", figure: "Two streams in", line: 606, theme: "light", width: 1280, value: 8.62,
        label: "recap picture, 2 block kit texts under 11 px, smallest" },
      { gate: "G6", figure: "Two streams in", line: 606, theme: "light", width: 686, value: 8.62,
        label: "recap picture, 1 block kit text under 11 px, smallest" },
    ]);
    expect(recapKitNotes(recapText([view([narrow(10.91)])]))).toEqual([]);
  });
  it("names the kit part that drew a recap text", () => {
    document.body.innerHTML =
      '<div data-gate-item="0"><figure data-figure-kit="block"><svg viewBox="0 0 100 50"><text>SCB</text></svg></figure></div>' +
      '<div data-gate-item="1"><svg viewBox="0 0 100 50"><text>by hand</text></svg></div>';
    const box = { width: 100, height: 20, top: 0, left: 0, right: 100, bottom: 20, x: 0, y: 0, toJSON: () => ({}) };
    for (const e of document.querySelectorAll("svg,text")) {
      (e as unknown as { getBoundingClientRect: () => typeof box }).getBoundingClientRect = () => box;
      (e as unknown as { getScreenCTM: () => { c: number; d: number } }).getScreenCTM = () => ({ c: 0, d: 1 });
    }
    expect(recapTextSizes([{ index: 0, domIndex: 0 }, { index: 1, domIndex: 1 }]).map((t: { kit: string | null }) => t.kit))
      .toEqual(["block", null]);
  });

  // A page whose first recap card has two columns from `from` px up, in a cell
  // of half the viewport, and whose second card never has two columns.
  const page = (from: number) => {
    document.body.innerHTML = ["0", "1"].map((id) => `
      <section aria-label="Visual recap: ${id}"><div>
        <div><svg data-gate-item="${id}" viewBox="0 0 300 100"><text style="font-size:12px">word ${id}</text></svg></div>
        <div>rule</div></div></section>`).join("");
    const sizes: number[] = [];
    let width = 1280;
    document.querySelectorAll("section").forEach((section, card) => {
      const two = () => card === 0 && width >= from;
      const cell = () => (two() ? width / 2 : width);
      const box = (left: number, w: number) => new DOMRect(left, 0, w, 20);
      const [picture, rule] = [...section.firstElementChild!.children];
      picture.getBoundingClientRect = () => box(0, cell());
      rule.getBoundingClientRect = () => box(two() ? width / 2 : 0, cell());
      for (const e of section.querySelectorAll("svg, text")) {
        e.getBoundingClientRect = () => box(0, cell());
        (e as unknown as { getScreenCTM: () => object }).getScreenCTM = () => ({ a: cell() / 300, b: 0, c: 0, d: cell() / 300 });
      }
    });
    Object.defineProperty(document, "fonts", { configurable: true, value: { ready: Promise.resolve() } });
    return {
      sizes,
      setViewportSize: async (size: { width: number; height: number }) => { width = size.width; sizes.push(width); },
      evaluate: async (fn: (arg?: unknown) => unknown, arg?: unknown) => fn(arg),
    };
  };
  const items = [{ index: 4, domIndex: 0 }, { index: 7, domIndex: 1 }];
  it("finds the narrowest two-column viewport, measures there, and sets the viewport back", async () => {
    const fake = page(607);
    const texts = await narrowRecapTexts(fake, items, { width: 1280, height: 1000 });
    expect(texts).toEqual([expect.objectContaining({ index: 4, label: "word 0", viewport: 607, cell: 303.5 })]);
    expect(texts[0].size).toBeCloseTo((12 * 303.5) / 300, 5);
    expect(Math.max(...fake.sizes.slice(0, -1))).toBe(1279);
    expect(fake.sizes.at(-1)).toBe(1280);
  });
  it("measures nothing for a card that has two columns only from 1280 up", async () => {
    const fake = page(1280);
    expect(await narrowRecapTexts(fake, items, { width: 1280, height: 1000 })).toEqual([]);
    expect(fake.sizes.at(-1)).toBe(1280);
  });
});

describe("figure gate G14 under S19: no pixel floor for a visual already in the new look (batch 13)", () => {
  const pixels = Buffer.from([30, 30, 30]).toString("base64");
  const redrawn = Buffer.from([180, 180, 180]).toString("base64");
  const run = (before: object | undefined, now = pixels) => {
    const view = {
      rows: [{ name: "Trace", line: 20, domIndex: 0, hasStage: true, hasTokens: true }],
      width: 1440, pixels: [], audits: { 0: { findings: [], depth: true, focus: 1 } },
      artwork: { 0: { parts: [now], partKinds: ["own"] } },
    };
    const art = before ? { 0: before } : {};
    return auditResults([{ ...view, theme: "dark" }, { ...view, theme: "light" }], { artwork: { dark: art, light: art } }, "", []).G14 as
      { status: string; summary: string; details: { value: string }[] };
  };
  it("raises nothing for 0% change when the base is in the new look, and says how many visuals that was", () => {
    const gate = run({ parts: [pixels], look: "new look" });
    expect(gate.status).toBe("PASS");
    expect(gate.summary).toBe("2 visual views checked, 0 findings, pixel floor not applied to 1 visual already in the new look at the base");
  });
  it("keeps the floor for a base in the old look, a kit-drawn one, and a base file without the look", () => {
    for (const look of [{ look: "old" }, { look: "kit-drawn, not redesigned" }, { look: null }, {}]) {
      const gate = run({ parts: [pixels], ...look });
      expect(gate.status, JSON.stringify(look)).toBe("FAIL");
      expect(gate.details[0].value).toBe("0.00% changed (floor 5.5%)");
      expect(gate.summary).not.toContain("not applied");
      expect(run({ parts: [pixels], ...look }, redrawn).status).toBe("PASS");
    }
  });
  it("still fails a missing capture, whatever look is recorded", () => {
    for (const before of [undefined, { look: "new look" }]) {
      const gate = run(before);
      expect(gate.status).toBe("FAIL");
      expect(gate.details[0].value).toBe("missing comparable art capture");
      expect(gate.summary).not.toContain("not applied");
    }
  });
  it("records the look G1 reads beside each captured drawing", () => {
    const artwork = { 0: { parts: [pixels] }, 2: { parts: [] } };
    recordLooks(artwork, [{ look: "new look" }, { look: "controls only" }, { look: "old" }]);
    expect(artwork).toEqual({ 0: { parts: [pixels], look: "new look" }, 2: { parts: [], look: "old" } });
  });
});

describe("figure gate G1 on a panel inside a bare wrapper (batch 13)", () => {
  const panel = '<section class="fig-panel"><div class="fig-stage border-fig-cyan"></div></section>';
  const panelOf = (inner: string) => {
    document.body.innerHTML = `<div data-lesson-article><div data-mdx-interactive="Axi">${inner}</div></div>`;
    const slot = document.querySelector("[data-mdx-interactive]")!;
    slot.getBoundingClientRect = () => ({ toJSON: () => ({}) }) as DOMRect;
    const [row] = inventory();
    return row.panel;
  };
  it("steps through wrappers with no class, no style and one element child", () => {
    expect(panelOf(panel)).toBe(true);
    expect(panelOf(`<div data-testid="axi">${panel}</div>`)).toBe(true);
    expect(panelOf(`<div data-testid="axi"><div>${panel}</div></div>`)).toBe(true);
    expect(panelOf(`<div style="display: contents"><div data-testid="axi">${panel}</div></div>`)).toBe(true);
  });
  it("still stops at a wrapper that has a class, a style or a second child, and at an old frame", () => {
    for (const inner of [
      `<div class="rounded-xl border">${panel}</div>`,
      `<div style="padding: 4px">${panel}</div>`,
      `<div data-testid="axi">${panel}<p>more</p></div>`,
      '<div data-testid="axi"><section class="rounded-xl border"><div class="fig-stage"></div></section></div>',
      '<div data-testid="axi"></div>',
    ])
      expect(panelOf(inner), inner).toBe(false);
  });
});

describe("G16 ramp rims", () => {
  // A 20 x 40 picture: a light body with two 4 px rims, rank 1 at rows 10 to 13 and rank 2 (darker) at rows 30 to 33.
  const body = [245, 246, 248], first = [200, 220, 240], second = [120, 160, 220];
  const width = 20, height = 40;
  const data = Buffer.alloc(3 * width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const colour = y >= 10 && y <= 13 ? first : y >= 30 && y <= 33 ? second : body;
    data.set(colour, 3 * (y * width + x));
  }
  const picture = { data, info: { width, height } };
  const entry = (rank: number, y: number, expected: number[] | null, reach?: number) => ({
    rank, group: "0/border-t/", expected, ...(reach ? { reach } : {}), label: "step " + rank, kit: false,
    samples: [[5, y], [10, y], [15, y]],
  });

  it("finds a rim by its colour when the card moved a few rows after the points were measured", async () => {
    const { rampFindings } = await import("../../scripts/figure-gates/audit.cjs");
    // Without the rim's colour the second point reads the card's body, lighter than rank 1: a false finding.
    expect(rampFindings([entry(1, 11, null), entry(2, 27, null)], picture, "light")).toHaveLength(1);
    // With it, the sample three rows above the rim finds the rim: the ramp is in order.
    expect(rampFindings([entry(1, 11, first, 4), entry(2, 27, second, 4)], picture, "light")).toEqual([]);
  });

  it("drops a rim sample when the rim is out of reach, and still reports a ramp that is out of order", async () => {
    const { rampFindings } = await import("../../scripts/figure-gates/audit.cjs");
    expect(rampFindings([entry(1, 11, first, 4), entry(2, 20, second, 4)], picture, "light")).toEqual([]);
    // Ranks swapped: rank 1 is the darker rim, so in light the ramp gets lighter with rank.
    const swapped = rampFindings([entry(1, 31, second, 4), entry(2, 11, first, 4)], picture, "light");
    expect(swapped).toHaveLength(1);
    expect(swapped[0]).toMatchObject({ gate: "G16", label: "ramp 1 → 2" });
  });
});

describe("figure gate waits on a loaded machine (batch 13)", () => {
  it("multiplies a wait by FIGURE_GATE_SLOW between 1 and 10, and leaves it alone otherwise", () => {
    expect(slow(30000, {})).toBe(30000);
    expect(slow(30000, { FIGURE_GATE_SLOW: "3" })).toBe(90000);
    expect(slow(45000, { FIGURE_GATE_SLOW: "2.5" })).toBe(112500);
    const env = (value: string) => ({ FIGURE_GATE_SLOW: value }) as unknown as NodeJS.ProcessEnv;
    expect(factor(env("40"))).toBe(10);
    for (const value of ["0", "0.5", "-2", "fast", ""]) expect(factor(env(value))).toBe(1);
  });
});
