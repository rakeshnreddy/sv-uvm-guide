import { describe, expect, it } from "vitest";
import { interactiveWords, openDetailsForEmptyEmbeds } from "../../scripts/figure-gates/browser.cjs";
import { visibleRect } from "../../scripts/figure-gates/pixels.cjs";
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
