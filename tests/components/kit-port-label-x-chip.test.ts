import { describe, expect, it } from "vitest";

import { portLabelBaseline } from "@/components/visual-system/BlockDiagram";
import { valueStyles } from "@/components/visual-system/visual-language";

describe("portLabelBaseline", () => {
  it("lifts a container's left and right port labels above the port's wire", () => {
    // 9 px text: with its baseline 6 above the port, the ink ends above a wire drawn at the port's y.
    expect(portLabelBaseline("left", [100, 200], true)).toBe(194);
    expect(portLabelBaseline("right", [100, 200], true)).toBe(194);
  });

  it("keeps a part's left and right port labels level with the port", () => {
    expect(portLabelBaseline("left", [100, 200])).toBe(203);
    expect(portLabelBaseline("right", [100, 200], false)).toBe(203);
  });

  it("leaves top and bottom labels where they were", () => {
    for (const onContainer of [false, true]) {
      expect(portLabelBaseline("top", [100, 200], onContainer)).toBe(216);
      expect(portLabelBaseline("bottom", [100, 200], onContainer)).toBe(191);
    }
  });
});

describe("valueStyles.unknown", () => {
  it("writes X in rose-800 on the light hatch and keeps rose-200 in dark", () => {
    const classes = valueStyles.unknown.className.split(/\s+/);
    expect(classes).toContain("text-rose-800");
    expect(classes).not.toContain("text-rose-700");
    expect(classes).toContain("dark:text-rose-200");
  });
});
