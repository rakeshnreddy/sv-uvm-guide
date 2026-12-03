import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import InteractiveCostOfBugGraph, {
  CHART_FONT,
  costChartLayout,
  CURSOR_PAD_PX,
  cursorColumn,
  costChartGeometry,
  paintSelectedLast,
  SELECTED_LABEL_EM,
  SELECTED_MARK,
  selectedValueLabel,
  valueLabelEm,
} from "@/components/curriculum/f1/InteractiveCostOfBugGraph";
import {
  COST_STAGES,
  costBarFraction,
  DELAY_EXCEPTION_QUALIFIER,
  DELAY_RANKING_NOTE,
  formatMultiplier,
} from "@/lib/bug-cost-model";

afterEach(() => cleanup());

function reveal() {
  fireEvent.click(screen.getByRole("button", { name: /reveal without predicting/i }));
}

describe("InteractiveCostOfBugGraph: cost / delay toggle", () => {
  it("keeps the toggle and the delay classes hidden until the prediction is answered", () => {
    render(<InteractiveCostOfBugGraph />);
    expect(screen.queryByRole("radiogroup", { name: "Compare the stages by" })).not.toBeInTheDocument();
    for (const s of COST_STAGES) expect(screen.queryByText(s.delay as string)).not.toBeInTheDocument();
  });

  it("starts on the cost view, unchanged, with the toggle beside it", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    const group = screen.getByRole("radiogroup", { name: "Compare the stages by" });
    expect(within(group).getByRole("radio", { name: "Cost" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("img", { name: /Relative cost to fix a bug, log scale/ })).toBeInTheDocument();
    expect(screen.queryByTestId("delay-ranking-note")).not.toBeInTheDocument();
  });

  it("the delay view shows every stage's delay class from the model next to its bar, and the field exception", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    const list = screen.getByRole("list", { name: "Typical delay by discovery stage" });
    const items = within(list).getAllByRole("listitem");
    expect(items).toHaveLength(COST_STAGES.length);
    COST_STAGES.forEach((s, i) => {
      expect(within(items[i]).getByText(s.label)).toBeInTheDocument();
      expect(within(items[i]).getByText(formatMultiplier(s.multiplier))).toBeInTheDocument();
      expect(screen.getByTestId(`delay-${s.id}`)).toHaveTextContent(s.delay as string);
    });
    expect(within(items[4]).getByText(/exception to the order/)).toBeInTheDocument();
    expect(screen.getByTestId("delay-field")).toHaveTextContent(DELAY_EXCEPTION_QUALIFIER);
    COST_STAGES.filter((s) => s.id !== "field").forEach((s) =>
      expect(screen.getByTestId(`delay-${s.id}`)).not.toHaveTextContent(DELAY_EXCEPTION_QUALIFIER),
    );
    expect(screen.getByTestId("delay-ranking-note")).toHaveTextContent(DELAY_RANKING_NOTE);
    expect(screen.queryByRole("img", { name: /Relative cost to fix a bug/ })).not.toBeInTheDocument();
  });

  it("is keyboard operable: arrow keys switch views, and the selected stage's delay is announced in the live panel", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    const cost = screen.getByRole("radio", { name: "Cost" });
    cost.focus();
    fireEvent.keyDown(cost, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Delay" })).toHaveAttribute("aria-checked", "true");

    fireEvent.change(screen.getByRole("slider", { name: "Where is the bug found?" }), { target: { value: "3" } });
    expect(screen.getByTestId("selected-delay")).toHaveTextContent("Weeks to months");
    const items = within(screen.getByRole("list", { name: "Typical delay by discovery stage" })).getAllByRole("listitem");
    expect(items[3]).toHaveAttribute("aria-current", "step");
    expect(items[1]).not.toHaveAttribute("aria-current");
    // The cost line still uses the model's ratio in the delay view.
    expect(screen.getByText(/×100 an RTL-simulation fix/)).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole("radio", { name: "Delay" }), { key: "ArrowLeft" });
    expect(screen.queryByTestId("selected-delay")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Selected: Post-silicon \(lab\)/ })).toBeInTheDocument();
  });

  it("leaves the anchor-cost control working in the delay view", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    fireEvent.click(screen.getByRole("radio", { name: "$10K" }));
    fireEvent.click(screen.getByRole("button", { name: /In the field/ }));
    expect(screen.getByText("$100M")).toBeInTheDocument();
    expect(screen.getByTestId("selected-delay")).toHaveTextContent(COST_STAGES[4].delay as string);
  });

  it("says before the list that bar length is cost, not delay", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    const caption = screen.getByTestId("delay-bar-caption");
    expect(caption).toHaveTextContent(/Bar length is the rule-of-thumb cost \(log scale\), not the delay/);
    const list = screen.getByRole("list", { name: "Typical delay by discovery stage" });
    expect(caption.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("both views draw the same log-scale bar lengths from costBarFraction", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    // Cost view: the plot's height follows the label size, so compare each bar with the tallest (Field), whose fraction is 1.
    const field = COST_STAGES[COST_STAGES.length - 1];
    const fieldHeight = Number(screen.getByTestId(`cost-bar-${field.id}`).getAttribute("height"));
    expect(costBarFraction(field)).toBeCloseTo(1, 12);
    expect(fieldHeight).toBeGreaterThan(100);
    for (const s of COST_STAGES) {
      expect(Number(screen.getByTestId(`cost-bar-${s.id}`).getAttribute("height")) / fieldHeight).toBeCloseTo(costBarFraction(s), 6);
    }
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    for (const s of COST_STAGES) {
      expect(screen.getByTestId(`delay-bar-${s.id}`).style.width).toBe(`${costBarFraction(s) * 100}%`);
    }
  });

  it("keeps the active row's bar track visible against the row's raised surface", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    // Default stage is RTL simulation (index 1).
    expect(screen.getByTestId("delay-bar-track-rtl")).toHaveClass("bg-background");
    expect(screen.getByTestId("delay-bar-track-rtl")).not.toHaveClass("bg-muted");
    expect(screen.getByTestId("delay-bar-track-spec")).toHaveClass("bg-muted");
  });

  it("shows the field qualifier in the live panel when the field stage is selected", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
    fireEvent.click(screen.getByRole("button", { name: /In the field/ }));
    expect(screen.getByTestId("selected-delay")).toHaveTextContent(DELAY_EXCEPTION_QUALIFIER);
    fireEvent.click(screen.getByRole("button", { name: /RTL simulation/ }));
    expect(screen.getByTestId("selected-delay")).not.toHaveTextContent(DELAY_EXCEPTION_QUALIFIER);
  });

  it("shows a spec-review find as a tenth of an RTL-simulation fix", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("button", { name: /Spec review/ }));
    expect(screen.getByText(/about 1\/10 of an RTL-simulation fix/)).toBeInTheDocument();
  });

  it("shows the visible placeholder in a delay row when a stage has no delay class", () => {
    const original = COST_STAGES[0].delay;
    COST_STAGES[0].delay = undefined;
    try {
      render(<InteractiveCostOfBugGraph />);
      reveal();
      fireEvent.click(screen.getByRole("radio", { name: "Delay" }));
      expect(screen.getByTestId("delay-spec")).toHaveTextContent("Delay not stated");
    } finally {
      COST_STAGES[0].delay = original;
    }
  });
});

describe("InteractiveCostOfBugGraph: chart labels", () => {
  it("sizes every chart label from CHART_FONT, not a fixed viewBox size", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    const svg = screen.getByRole("img", { name: /Relative cost to fix a bug/ });
    const texts = Array.from(svg.querySelectorAll("text"));
    expect(texts.length).toBe(COST_STAGES.length * 2 + 1);
    for (const t of texts) {
      // Before the box is measured (jsdom has no layout) the size is the narrow-chart maximum.
      expect(Number(t.getAttribute("font-size"))).toBe(CHART_FONT.max);
      expect(t.getAttribute("class") ?? "").not.toMatch(/text-\[/);
    }
  });

  it("keeps the title's words when it wraps onto two lines", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    const title = screen.getByTestId("cost-chart-title");
    expect(title.querySelectorAll("tspan")).toHaveLength(2);
    expect(title.textContent?.replace(/\s+/g, " ").trim()).toBe("Relative cost to fix (log scale, illustrative)");
  });

  it("draws the title on one line only where it fits", () => {
    expect(costChartLayout(320, CHART_FONT.max, COST_STAGES.length).titleLines).toBe(2);
    expect(costChartLayout(320, 11.5, COST_STAGES.length).titleLines).toBe(1);
  });

  it("leaves room right of the last bar for the selected value, centred on its bar", () => {
    for (const fs of [CHART_FONT.min, 11.5, 13, CHART_FONT.max]) {
      const { left, slot } = costChartLayout(320, fs, COST_STAGES.length);
      const lastCentre = left + (COST_STAGES.length - 0.5) * slot;
      // "×10,000" is 4.2 em wide (the ▼ is on the line above it); the cursor adds CURSOR_PAD_PX each side and its stroke.
      expect(lastCentre + 2.1 * fs + (CURSOR_PAD_PX * fs) / CHART_FONT.px + 1).toBeLessThanOrEqual(320 + 1e-9);
    }
  });

  // The chart boxes the browser lays out (CSS px, width by height) at 360, 390, 768, 1280 and 1440, and the natural shape at the label size limits.
  const BOXES: [number, number][] = [[242, 151.25], [272, 170], [284, 234], [244, 254], [324, 218], [320 * 11.5 / CHART_FONT.max, 200 * 11.5 / CHART_FONT.max], [320 * 11.5 / CHART_FONT.min, 200 * 11.5 / CHART_FONT.min]];
  const cases = BOXES.map(([w, h]) => {
    const fs = Math.min(CHART_FONT.max, Math.max(CHART_FONT.min, (CHART_FONT.px * 320) / w));
    return { fs, H: Math.max(200, (320 * h) / w) };
  });

  it("puts the selected ▼ on its own line, over its bar, for every stage at every chart size", () => {
    expect(selectedValueLabel(10_000)).toBe("▼ ×10,000");
    // The browser draws the ▼ 1.3 em wide and each digit or sign 0.6 em at 11.5 px; the estimate must not be smaller.
    expect(valueLabelEm(SELECTED_MARK)).toBeGreaterThanOrEqual(1.3 - 1e-9);
    expect(valueLabelEm(formatMultiplier(10_000))).toBeGreaterThanOrEqual(4.2 - 1e-9);
    for (const { fs, H } of cases) {
      COST_STAGES.forEach((s, i) => {
        const g = costChartGeometry(320, H, fs, i);
        const markHalf = (valueLabelEm(SELECTED_MARK) * fs) / 2;
        expect(g.selectedX - markHalf).toBeGreaterThanOrEqual(g.barX(i) - 1e-9);
        expect(g.selectedX + markHalf).toBeLessThanOrEqual(g.barX(i) + g.barW + 1e-9);
        // The ▼'s line is above the value's, its ink clear of the digits.
        expect(g.markBaseline).toBeCloseTo(g.selectedTop - 5 - SELECTED_LABEL_EM.markLine * fs, 9);
        expect(g.markBaseline + 0.07 * fs).toBeLessThan(g.selectedTop - 5 - SELECTED_LABEL_EM.valueInkTop * fs);
      });
    }
  });

  it("makes the cursor column hold the ▼ and the value with their padding, centred, clear of the next bar and inside the drawing", () => {
    for (const { fs, H } of cases) {
      const pad = (CURSOR_PAD_PX * fs) / CHART_FONT.px;
      COST_STAGES.forEach((s, i) => {
        const g = costChartGeometry(320, H, fs, i);
        const c = g.cursor;
        const valueHalf = (valueLabelEm(formatMultiplier(s.multiplier)) * fs) / 2;
        // Inside the 1-unit stroke: the value and CURSOR_PAD_PX each side; the ▼ and CURSOR_PAD_PX each side.
        expect(c.flagHalf - 0.5).toBeGreaterThanOrEqual(valueHalf + pad - 1e-9);
        expect(c.markHalf - 0.5).toBeGreaterThanOrEqual((valueLabelEm(SELECTED_MARK) * fs) / 2 + pad - 1e-9);
        // The ▼'s text box is inside the column's top, and the value's under the part around the ▼ or inside the part around it.
        expect(c.top).toBeLessThanOrEqual(g.markBaseline - SELECTED_LABEL_EM.boxAscent * fs + 1e-9);
        expect(c.x + c.width / 2).toBeCloseTo(g.selectedX, 9);
        expect(c.colWidth).toBeCloseTo(g.slot - 4, 9);
        // Stroke included, inside the drawing, and the widest part (around the value) ends 1 unit short of the next bar.
        expect(c.x - 0.5).toBeGreaterThanOrEqual(0);
        expect(c.x + c.width + 0.5).toBeLessThanOrEqual(320 + 1e-9);
        expect(c.top - 0.5).toBeGreaterThanOrEqual(0);
        if (i + 1 < COST_STAGES.length) expect(g.selectedX + c.flagHalf + 0.5).toBeLessThanOrEqual(g.barX(i + 1) - 1 + 1e-9);
        // Where the column lies under the title, the ▼ stays under it.
        if (g.selectedX - c.markHalf - 0.5 < g.titleRight + 4) expect(c.top).toBeGreaterThanOrEqual(g.titleBottom + 3 - 1e-9);
        // The part around the ▼ ends 1 unit short of the next stage's value where that value is beside it.
        if (i + 1 < COST_STAGES.length) {
          const next = COST_STAGES[i + 1];
          const nextBase = H - g.bottom - g.barHeight(next) - 5;
          const beside = nextBase + SELECTED_LABEL_EM.boxDescent * fs > c.top && nextBase - SELECTED_LABEL_EM.boxAscent * fs < c.shoulder;
          const nextLeft = g.barX(i + 1) + g.barW / 2 - (valueLabelEm(formatMultiplier(next.multiplier)) * fs) / 2;
          if (beside) expect(g.selectedX + c.markHalf + 0.5).toBeLessThanOrEqual(nextLeft - 1 + 1e-9);
          // The part around the value starts under the next stage's value.
          expect(c.shoulder).toBeGreaterThanOrEqual(Math.min(nextBase + SELECTED_LABEL_EM.boxDescent * fs + 1, g.selectedTop - 5) - 1e-9);
        }
      });
    }
  });

  it("draws a plain column when the ▼ and the value fit the body", () => {
    const c = cursorColumn({ cx: 100, slot: 80, markTop: 20, markHalf: 38, valueTop: 40, neck: 60, bottom: 190, labelHalf: 20 });
    expect(c.path).toBeNull();
    expect(c.width).toBeCloseTo(76, 9);
    const p = cursorColumn({ cx: 100, slot: 40, markTop: 20, markHalf: 12, valueTop: 40, neck: 60, bottom: 190, labelHalf: 30 });
    expect(p.path).toMatch(/^M[\d.]+,20 H/);
    expect(p.width).toBeCloseTo(60, 9);
    expect(p.markHalf).toBe(12);
  });
  it("draws the widened cursor column around a selected value wider than its slot, and a plain column around one that fits", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    // jsdom has no layout, so labels are at CHART_FONT.max: "×10,000" is wider than its slot, "×1" is not.
    fireEvent.click(screen.getByRole("button", { name: /In the field/ }));
    let cursor = screen.getByTestId("cost-cursor");
    expect(cursor.tagName.toLowerCase()).toBe("path");
    expect(cursor.getAttribute("d")).toMatch(/^M[\d.]+,[\d.]+ H/);
    fireEvent.click(screen.getByRole("button", { name: /Spec review/ }));
    cursor = screen.getByTestId("cost-cursor");
    expect(cursor.tagName.toLowerCase()).toBe("rect");
  });

  it("draws the selected stage last, so its value is never painted under the next bar", () => {
    expect(paintSelectedLast(3, ["a", "b", "c", "d", "e"])).toEqual(["a", "b", "c", "e", "d"]);
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("button", { name: /post-silicon/i }));
    const bars = Array.from(screen.getByRole("img", { name: /Relative cost to fix a bug/ }).querySelectorAll('rect[data-testid^="cost-bar-"]'));
    expect(bars.map((b) => b.getAttribute("data-testid"))).toEqual(["cost-bar-spec", "cost-bar-rtl", "cost-bar-system", "cost-bar-field", "cost-bar-post-silicon"]);
  });

  it("keeps the selected value's marker over the selected bar", () => {
    render(<InteractiveCostOfBugGraph />);
    reveal();
    fireEvent.click(screen.getByRole("button", { name: /In the field/ }));
    const bar = screen.getByTestId("cost-bar-field");
    const label = within(bar.parentElement as HTMLElement).getByText(/▼/);
    const centre = Number(bar.getAttribute("x")) + Number(bar.getAttribute("width")) / 2;
    expect(Number(label.getAttribute("x"))).toBeCloseTo(centre, 6);
    // The ▼ has its own line above the value, both centred on the bar.
    expect(label.tagName.toLowerCase()).toBe("tspan");
    expect(label.textContent).toBe("▼");
    const value = label.nextElementSibling as Element;
    expect(value.textContent).toBe("×10,000");
    expect(Number(value.getAttribute("x"))).toBeCloseTo(centre, 6);
    expect(Number(label.getAttribute("y"))).toBeLessThan(Number(value.getAttribute("y")));
  });
});
