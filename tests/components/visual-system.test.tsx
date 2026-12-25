import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BlockDiagram, pointAlong } from "@/components/visual-system/BlockDiagram";
import { bandOutlineGaps, BUS_TEXT_PX, busTextLength, CycleWaveform, MARKER_GLYPH_BASELINE, MARKER_GLYPH_BASELINE_LABELLED, MARKER_SHORT_BASELINE } from "@/components/visual-system/CycleWaveform";
import { HintLadder } from "@/components/visual-system/HintLadder";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";

describe("SegmentedControl", () => {
  function Harness() {
    const [v, setV] = useState<"a" | "b" | "c">("a");
    return (
      <SegmentedControl
        label="Mode"
        value={v}
        onChange={setV}
        options={[
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
          { value: "c", label: "Gamma" },
        ]}
      />
    );
  }

  it("is a radio group with roving tabindex and arrow-key selection", () => {
    render(<Harness />);
    const group = screen.getByRole("radiogroup", { name: "Mode" });
    const radios = within(group).getAllByRole("radio");
    expect(radios.map((r) => r.getAttribute("tabindex"))).toEqual(["0", "-1", "-1"]);
    fireEvent.keyDown(radios[0], { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Beta" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Beta" }), { key: "End" });
    expect(screen.getByRole("radio", { name: "Gamma" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Gamma" }), { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Alpha" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("CycleWaveform", () => {
  it("exposes sampled values in a screen-reader table and toggles editable bits from the keyboard", () => {
    const toggles: string[] = [];
    render(
      <CycleWaveform
        title="Handshake"
        caption="Values are sampled at each rising edge."
        edges={4}
        signals={[
          { name: "clk", kind: "clock" },
          { name: "req", kind: "bit", values: [0, 1, 1, 0], editable: true },
          { name: "data", kind: "bus", values: ["X", 5, 5, 7] },
        ]}
        markers={[{ edge: 2, tone: "fail", label: "attempt 1 fails" }]}
        onToggle={(s, k) => toggles.push(`${s}@${k}`)}
      />,
    );
    const table = screen.getByRole("table");
    expect(within(table).getByRole("row", { name: /req/ })).toHaveTextContent("req0110");
    expect(within(table).getByRole("row", { name: /data/ })).toHaveTextContent("dataX557");
    const cell = screen.getByRole("button", { name: "req at edge 1: 1. Toggle." });
    expect(cell).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(cell, { key: "Enter" });
    expect(toggles).toEqual(["req@1"]);
  });
});

describe("CycleWaveform highlight bands", () => {
  it("draws the info band with figure tokens only: the info tint and the info accent hairline, no literal sky", () => {
    const { container } = render(
      <CycleWaveform
        title="Info band"
        caption="A highlight band over the cycles."
        edges={3}
        signals={[
          { name: "clk", kind: "clock" },
          { name: "req", kind: "bit", values: [0, 1, 0] },
        ]}
        highlights={[{ from: 0, to: 0, tone: "info" }]}
      />,
    );
    const band = container.querySelector("rect.fig-band");
    expect(band).not.toBeNull();
    const classes = band!.getAttribute("class") ?? "";
    expect(classes).toContain("fill-fig-info-fill");
    expect(classes).toContain("stroke-info/80");
    expect(classes).not.toMatch(/sky-/);
  });

  it("keeps the attempt, fail and pass bands as they were", () => {
    const { container } = render(
      <CycleWaveform
        title="Bands"
        caption="A highlight band over the cycles."
        edges={4}
        signals={[{ name: "clk", kind: "clock" }]}
        highlights={[
          { from: 0, to: 0, tone: "attempt" },
          { from: 1, to: 1, tone: "fail" },
          { from: 2, to: 2, tone: "pass" },
        ]}
      />,
    );
    const classes = [...container.querySelectorAll("rect.fig-band")].map((band) => band.getAttribute("class"));
    expect(classes).toEqual([
      "fig-band fill-fig-cyan-fill stroke-fig-cyan/40",
      "fig-band fill-fig-rose-fill stroke-fig-rose/40",
      "fig-band fill-fig-emerald-fill stroke-fig-emerald/40",
    ]);
  });

  it("sets every marker's short label clear of each band's top outline, for every band tone", () => {
    const { container } = render(
      <CycleWaveform
        title="Labels over bands"
        caption="Marker labels above highlight bands."
        edges={4}
        signals={[{ name: "clk", kind: "clock" }]}
        highlights={[
          { from: 0, to: 0, tone: "info" },
          { from: 1, to: 1, tone: "attempt" },
          { from: 2, to: 2, tone: "fail" },
          { from: 3, to: 3, tone: "pass" },
        ]}
        markers={[0, 1, 2, 3].map((edge) => ({ edge, tone: "info" as const, label: `edge ${edge}`, short: "wdg" }))}
      />,
    );
    const bandTops = [...container.querySelectorAll("rect.fig-band")].map((band) => Number(band.getAttribute("y")));
    expect(bandTops).toHaveLength(4);
    const labels = [...container.querySelectorAll("text")].filter((t) => t.textContent === "wdg");
    expect(labels).toHaveLength(4);
    for (const label of labels) {
      const baseline = Number(label.getAttribute("y"));
      expect(baseline).toBe(MARKER_SHORT_BASELINE);
      // A 9 px label's text box ends 2 px below its baseline; the 1 px outline starts 0.5 px above the band top.
      for (const top of bandTops) expect(baseline + 2).toBeLessThanOrEqual(top - 0.5);
    }
    // The glyphs move up with the labels: a 13 px glyph's ink ends about 0.7 px below its baseline, a 9 px label's starts about 7 px above its own.
    const glyphs = [...container.querySelectorAll("text")].filter((t) => t.textContent === "●");
    expect(glyphs).toHaveLength(4);
    for (const glyph of glyphs) expect(Number(glyph.getAttribute("y"))).toBe(MARKER_GLYPH_BASELINE_LABELLED);
    expect(MARKER_SHORT_BASELINE - 7 - (MARKER_GLYPH_BASELINE_LABELLED + 0.7)).toBeGreaterThanOrEqual(1.5);
  });

  it("draws a waveform without short labels exactly as before: glyph baseline 14, bands from y 26", () => {
    const { container } = render(
      <CycleWaveform
        title="No labels"
        caption="Markers without short labels."
        edges={2}
        signals={[{ name: "clk", kind: "clock" }]}
        highlights={[{ from: 0, to: 1, tone: "info" }]}
        markers={[{ edge: 0, tone: "pass", label: "passes" }]}
      />,
    );
    expect(container.querySelector("rect.fig-band")?.getAttribute("y")).toBe("26");
    const glyph = [...container.querySelectorAll("text")].find((t) => t.textContent === "✓");
    expect(glyph?.getAttribute("y")).toBe(String(MARKER_GLYPH_BASELINE));
    expect(MARKER_GLYPH_BASELINE).toBe(14);
  });

  it("leaves a gap in a band's side outline where it crosses a bus value, and only there", () => {
    // "NONSEQ" from x 100: 6 mono characters at 11 px, 39.6 wide. The band's left side at 104 crosses it; its right side at 160 does not.
    const gaps = bandOutlineGaps([{ x0: 104, x1: 160 }, { x0: 200, x1: 240 }], [{ x: 100, text: "NONSEQ", mid: 50 }]);
    expect(gaps[1]).toEqual([]);
    expect(gaps[0]).toHaveLength(1);
    const g = gaps[0][0];
    expect(g.x).toBeCloseTo(104 - 1.25, 9);
    expect(g.width).toBeCloseTo(2.5, 9);
    // The gap spans the text's height (0.6 em each side of its middle) and 1 px more.
    expect(g.y).toBeCloseTo(50 - 0.6 * BUS_TEXT_PX - 1, 9);
    expect(g.y + g.height).toBeCloseTo(50 + 0.6 * BUS_TEXT_PX + 1, 9);
  });

  it("measures a condensed bus value at the width it is drawn at", () => {
    // Naturally 39.6 wide, to 139.6: a side at 140 crosses its margin. Drawn at 37.8 it ends at 137.8, and the side is clear.
    const band = [{ x0: 60, x1: 140 }];
    expect(bandOutlineGaps(band, [{ x: 100, text: "NONSEQ", mid: 50 }])[0]).toHaveLength(1);
    expect(bandOutlineGaps(band, [{ x: 100, text: "NONSEQ", mid: 50, width: 37.8 }])[0]).toHaveLength(0);
  });

  it("condenses a bus value only when it does not fit at 11 px, and never below its width at 10.5 px", () => {
    // "NONSEQ" is 39.6 px wide at 11 px and 37.8 px at 10.5 px.
    expect(BUS_TEXT_PX).toBe(11);
    expect(busTextLength("NONSEQ", 45)).toBeUndefined();
    expect(busTextLength("NONSEQ", 38.5)).toBe(38.5);
    expect(busTextLength("NONSEQ", 20)).toBeCloseTo(37.8, 9);
    // Characters, not UTF-16 units: one astral character is 6.6 px.
    expect(busTextLength("\u{1D53B}", 7)).toBeUndefined();
  });

  it("gives a tight bus value a textLength, and leaves a roomy one or one whose run is long enough as it is", () => {
    // cycleWidth 44: a one-cycle value in the middle has 44 - 6 - 3 = 35 px. "ABCDEF" needs 39.6 (37.8 at 10.5 px); held for two cycles it has 79.
    const { container } = render(
      <CycleWaveform title="Tight" caption="Bus text." edges={6} signals={[{ name: "d", kind: "bus", values: ["A0", "ABCDEF", "B1", "UVWXYZ", "UVWXYZ", "C2"] }]} />,
    );
    const text = (value: string) => [...container.querySelectorAll("text")].find((t) => t.textContent === value)!;
    expect(Number(text("ABCDEF").getAttribute("textLength"))).toBeCloseTo(37.8, 9);
    expect(text("ABCDEF")).toHaveAttribute("lengthAdjust", "spacingAndGlyphs");
    for (const value of ["A0", "B1", "UVWXYZ", "C2"]) {
      expect(text(value)).toHaveClass("text-[11px]");
      expect(text(value)).not.toHaveAttribute("textLength");
      expect(text(value)).not.toHaveAttribute("lengthAdjust");
    }
  });

  it("masks the band's outline around a crossed bus value, and draws a band that crosses no text as before", () => {
    // cycleWidth 58: edge k is at 76 + 58k + 29, a band starts 0.35 cycle before its edge, and a value changing at edge k-1 is drawn from 11.6 past it, its text 6 further.
    const { container } = render(
      <CycleWaveform
        title="Band over a bus"
        caption="An info band over a bus value."
        edges={4}
        cycleWidth={58}
        signals={[{ name: "HTRANS", kind: "bus", values: ["IDLE", "NONSEQ", "NONSEQ", "SEQ"] }]}
        highlights={[{ from: 2, to: 2, tone: "info" }]}
      />,
    );
    const band = container.querySelector("rect.fig-band")!;
    const maskRef = band.getAttribute("mask");
    expect(maskRef).toMatch(/^url\(#.+-band-0\)$/);
    const mask = container.querySelector(`mask[id="${maskRef!.slice(5, -1)}"]`)!;
    const holes = [...mask.querySelectorAll('rect[fill="black"]')];
    // The band's right side (76 + 116 + 29 + 20.3 = 241.3) runs through "SEQ", drawn from 76 + 116 + 29 + 11.6 + 6 = 238.6; its left side (200.7) crosses no text.
    const bandRight = Number(band.getAttribute("x")) + Number(band.getAttribute("width"));
    const seqX = 76 + 2 * 58 + 29 + 58 * 0.2 + 6;
    expect(bandRight).toBeGreaterThan(seqX);
    expect(bandRight).toBeLessThan(seqX + 3 * 0.6 * BUS_TEXT_PX);
    expect(holes).toHaveLength(1);
    expect(Number(holes[0].getAttribute("x")) + 1.25).toBeCloseTo(bandRight, 6);
    const { container: plain } = render(
      <CycleWaveform title="Band over bits" caption="No bus text." edges={3} signals={[{ name: "req", kind: "bit", values: [0, 1, 0] }]} highlights={[{ from: 1, to: 1, tone: "info" }]} />,
    );
    expect(plain.querySelector("mask")).toBeNull();
    expect(plain.querySelector("rect.fig-band")?.hasAttribute("mask")).toBe(false);
  });
});

describe("BlockDiagram", () => {
  it("makes nodes selectable by keyboard with role tags in their names", () => {
    const picked: string[] = [];
    render(
      <BlockDiagram
        title="Agent"
        width={300}
        height={120}
        nodes={[
          { id: "drv", label: "driver", kind: "driver", x: 10, y: 10, w: 100, h: 50 },
          { id: "sqr", label: "sequencer", kind: "sequencer", x: 180, y: 10, w: 100, h: 50, badge: "active" },
        ]}
        ports={[{ id: "p", nodeId: "drv", side: "right", offset: 0.5, kind: "port" }]}
        edges={[{ id: "e", from: "p", to: "sqr", style: "data", label: "item" }]}
        tokens={[{ edgeId: "e", t: 0.5, label: "txn" }]}
        onSelect={(id) => picked.push(id)}
      />,
    );
    const sqr = screen.getByRole("button", { name: /SQR sequencer, active/ });
    fireEvent.keyDown(sqr, { key: " " });
    expect(picked).toEqual(["sqr"]);
  });

  it("interpolates token positions along multi-segment edges", () => {
    expect(pointAlong([[0, 0], [10, 0], [10, 10]], 0.5)).toEqual([10, 0]);
    expect(pointAlong([[0, 0], [10, 0], [10, 10]], 0.75)).toEqual([10, 5]);
    expect(pointAlong([[0, 0], [10, 0]], 2)).toEqual([10, 0]);
  });
});

describe("HintLadder", () => {
  it("reveals one hint per request and resets on a new key", () => {
    const { rerender } = render(<HintLadder hints={["one", "two"]} resetKey="a" />);
    fireEvent.click(screen.getByRole("button", { name: /Need a hint/ }));
    expect(screen.getByText("one")).toBeInTheDocument();
    expect(screen.queryByText("two")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Another hint/ }));
    expect(screen.getByText("two")).toBeInTheDocument();
    rerender(<HintLadder hints={["one", "two"]} resetKey="b" />);
    expect(screen.queryByText("one")).not.toBeInTheDocument();
  });
});
