import { describe, expect, it } from "vitest";
import {
  componentLookup,
  renderMarkdown,
  trackLesson,
} from "../../scripts/figure-tracker.cjs";

const sources: Record<string, string> = {
  "src/new.tsx": 'export default () => <div className="fig-panel" />;',
  "src/old.tsx": 'export default () => <div className="p-2" />;',
  "src/var.tsx":
    'export default () => <svg className="fill-[hsl(var(--fig-well))]" />;',
  "src/Wrap.tsx":
    'import Inner from "@/inner";\nexport default () => <Inner />;',
  "src/inner.tsx": 'export default () => <div className="fig-stage" />;',
  "src/WrapOld.tsx":
    'import Inner from "@/oldinner";\nexport default () => <Inner />;',
  "src/oldinner.tsx": "export default () => <div />;",
  "src/Deep.tsx":
    'import Wrap from "@/Wrap";\nexport default () => <Wrap />;',
};
const read = (file: string) => sources[file];
const loaders = new Map([
  ["New", "src/new.tsx"],
  ["Old", "src/old.tsx"],
  ["Var", "src/var.tsx"],
  ["Wrap", "src/Wrap.tsx"],
  ["WrapOld", "src/WrapOld.tsx"],
  ["Deep", "src/Deep.tsx"],
  ["InterviewQuestionPlayground", "src/old.tsx"],
]);

// The tracker is plain JavaScript, so its rows are typed here.
type Visual = { status: string; hasFocus: boolean; wrappedFile?: string };
const track = async (lesson: string, mdx: string, baselines: string[] = []) => {
  const tracked = await trackLesson(lesson, mdx, new Set(baselines), loaders, componentLookup(read));
  return { ...tracked, visuals: tracked.visuals as unknown as Visual[] };
};
const statusOf = async (mdx: string, lesson = "T2_X/A/b", base: string[] = []) =>
  (await track(lesson, mdx, base)).visuals.map((v: { status: string }) => v.status);

const drawing = (attrs: string) =>
  `<figure><svg role="img" aria-label="T" ${attrs}><rect ${attrs} /></svg><figcaption>C</figcaption></figure>\n`;

describe("component status", () => {
  it("is new look when the source uses a fig-* token, old look otherwise", async () => {
    expect(await statusOf("<New />\n\n<Var />\n\n<Old />\n")).toEqual([
      "new look",
      "new look",
      "old look",
    ]);
  });

  it("follows a thin wrapper one level and records the wrapped file", async () => {
    const { visuals } = await track("T2_X/A/b", "<Wrap />\n\n<WrapOld />\n");
    expect(visuals.map((v: { status: string }) => v.status)).toEqual([
      "new look",
      "old look",
    ]);
    expect(visuals[0].wrappedFile).toBe("src/inner.tsx");
  });

  it("does not follow a wrapper a second level", async () => {
    expect(await statusOf("<Deep />\n")).toEqual(["old look"]);
  });
});

describe("drawing and kit status", () => {
  it("marks a hand-drawn figure new look only when its attributes use fig tokens", async () => {
    expect(
      await statusOf(
        drawing('className="fig-stage"') + "\n" + drawing('stroke="rgb(8,145,178)"'),
      ),
    ).toEqual(["new look", "old look"]);
  });

  it("ignores a fig- token that only appears in text", async () => {
    expect(await statusOf(drawing('data-note="fig-panel"'))).toEqual(["old look"]);
  });

  it("calls a kit figure kit-drawn and records whether it declares a focus", async () => {
    const { visuals } = await track(
      "T2_X/A/b",
      '<ArchitectureDiagram title="A" nodes={[{ id: "n", label: "N" }]} />\n\n<ArchitectureDiagram title="B" focus="n" nodes={[{ id: "n", label: "N" }]} />\n',
    );
    expect(visuals.map((v: { status: string }) => v.status)).toEqual(["kit-drawn", "kit-drawn"]);
    expect(visuals.map((v: { hasFocus: boolean }) => v.hasFocus)).toEqual([false, true]);
  });
});

describe("released lessons", () => {
  const mdx = "<New />\n\n<Old />\n\n" + drawing("");
  it("marks every visual done for a baseline file, F1A or the explicit released list", async () => {
    for (const [lesson, base] of [
      ["T1_Foundational/F1B/index", ["F1B.released-baseline.json"]],
      ["T1_Foundational/F2A/structs", ["F2A--structs.released-baseline.json"]],
      ["T1_Foundational/F1A_The_Cost_of_Bugs/index", []],
      ["T1_Foundational/F2A_Core_Data_Types/operators-and-expressions", []],
    ] as [string, string[]][])
      expect(await statusOf(mdx, lesson, base)).toEqual(["done", "done", "done"]);
  });

  it("leaves a lesson without a baseline to the source rules", async () => {
    expect(await statusOf(mdx, "T1_Foundational/F1B/index", ["other.released-baseline.json"])).toEqual([
      "new look",
      "old look",
      "old look",
    ]);
  });
});

describe("controls only", () => {
  it("lists the controls-only embed apart and does not count it", async () => {
    const result = await track("T2_X/A/b", "<InterviewQuestionPlayground />\n\n<New />\n");
    expect(result.controls).toHaveLength(1);
    expect(result.visuals).toHaveLength(1);
  });
});

describe("markdown", () => {
  it("marks a lesson finished only when nothing is left", async () => {
    const a = await track("T2_X/A/done", "<New />\n");
    const b = await track("T2_X/A/open", "<New />\n\n<Old />\n");
    const visuals = [...a.visuals, ...b.visuals];
    const md = renderMarkdown([a, b], visuals, []);
    expect(md).toMatch(/\| A\/done \| 0 \| 0 \| 1 \| 0 \| finished \|/);
    expect(md).toMatch(/\| A\/open \| 0 \| 0 \| 2 \| 1 \| open \|/);
    expect(md).toMatch(/\| Old \| 1 \| 1 \|/);
    expect(md).not.toMatch(/\/Users|\/private/);
  });
});
