"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  ANCHOR_OPTIONS,
  COST_STAGES,
  costBarFraction,
  costRatio,
  DELAY_EXCEPTION_QUALIFIER,
  DELAY_EXCEPTION_STAGE,
  DELAY_RANKING_NOTE,
  delayLabel,
  formatMultiplier,
  formatUsd,
  illustrativeCost,
  type AnchorUsd,
} from "@/lib/bug-cost-model";
import { cn } from "@/lib/utils";

const ASSUMPTIONS = [
  "Commonly cited escalation: each later stage costs roughly ten times more. Actual costs vary by product, process node and team. This is a rule of thumb, not measured data.",
  "Dollar amounts are your chosen anchor multiplied by the rule-of-thumb factor.",
  "Post-silicon fixes range from a firmware workaround to a full mask respin, so real ratios can be far larger or smaller.",
];

const PREDICTION_OPTIONS: PredictionOption[] = [
  {
    id: "same",
    label: "About the same. The fix is the same few lines of RTL.",
    correct: false,
    feedback:
      "The RTL edit may be identical, but after tape-out it has to be built into new masks and wafers (or worked around in firmware), re-validated in the lab, and the product waits.",
  },
  {
    id: "x3",
    label: "About 2–3× more, for the extra debug time.",
    correct: false,
    feedback:
      "That covers the longer debug, but not the hardware: new masks, new wafers, and weeks to months of schedule. Those costs are orders of magnitude, not a small factor.",
  },
  {
    id: "x100",
    label: "Roughly 100× or more: orders of magnitude.",
    correct: true,
    feedback:
      "The rule of thumb adds about one order of magnitude per stage. Post-silicon is two stages after RTL, so about ×100. A full respin at an advanced node can cost far more than that.",
  },
  {
    id: "never",
    label: "Infinitely more. A post-silicon bug can never be fixed.",
    correct: false,
    feedback:
      "Many post-silicon bugs do get fixed: with a metal-only respin, a full respin, a firmware or microcode workaround, or by disabling a feature. It is costly, not impossible.",
  },
];

type LadderView = "cost" | "delay";

/*
 * The ordered ramp (DESIGN.md section 14): one step per discovery stage, the
 * same step in both views, so a stage keeps its colour and the climb in cost
 * reads as a climb in colour. Selection is a separate cue (the cyan column,
 * the ▼ and the bold label), so the selected bar keeps its own step. Class
 * names are written out in full so Tailwind finds them.
 */
const RAMP_FILL = ["fill-fig-ramp-1", "fill-fig-ramp-2", "fill-fig-ramp-3", "fill-fig-ramp-4", "fill-fig-ramp-5"];
const RAMP_STROKE = ["stroke-fig-ramp-1", "stroke-fig-ramp-2", "stroke-fig-ramp-3", "stroke-fig-ramp-4", "stroke-fig-ramp-5"];
const RAMP_BG = ["bg-fig-ramp-1", "bg-fig-ramp-2", "bg-fig-ramp-3", "bg-fig-ramp-4", "bg-fig-ramp-5"];
const RAMP_RING = ["ring-fig-ramp-1/25", "ring-fig-ramp-2/25", "ring-fig-ramp-3/25", "ring-fig-ramp-4/25", "ring-fig-ramp-5/25"];
const rampStep = (i: number) => Math.min(i, RAMP_FILL.length - 1);

/**
 * Text drawn by CSS from an attribute. It takes the same room as the words but
 * adds no text node, so it can reserve a place for words shown elsewhere
 * without being read aloud or found twice. Always used inside an invisible,
 * aria-hidden layer.
 */
function Ghost({ text }: { text: string }) {
  return <span data-t={text} className="before:content-[attr(data-t)]" />;
}

/**
 * A label that may be marked selected (▶ and bold). The invisible layer holds
 * the selected form in the same grid cell, so the label takes the same room
 * whichever stage is selected and nothing around it wraps or moves.
 */
function SteadyLabel({ label, active, className }: { label: string; active: boolean; className?: string }) {
  return (
    <span className={cn("inline-grid", className)}>
      <span className="col-start-1 row-start-1">
        {active ? <span aria-hidden>▶ </span> : null}
        {label}
      </span>
      <span aria-hidden className="invisible col-start-1 row-start-1 font-semibold">
        <Ghost text={`▶ ${label}`} />
      </span>
    </span>
  );
}

const VIEW_OPTIONS: { value: LadderView; label: string }[] = [
  { value: "cost", label: "Cost" },
  { value: "delay", label: "Delay" },
];

/**
 * Delay view: each stage's cost bar (same log scale as the cost chart) with its
 * qualitative delay class beside it. An HTML list rather than SVG text, so the
 * longer delay wording wraps at 390 px instead of shrinking.
 */
function DelayLadder({ index }: { index: number }) {
  return (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <p className="text-xs font-medium text-muted-foreground">Typical delay to fix, by the stage where the bug is found (project-dependent)</p>
        <p className="text-xs text-muted-foreground" data-testid="delay-bar-caption">
          Bar length is the rule-of-thumb cost (log scale), not the delay, so you can rank by both at once.
        </p>
      </div>
      <ol className="space-y-2" aria-label="Typical delay by discovery stage">
        {COST_STAGES.map((s, i) => {
          const active = i === index;
          const exception = s.id === DELAY_EXCEPTION_STAGE;
          return (
            <li
              key={s.id}
              aria-current={active ? "step" : undefined}
              // Every row has the same 2 px left border (transparent unless selected), so the text has the same room in every row.
              className={cn("rounded-lg border border-l-2 px-2 py-1.5", active ? "border-border border-l-primary bg-muted" : "border-transparent")}
            >
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <SteadyLabel label={s.label} active={active} className={cn(active ? "font-semibold text-foreground" : "text-muted-foreground")} />
                <span className="font-mono tabular-nums text-muted-foreground">{formatMultiplier(s.multiplier)}</span>
              </div>
              <div className={cn("mt-1 h-2 w-full rounded-sm", active ? "bg-background" : "bg-muted")} aria-hidden data-testid={`delay-bar-track-${s.id}`}>
                <div
                  data-testid={`delay-bar-${s.id}`}
                  // Every bar keeps its ramp step at full strength: dimming the others would make the selected stage look like the costliest. The row, the pointer and the ring carry the selection.
                  // The transparent border draws the bar's length in forced colours, where backgrounds are dropped.
                  className={cn("h-2 rounded-sm border border-transparent", RAMP_BG[rampStep(i)], active ? "ring-[3px]" : null, active ? RAMP_RING[rampStep(i)] : null)}
                  style={{ width: `${costBarFraction(s) * 100}%` }}
                />
              </div>
              <p className="mt-1 text-sm text-foreground" data-testid={`delay-${s.id}`}>
                {delayLabel(s)}
                {exception ? <span className="text-muted-foreground"> {DELAY_EXCEPTION_QUALIFIER}</span> : null}
                {exception ? (
                  <span className="ml-1.5 inline-flex items-center gap-1 rounded border border-dashed border-input px-1.5 text-xs text-muted-foreground">
                    <span aria-hidden>↺</span> exception to the order, see below
                  </span>
                ) : null}
              </p>
            </li>
          );
        })}
      </ol>
      <p className="rounded-lg border border-dashed border-border p-2 text-xs text-muted-foreground" data-testid="delay-ranking-note">
        {DELAY_RANKING_NOTE}
      </p>
    </div>
  );
}

const SHORT_LABELS: Record<string, string> = {
  spec: "Spec",
  rtl: "RTL",
  system: "System",
  "post-silicon": "Silicon",
  field: "Field",
};

/** The cost chart's drawing units at its natural shape (8:5, the `aspect-[8/5]` of its box). */
const CHART_W = 320;
const CHART_H = 200;

/**
 * The chart's labels render at CHART_FONT.px CSS pixels at every width: their
 * size in drawing units is px * CHART_W / (the box's width), held between min
 * and max (the same rule as useSvgFontSize). Before the box is measured (and in
 * tests) it is max, the size for the narrowest chart.
 */
export const CHART_FONT = { px: 11.5, min: 9, max: 15.5 } as const;

/** The title "Relative cost to fix (log scale, illustrative)" is about 24 em wide; drawn on two lines when it does not fit. */
const TITLE_EM = 24;
const TITLE_BASELINE = 1.1;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * The cost chart's box takes its natural 8:5 shape, or more height when the
 * readout beside it makes the card taller. This keeps the drawing's height in
 * step with the box, so the bars and their labels fill the card at the same
 * scale instead of leaving empty space under the chart. The box's own height
 * never depends on the drawing, so nothing on the page moves when it changes.
 * It also returns the label size in drawing units (see CHART_FONT). The box is
 * measured again each time the cost view mounts, so the size is never stale.
 */
function useChartBox(active: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ h: number; fs: number }>({ h: CHART_H, fs: CHART_FONT.max });
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const h = Math.max(CHART_H, (CHART_W * height) / width);
      const fs = Math.min(CHART_FONT.max, Math.max(CHART_FONT.min, (CHART_FONT.px * CHART_W) / width));
      setBox((b) => (b.h === h && b.fs === fs ? b : { h, fs }));
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);
  return [ref, box.h, box.fs] as const;
}

/** The mark over the selected bar. */
export const SELECTED_MARK = "▼";

/** The selected bar's label, e.g. "▼ ×100": the ▼ is drawn on its own line, centred over the bar, with the value under it. */
export const selectedValueLabel = (multiplier: number) => `${SELECTED_MARK} ${formatMultiplier(multiplier)}`;

/**
 * Where the selected label's two lines sit, in em of the label size. The
 * value's baseline is 5 units above its bar, as for every value; the ▼'s
 * baseline is MARK_LINE em above that. The ink tops are measured at 11.5 px
 * (JetBrains Mono digits and ×: 0.74 em; the ▼, from a fallback font: 0.91 em
 * above its baseline, 0.07 em below it, so about 3.4 px clear of the digits).
 */
export const SELECTED_LABEL_EM = { markLine: 1.1, markInkTop: 0.92, valueInkTop: 0.75, boxAscent: 1.05, boxDescent: 0.26 } as const;

/**
 * A label's width in em, an upper bound: the bold monospace digits and signs
 * are 0.6 em each, and the ▼ (drawn from a fallback font) up to 1.3 em. At
 * 11.5 px the browser draws "▼" 1.3 em, "×1" 1.2 em and "×10,000" 4.2 em wide.
 */
export function valueLabelEm(text: string) {
  return Array.from(text).reduce((em, ch) => em + (ch === SELECTED_MARK ? 1.3 : 0.6), 0);
}

/** Room between the selected value (or its ▼) and each side of the cursor column, in CSS px. */
export const CURSOR_PAD_PX = 4;

/**
 * Half the width of a part of the cursor column around a line of text, to the
 * middle of its 1-unit stroke: half the text, the padding and half the stroke.
 * `fs` is the label size in drawing units, so CSS px convert at fs / CHART_FONT.px.
 */
export function cursorLabelHalf(text: string, fs: number) {
  return (valueLabelEm(text) * fs) / 2 + (CURSOR_PAD_PX * fs) / CHART_FONT.px + 0.5;
}

/** The title's widest line, in em, an upper bound (IBM Plex Sans at 11.5 px: 18.2 em on one line, 9.8 em for the wider of two). */
const TITLE_LINE_EM = { one: 19.5, two: 10.5 } as const;

/**
 * The selected label's geometry for a stage whose value baseline is `base`:
 * the top of the cursor's part around the ▼ (its ink plus CURSOR_PAD_PX), and
 * the top of the part around the value.
 */
export function selectedLabelTops(base: number, fs: number) {
  const pad = (CURSOR_PAD_PX * fs) / CHART_FONT.px;
  const e = SELECTED_LABEL_EM;
  return { markTop: base - (e.markLine + e.markInkTop) * fs - pad, valueTop: base - e.valueInkTop * fs - pad, markBaseline: base - e.markLine * fs };
}

/**
 * The cost chart's margins, in drawing units, for a label size `fs`. The title
 * sits above the plot (one or two lines), the tallest bar's value fits under
 * it, the stage names fit under the axis, and the right margin leaves room for
 * the cursor column's part around the selected last value ("×10,000"),
 * centred on its bar, stroke included. Where a stage's column lies under the
 * title, the top margin also keeps that stage's ▼ (on the line above its
 * value) under the title; the drawing is at least CHART_H tall, the shortest
 * case.
 */
export function costChartLayout(W: number, fs: number, stages: number) {
  const left = 8;
  const titleLines = TITLE_EM * fs > W - 2 * left ? 2 : 1;
  // First baseline at TITLE_BASELINE em keeps the title's line box (about 1.03 em above the baseline) inside the drawing; lines are 1.2 em apart.
  const titleBaseline = fs * TITLE_BASELINE;
  const titleBottom = titleBaseline + fs * 1.2 * (titleLines - 1) + fs * 0.25 + 2;
  const bottom = Math.round(fs * 1.3 + 6);
  const n = Math.min(stages, COST_STAGES.length);
  const half = cursorLabelHalf(formatMultiplier(COST_STAGES[n - 1].multiplier), fs);
  // The last bar's centre is left + (stages - 0.5) / stages of the plot width; the column's half-width, plus its outer half stroke and 0.5 to spare, must end inside W.
  const share = (stages - 0.5) / stages;
  const right = Math.max(left, (half + 1 - (1 - share) * (W - left)) / share);
  const slot = (W - left - right) / stages;
  const titleRight = left + (titleLines === 1 ? TITLE_LINE_EM.one : TITLE_LINE_EM.two) * fs;
  let top = Math.round(titleBottom + 6 + fs * 0.9 + 5);
  // A stage's column starts 2 units inside its slot; where that is left of the title's end (4 units to spare), its ▼ must stay under the title.
  for (let i = 0; i < n; i++) {
    if (left + i * slot + 2 - 0.5 >= titleRight + 4) continue;
    const fromTop = (1 - costBarFraction(COST_STAGES[i])) * (CHART_H - top - bottom);
    const { markTop } = selectedLabelTops(top + fromTop - 5, fs);
    if (markTop < titleBottom + 3) top = Math.ceil(top + titleBottom + 3 - markTop);
  }
  return { left, right, top, bottom, slot, titleLines, titleBaseline, titleBottom, titleRight };
}

/**
 * The cursor column of the selected stage, like the cursor on a waveform
 * viewer: from the top, a part around the ▼ (`markTop` down to `valueTop`,
 * `markHalf` wide each side), a part around the value (`valueTop` down to just
 * above the bar, `neck`; the value plus CURSOR_PAD_PX each side, `labelHalf`,
 * and never narrower than the body) and the body (the stage's slot less 2
 * units each side, as before) down to `bottom`. All are centred on the bar.
 * The body never reaches the neighbouring stages' names or bars, and the part
 * around the value is no wider than the value needs, so it stops short of the
 * next bar. The part around the value starts no higher than `flagTop`: the
 * next stage's value sits one step higher and, where the chart is short, just
 * over this one.
 */
export function cursorColumn({
  cx,
  slot,
  markTop,
  markHalf,
  valueTop,
  flagTop,
  neck,
  bottom,
  labelHalf,
}: {
  cx: number;
  slot: number;
  markTop: number;
  markHalf: number;
  valueTop: number;
  flagTop?: number;
  neck: number;
  bottom: number;
  labelHalf: number;
}) {
  const colHalf = slot / 2 - 2;
  const flagHalf = Math.max(colHalf, labelHalf);
  const shoulder = Math.min(neck - 4, Math.max(valueTop, flagTop ?? valueTop));
  // The parts from the top down, each [its top, its half-width]; a part as wide as the one under it (within 0.5) joins it, as the wider.
  const parts: [number, number][] = [];
  for (const [y, h] of [[markTop, Math.min(markHalf, colHalf)], [shoulder, flagHalf], [neck, colHalf]] as [number, number][]) {
    const last = parts[parts.length - 1];
    if (last && Math.abs(last[1] - h) < 0.5) last[1] = Math.max(last[1], h);
    else parts.push([y, h]);
  }
  const widest = Math.max(...parts.map((p) => p[1]));
  const box = { x: cx - widest, width: 2 * widest, colX: cx - colHalf, colWidth: 2 * colHalf, top: markTop, flagHalf, markHalf: parts[0][1], shoulder };
  if (parts.length === 1) return { ...box, path: null };
  const n = (v: number) => Math.round(v * 100) / 100;
  const r = 6;
  // The radius of the corners where part k meets the part above it.
  const radius = (k: number) => {
    const above = parts[k - 1], here = parts[k];
    const nextY = k + 1 < parts.length ? parts[k + 1][0] : bottom;
    return Math.min(4, Math.abs(here[1] - above[1]) / 2, (here[0] - above[0]) / 2, (nextY - here[0]) / 2);
  };
  const d: string[] = [`M${n(cx - parts[0][1] + r)},${n(markTop)}`, `H${n(cx + parts[0][1] - r)}`, `A${r},${r} 0 0 1 ${n(cx + parts[0][1])},${n(markTop + r)}`];
  // Right side, down.
  for (let k = 1; k < parts.length; k++) {
    const [y, b] = parts[k], a = parts[k - 1][1], rk = radius(k);
    d.push(`V${n(y - rk)}`);
    if (b > a) d.push(`A${n(rk)},${n(rk)} 0 0 0 ${n(cx + a + rk)},${n(y)}`, `H${n(cx + b - rk)}`, `A${n(rk)},${n(rk)} 0 0 1 ${n(cx + b)},${n(y + rk)}`);
    else d.push(`A${n(rk)},${n(rk)} 0 0 1 ${n(cx + a - rk)},${n(y)}`, `H${n(cx + b + rk)}`, `A${n(rk)},${n(rk)} 0 0 0 ${n(cx + b)},${n(y + rk)}`);
  }
  const hb = parts[parts.length - 1][1];
  d.push(`V${n(bottom - r)}`, `A${r},${r} 0 0 1 ${n(cx + hb - r)},${n(bottom)}`, `H${n(cx - hb + r)}`, `A${r},${r} 0 0 1 ${n(cx - hb)},${n(bottom - r)}`);
  // Left side, up.
  for (let k = parts.length - 1; k >= 1; k--) {
    const [y, b] = parts[k], a = parts[k - 1][1], rk = radius(k);
    d.push(`V${n(y + rk)}`);
    if (b > a) d.push(`A${n(rk)},${n(rk)} 0 0 1 ${n(cx - b + rk)},${n(y)}`, `H${n(cx - a - rk)}`, `A${n(rk)},${n(rk)} 0 0 0 ${n(cx - a)},${n(y - rk)}`);
    else d.push(`A${n(rk)},${n(rk)} 0 0 0 ${n(cx - b - rk)},${n(y)}`, `H${n(cx - a + rk)}`, `A${n(rk)},${n(rk)} 0 0 1 ${n(cx - a)},${n(y - rk)}`);
  }
  d.push(`V${n(markTop + r)}`, `A${r},${r} 0 0 1 ${n(cx - parts[0][1] + r)},${n(markTop)}`, "Z");
  return { ...box, path: d.join(" ") };
}

/**
 * The cost chart's geometry, in drawing units, for a drawing W by H, labels of
 * size `fs` and the stage at `index` selected: the margins, the bars, where
 * the selected ▼ sits and the cursor column around the selected stage.
 */
export function costChartGeometry(W: number, H: number, fs: number, index: number) {
  const layout = costChartLayout(W, fs, COST_STAGES.length);
  const { left, top, bottom, slot } = layout;
  const plot = H - top - bottom;
  const barHeight = (s: (typeof COST_STAGES)[number]) => costBarFraction(s) * plot;
  const barX = (i: number) => left + i * slot + slot * 0.18;
  const barW = slot * 0.64;
  const stage = COST_STAGES[index];
  const selectedTop = H - bottom - barHeight(stage);
  // The cursor column holds the selected bar, its value and the ▼ above it, and its stage name below.
  const selectedX = barX(index) + barW / 2;
  const { markTop, valueTop, markBaseline } = selectedLabelTops(selectedTop - 5, fs);
  const next = index + 1 < COST_STAGES.length ? COST_STAGES[index + 1] : null;
  // The next stage's value: its baseline is 5 units above its bar, its text box SELECTED_LABEL_EM.boxAscent em above and boxDescent em below that.
  const nextBase = next ? H - bottom - barHeight(next) - 5 : 0;
  const nextBoxLeft = next ? selectedX + slot - (valueLabelEm(formatMultiplier(next.multiplier)) * fs) / 2 : Infinity;
  const nextBesideMark = next !== null && nextBase + SELECTED_LABEL_EM.boxDescent * fs > markTop && nextBase - SELECTED_LABEL_EM.boxAscent * fs < valueTop;
  const cursor = cursorColumn({
    cx: selectedX,
    slot,
    markTop,
    // The part around the ▼ is as wide as the body, or, where the next stage's value is beside it and the body would reach that value (1 unit clear), just the ▼ and its padding.
    markHalf: nextBesideMark && selectedX + slot / 2 - 2 + 0.5 > nextBoxLeft - 1 ? cursorLabelHalf(SELECTED_MARK, fs) : slot / 2 - 2,
    valueTop,
    // The part around the value starts below the next stage's value, 1 unit clear.
    flagTop: next ? nextBase + SELECTED_LABEL_EM.boxDescent * fs + 1 : undefined,
    neck: selectedTop - 1,
    bottom: H - 3,
    labelHalf: cursorLabelHalf(formatMultiplier(stage.multiplier), fs),
  });
  return { ...layout, plot, barHeight, barX, barW, selectedTop, selectedX, markBaseline, cursor };
}

/** The items in order, with the one at `index` moved to the end (drawn last, so on top). */
export function paintSelectedLast<T>(index: number, items: T[]): T[] {
  return [...items.slice(0, index), ...items.slice(index + 1), items[index]];
}

/**
 * What the readout says about one stage. With `ghost`, the same layout with
 * every word drawn by CSS (see Ghost), used only to reserve the room.
 */
function ReadoutBody({
  stage,
  view,
  anchor,
  ghost = false,
}: {
  stage: (typeof COST_STAGES)[number];
  view: LadderView;
  anchor: AnchorUsd;
  ghost?: boolean;
}) {
  const t = (text: string) => (ghost ? <Ghost text={text} /> : text);
  const i = COST_STAGES.indexOf(stage);
  const vsRtl = costRatio("rtl", stage.id);
  return (
    <>
      <div>
        <p className="text-label text-muted-foreground">{t("Found at")}</p>
        <p className="flex items-center gap-2.5 text-lg font-semibold text-foreground">
          <span
            aria-hidden
            data-testid={ghost ? undefined : "stage-swatch"}
            className={cn("h-2.5 w-2.5 flex-none rounded-[3px] border border-transparent ring-[3px]", RAMP_BG[rampStep(i)], RAMP_RING[rampStep(i)])}
          />
          {t(stage.label)}
        </p>
      </div>
      <p className="text-foreground">
        {t("About ")}
        <strong>{t(formatMultiplier(stage.multiplier))}</strong>
        {t(" the cost of catching it at spec review")}
        {t(stage.id === "rtl" ? "." : vsRtl >= 1 ? `, and ${formatMultiplier(vsRtl)} an RTL-simulation fix.` : `, and about ${formatMultiplier(1 / vsRtl).replace("×", "1/")} of an RTL-simulation fix.`)}
      </p>
      <p className="text-muted-foreground">
        <strong className="text-foreground">{t("What has to be redone: ")}</strong>
        {t(stage.redo)}
      </p>
      {view === "delay" ? (
        <p className="text-muted-foreground" data-testid={ghost ? undefined : "selected-delay"}>
          <strong className="text-foreground">{t("Typical delay (project-dependent): ")}</strong>
          {t(delayLabel(stage))}
          {stage.id === DELAY_EXCEPTION_STAGE ? t(` ${DELAY_EXCEPTION_QUALIFIER}`) : null}
        </p>
      ) : null}
      <p className="rounded-lg border border-dashed border-border/80 p-2 text-xs text-muted-foreground">
        {t(`Illustrative only: if a spec-review fix costs ${formatUsd(anchor)}, this one costs about `)}
        <strong className="text-foreground">{t(formatUsd(illustrativeCost(stage, anchor)))}</strong>
        {t(".")}
      </p>
    </>
  );
}

function CostExplorer() {
  const sliderId = useId();
  const fx = `cost-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [index, setIndex] = useState(1);
  const [anchor, setAnchor] = useState<AnchorUsd>(1_000);
  const [view, setView] = useState<LadderView>("cost");
  const stage = COST_STAGES[index];

  // Bar chart geometry (log scale: one step per order of magnitude).
  const W = CHART_W;
  // The drawing is CHART_W by CHART_H at its natural shape; beside a taller readout it is drawn taller to fill its card (see useChartBox).
  const [plotRef, H, fs] = useChartBox(view === "cost");
  // Labels render at CHART_FONT.px at every width; the margins follow from their size.
  const { left, right, bottom, titleLines, titleBaseline, barHeight, barX, barW, selectedTop, markBaseline, cursor } = costChartGeometry(W, H, fs, index);

  const chartLabel = `Relative cost to fix a bug, log scale, illustrative: ${COST_STAGES.map((s) => `${s.label} ${formatMultiplier(s.multiplier)}`).join(", ")}. Selected: ${stage.label}.`;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor={sliderId} className="block text-sm font-semibold text-foreground">
          Where is the bug found?
        </label>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={COST_STAGES.length - 1}
          step={1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          aria-valuetext={`${stage.label}: about ${formatMultiplier(stage.multiplier)} the spec-review cost (illustrative)`}
          className="h-2 w-full cursor-pointer accent-cyan-500"
        />
        <div className="grid gap-1.5 grid-cols-[repeat(auto-fit,minmax(min(100%,96px),1fr))]" role="group" aria-label="Discovery stages">
          {COST_STAGES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              onFocus={() => setIndex(i)}
              className={cn(
                "min-h-10 rounded-lg border px-2 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                i === index ? "border-cyan-500 bg-cyan-500/15 font-semibold text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted",
              )}
            >
              <SteadyLabel label={s.label} active={i === index} className="place-items-center" />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">Compare the stages by</p>
        <SegmentedControl label="Compare the stages by" options={VIEW_OPTIONS} value={view} onChange={setView} />
      </div>

      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
        {/* The two cards share one row height, set by the taller of them; the readout's height is the same for every stage, so the chart never moves. */}
        <figure className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-3">
          {view === "delay" ? (
            <DelayLadder index={index} />
          ) : (
            <>
              {/* The box: at least the drawing's natural 8:5 shape, and the rest of the card's height when the readout beside it is taller. The drawing fills it. */}
              <div ref={plotRef} className="relative min-h-0 flex-1" data-testid="cost-chart-box">
                <div aria-hidden className="aspect-[8/5] w-full" />
                <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={chartLabel} className="absolute inset-0 h-full w-full">
                  <defs>
                    {/* Depth for a bar: shaded toward its base (so the top is the lighter end in both modes) and a lit top rim. */}
                    <linearGradient id={`${fx}-shade`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0.25" className="fig-stop-none" />
                      <stop offset="1" className="fig-stop-shade" />
                    </linearGradient>
                    <linearGradient id={`${fx}-rim`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" className="fig-rim-top" />
                      <stop offset="0.6" className="fig-rim-end" />
                    </linearGradient>
                    <filter id={`${fx}-glow`} filterUnits="userSpaceOnUse" x={-16} y={-16} width={W + 32} height={H + 32}>
                      <feGaussianBlur stdDeviation="5" />
                    </filter>
                  </defs>
                  {/* One faint rule per order of magnitude, from the bar that reaches it to the right edge: "this level", not an axis grid. */}
                  <g aria-hidden className="fig-fx">
                    {COST_STAGES.map((s, i) => (
                      <line
                        key={s.id}
                        x1={barX(i) + barW}
                        x2={W - right}
                        y1={H - bottom - barHeight(s)}
                        y2={H - bottom - barHeight(s)}
                        className="stroke-fig-generic"
                        strokeOpacity={0.3}
                        strokeWidth={1}
                        strokeDasharray="1.5 4"
                      />
                    ))}
                  </g>
                  {/* The selected stage: a cursor column, as in a waveform viewer (its top widened around a value wider than the slot), and a glow under its bar. */}
                  {cursor.path ? (
                    <path
                      aria-hidden
                      data-testid="cost-cursor"
                      d={cursor.path}
                      className="fig-fx fill-fig-cyan-fill stroke-fig-cyan"
                      strokeOpacity={0.55}
                      strokeWidth={1}
                    />
                  ) : (
                    <rect
                      aria-hidden
                      data-testid="cost-cursor"
                      x={cursor.colX}
                      y={cursor.top}
                      width={cursor.colWidth}
                      height={H - 3 - cursor.top}
                      rx={6}
                      className="fig-fx fill-fig-cyan-fill stroke-fig-cyan"
                      strokeOpacity={0.55}
                      strokeWidth={1}
                    />
                  )}
                  <g aria-hidden className="fig-fx fig-fx-blur fig-glow" filter={`url(#${fx}-glow)`}>
                    <rect x={barX(index) - 2} y={selectedTop - 2} width={barW + 4} height={barHeight(stage) + 2} rx={5} className={RAMP_FILL[rampStep(index)]} stroke="none" />
                  </g>
                  {/* The selected stage is drawn last, so where its value is wider than the gap (×1,000 on a narrow chart) it lies over the next bar instead of under it. */}
                  {paintSelectedLast(index, COST_STAGES.map((s, i) => {
                    const h = barHeight(s);
                    const x = barX(i);
                    const w = barW;
                    const y = H - bottom - h;
                    const active = i === index;
                    const step = rampStep(i);
                    return (
                      <g key={s.id}>
                        <rect
                          data-testid={`cost-bar-${s.id}`}
                          x={x}
                          y={y}
                          width={w}
                          height={h}
                          rx={3}
                          // Full strength for every bar, so the ramp reads in order whichever stage is selected; solid in forced colours, the selected one outlined.
                          className={cn("fig-solid", active ? "fig-selected" : null, RAMP_FILL[step], RAMP_STROKE[step])}
                          strokeWidth={1.5}
                        />
                        <rect aria-hidden x={x} y={y} width={w} height={h} rx={3} fill={`url(#${fx}-shade)`} stroke="none" className="fig-fx pointer-events-none" />
                        <rect
                          aria-hidden
                          x={x + 1.25}
                          y={y + 1.25}
                          width={w - 2.5}
                          height={Math.max(0, h - 2.5)}
                          rx={1.75}
                          fill="none"
                          stroke={`url(#${fx}-rim)`}
                          strokeWidth={1}
                          className="fig-fx pointer-events-none"
                        />
                        <text x={x + w / 2} y={y - 5} textAnchor="middle" fontSize={fs} className={cn("font-mono", active ? "fill-foreground font-bold" : "fill-muted-foreground")}>
                          {active ? (
                            // The ▼ on its own line, centred over the bar (each tspan with its own x is centred on its own), and the value under it.
                            <>
                              <tspan x={x + w / 2} y={markBaseline}>
                                {SELECTED_MARK}
                              </tspan>
                              <tspan x={x + w / 2} y={y - 5}>
                                {formatMultiplier(s.multiplier)}
                              </tspan>
                            </>
                          ) : (
                            formatMultiplier(s.multiplier)
                          )}
                        </text>
                        <text x={x + w / 2} y={H - bottom + fs + 3} textAnchor="middle" fontSize={fs} className={cn(active ? "fill-foreground font-semibold" : "fill-muted-foreground")}>
                          {SHORT_LABELS[s.id]}
                        </text>
                      </g>
                    );
                  }))}
                  <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} className="stroke-fig-generic" strokeOpacity={0.8} strokeWidth={1} />
                  {/* The title: one line when it fits, else two; the space between the lines keeps its text the same either way. */}
                  <text x={left} y={titleBaseline} fontSize={fs} className="fill-muted-foreground" data-testid="cost-chart-title">
                    {titleLines === 1 ? (
                      "Relative cost to fix (log scale, illustrative)"
                    ) : (
                      <>
                        <tspan x={left}>Relative cost to fix</tspan>{" "}
                        <tspan x={left} dy={fs * 1.2}>
                          (log scale, illustrative)
                        </tspan>
                      </>
                    )}
                  </text>
                </svg>
              </div>
              <figcaption className="mt-1 text-xs text-muted-foreground">
                Each bar is ten times the one before it. x-axis: the stage where the bug is found.
              </figcaption>
            </>
          )}
        </figure>

        {/*
          One height for every stage: the five stages' readouts are laid out in
          the same grid cell, invisible, under the one shown, so the card is as
          tall as the longest at any width and neither the chart card nor the
          controls below move as the stage changes.
        */}
        <div data-testid="cost-readout" className="grid min-h-[17.5rem] min-w-0 rounded-xl border border-border bg-card p-3 text-sm" aria-live="polite">
          <div className="col-start-1 row-start-1 min-w-0 space-y-3">
            <ReadoutBody stage={stage} view={view} anchor={anchor} />
          </div>
          {COST_STAGES.map((s) => (
            <div key={s.id} aria-hidden className="invisible col-start-1 row-start-1 min-w-0 space-y-3">
              <ReadoutBody stage={s} view={view} anchor={anchor} ghost />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground">Your assumption: fixing it at spec review costs</p>
        <SegmentedControl
          label="Assumed cost of a spec-review fix"
          options={ANCHOR_OPTIONS.map((a) => ({ value: String(a), label: formatUsd(a) }))}
          value={String(anchor)}
          onChange={(v) => setAnchor(Number(v) as AnchorUsd)}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Commonly cited escalation; actual costs vary by product and node. Treat the multipliers as orders of magnitude, not measurements.
      </p>
    </div>
  );
}

/** F1A: predict the escalation, then explore the rule-of-thumb cost ladder. */
const InteractiveCostOfBugGraph = () => (
  <VisualFrame
    label="Cost of fixing a bug by discovery stage"
    eyebrow="Predict, then explore"
    title="How fast does the cost of a bug grow?"
    summary="A rule of thumb, not data: it shows the order of magnitude, which is what drives verification budgets."
    fidelity="illustration"
    assumptions={ASSUMPTIONS}
    className="fig-panel"
  >
    <PredictionPrompt
      question="A bug that RTL simulation could have caught escapes to post-silicon instead. Roughly how much more does fixing it cost?"
      options={PREDICTION_OPTIONS}
    >
      <CostExplorer />
    </PredictionPrompt>
  </VisualFrame>
);

export default InteractiveCostOfBugGraph;
