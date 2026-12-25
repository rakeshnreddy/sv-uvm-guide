"use client";

import React, { useId } from "react";

import { cn } from "@/lib/utils";

import { DiagramScrollFrame } from "./BlockDiagram";
import { depthFill, FigureDepthDefs, FigureTitleBar, levelFill, rimStroke } from "./figure-depth";

export type CycleValue = number | string | undefined;

export interface CycleSignal {
  name: string;
  kind: "clock" | "bit" | "bus";
  /**
   * `values[k]` is the value *sampled at rising edge k*. It is drawn as
   * changing just after edge k-1 (like a flop output), so the value is stable
   * across edge k. Ignored for `clock`.
   */
  values?: CycleValue[];
  /** Bit signals only: each cell becomes a keyboard-operable toggle. */
  editable?: boolean;
}

export type MarkerTone = "pass" | "fail" | "vacuous" | "pending" | "info" | "sample" | "drive";

export interface CycleMarker {
  /** Edge index the marker belongs to. */
  edge: number;
  tone: MarkerTone;
  /** Accessible description, e.g. "attempt 3 fails: ack low". */
  label: string;
  glyph?: string;
  /** Optional short text drawn under the glyph (e.g. "A3"). */
  short?: string;
}

export interface CycleHighlight {
  from: number;
  to: number;
  tone?: "attempt" | "fail" | "pass" | "info";
  label?: string;
}

interface CycleWaveformProps {
  signals: CycleSignal[];
  edges: number;
  markers?: CycleMarker[];
  highlights?: CycleHighlight[];
  /** Edge shown with a strong cursor line. */
  cursor?: number;
  onToggle?: (signal: string, edge: number) => void;
  onSelectEdge?: (edge: number) => void;
  /** Caption describing the time axis and the sampling convention. */
  caption: string;
  title: string;
  /** Width of one cycle in px (default 44). */
  cycleWidth?: number;
  /** Show the title in a strip at the top of the panel (DESIGN.md section 14). The MDX kit sets it. */
  showTitle?: boolean;
  /** Show the caption inside the panel (the default). The MDX kit turns it off and sets the caption below the panel, as every kit figure has it. */
  showCaption?: boolean;
  className?: string;
}

const LABEL_W = 76;
const ROW_H = 34;
const MARKER_H = 30;
const AXIS_H = 22;
/**
 * The marker row. A 13 px glyph's ink ends about 0.7 px below its baseline; a 9 px short label's ink runs
 * from about 7 px above its baseline to 2.8 px below (a "g"), and its text box from 9 px above to 2 px
 * below. The highlight bands (and the well) start at MARKER_H - 4 with a 1 px outline centred on that edge.
 * Without short labels the glyph keeps its place. When any marker carries a short label, the glyphs move
 * up 2 px and the labels sit 4 px above the band edge, so a label's text box clears every band's outline
 * (whatever its tone) and its ink clears the glyph above it.
 */
export const MARKER_GLYPH_BASELINE = 14;
export const MARKER_GLYPH_BASELINE_LABELLED = 12;
export const MARKER_SHORT_BASELINE = MARKER_H - 8;

const toneStyles: Record<MarkerTone, { glyph: string; className: string }> = {
  pass: { glyph: "✓", className: "fill-fig-emerald-text" },
  fail: { glyph: "✕", className: "fill-fig-rose-text" },
  vacuous: { glyph: "○", className: "fill-fig-slate-text" },
  pending: { glyph: "…", className: "fill-fig-amber-text" },
  // Sky ("the blue band" in captions) is the accent family, distinct from the cyan attempt band.
  info: { glyph: "●", className: "fill-info" },
  sample: { glyph: "▼", className: "fill-fig-violet-text" },
  drive: { glyph: "◆", className: "fill-fig-amber-text" },
};

/**
 * Highlight bands keep their hues (captions name them: the cyan, green, red or rose and blue bands).
 * The blue (info) band is the accent family: its tint is --fig-info-fill and its hairline the info
 * accent at 80%, which holds 3:1 against the screen behind it.
 */
const highlightFill: Record<NonNullable<CycleHighlight["tone"]>, string> = {
  attempt: "fill-fig-cyan-fill stroke-fig-cyan/40",
  fail: "fill-fig-rose-fill stroke-fig-rose/40",
  pass: "fill-fig-emerald-fill stroke-fig-emerald/40",
  info: "fill-fig-info-fill stroke-info/80",
};

const isHigh = (v: CycleValue) => v === 1 || v === "1";
const isUnknown = (v: CycleValue) => v === undefined || v === "X" || v === "x";
const isHighZ = (v: CycleValue) => v === "Z" || v === "z";
const show = (v: CycleValue) => (v === undefined ? "X" : String(v));

/** The X hatch: rose diagonal stripes on a faint rose fill (the visual language's non-colour cue for unknown). */
export function XHatch({ id }: { id: string }) {
  return (
    <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="6" height="6" className="fill-fig-rose-fill" />
      <line x1="0" y1="0" x2="0" y2="6" className="stroke-fig-rose" strokeWidth="2" />
    </pattern>
  );
}

/** A bus value's text: JetBrains Mono at 11 px (BusCell's default), from the notch plus 3 px into its cell, centred on the row's middle. */
export const BUS_TEXT_PX = 11;
const BUS_TEXT_INSET = 3 + 3;
/** Room kept clear after a value for the notch that closes its run. */
const BUS_TEXT_END = 3;
/** The size bus values had before 2026-12-25. Lessons space their cycles for it, so no value is drawn wider than at this size unless its cell has the room. */
const BUS_TEXT_FIT_PX = 10.5;
/** A bus value's natural width at `px`: every JetBrains Mono character advances 0.6 em. */
const busTextWidth = (text: string, px: number) => [...text].length * 0.6 * px;

/**
 * The SVG `textLength` of a bus value with `avail` px of room, or undefined
 * when it fits at its natural width. A value too wide for its room keeps its
 * 11 px height and is condensed to the room, but never below its width at
 * 10.5 px, so by at most 4.5%.
 */
export function busTextLength(text: string, avail: number): number | undefined {
  if (busTextWidth(text, BUS_TEXT_PX) <= avail) return undefined;
  return Math.max(avail, busTextWidth(text, BUS_TEXT_FIT_PX));
}

/**
 * Where a highlight band's side outline (`x0` or `x1`) crosses a bus value's
 * text, the outline leaves a gap the height of the text (0.6 em each side of
 * its middle, and 1 px more), 2.5 px wide, so it never runs through the
 * letters; the band's tint and the rest of its outline are unchanged. Returns
 * the gaps for each band, in band order (empty where none crosses text). A
 * label's `width` is the width it is drawn at (its natural width by default).
 */
export function bandOutlineGaps(
  bands: { x0: number; x1: number }[],
  labels: { x: number; text: string; mid: number; width?: number }[],
): { x: number; y: number; width: number; height: number }[][] {
  const half = 0.6 * BUS_TEXT_PX + 1;
  return bands.map(({ x0, x1 }) =>
    [x0, x1].flatMap((ex) =>
      labels
        .filter((l) => ex > l.x - 1.5 && ex < l.x + (l.width ?? busTextWidth(l.text, BUS_TEXT_PX)) + 1.5)
        .map((l) => ({ x: ex - 1.25, y: l.mid - half, width: 2.5, height: 2 * half })),
    ),
  );
}

/** [x0, x1] less every span in `cover`: the parts of a cell a cyan band or cursor does not already tint. */
export function uncoveredSpans(x0: number, x1: number, cover: [number, number][]): [number, number][] {
  let spans: [number, number][] = [[x0, x1]];
  for (const [c0, c1] of cover) {
    spans = spans.flatMap(([a, b]): [number, number][] => {
      if (c1 <= a || c0 >= b) return [[a, b]];
      const out: [number, number][] = [];
      if (c0 > a) out.push([a, c0]);
      if (c1 < b) out.push([c1, b]);
      return out;
    });
  }
  return spans;
}

/**
 * One cycle of a one-bit trace: slate where low, cyan where high with a faint
 * cyan fill under the high level, and the edge drawn in the new level's colour.
 * The fill is left out where a cyan band or the cursor already tints the cell
 * (`cover`), so the two cyans never stack into a second band. A clock
 * (`clock`) is the quiet neutral with no fill, so data stands out.
 */
export function BitCell({
  x0,
  x1,
  hi,
  lo,
  high,
  edgeFrom,
  y,
  cover = [],
  clock = false,
  depthId,
}: {
  x0: number;
  x1: number;
  hi: number;
  lo: number;
  high: boolean;
  edgeFrom: number | null;
  y: number;
  cover?: [number, number][];
  clock?: boolean;
  /** The id of the drawing's <FigureDepthDefs>: with it a high level is lit (DESIGN.md section 14). */
  depthId?: string;
}) {
  const stroke = clock ? "stroke-muted-foreground/80" : high ? "stroke-fig-cyan" : "stroke-fig-slate";
  return (
    <g fill="none" strokeWidth={clock ? 1.5 : 2} strokeLinecap="square">
      {high && !clock
        ? uncoveredSpans(x0, x1, cover).map(([a, b]) => <rect key={a} x={a} y={hi} width={b - a} height={lo - hi} className="fill-fig-cyan-fill" stroke="none" />)
        : null}
      {/* Depth: the fill deepens toward the high level, and the level itself is a lit trace. */}
      {high && !clock && depthId
        ? uncoveredSpans(x0, x1, cover).map(([a, b]) => <rect key={`lit-${a}`} aria-hidden x={a} y={hi} width={b - a} height={lo - hi} fill={levelFill(depthId)} stroke="none" className="fig-fx" />)
        : null}
      {high && !clock && depthId ? <path aria-hidden d={`M${x0},${y} H${x1}`} className="fig-fx fig-trace fig-trace-flat stroke-fig-cyan" strokeWidth={6} /> : null}
      {edgeFrom !== null ? <line x1={x0} x2={x0} y1={edgeFrom} y2={y} className={stroke} /> : null}
      <line x1={x0} x2={x1} y1={y} y2={y} className={stroke} />
    </g>
  );
}

/** One cycle of a bus: an indigo outline with a faint indigo fill, a crossing where the value changes, and the value in text. */
export function BusCell({ x0, x1, hi, lo, changed, label, notch = 3, textSize = "text-[11px]", textLength, depthId }: { x0: number; x1: number; hi: number; lo: number; changed: boolean; label: string | null; notch?: number; textSize?: string; /** Condense the value to this width (see busTextLength). */ textLength?: number; depthId?: string }) {
  const mid = (hi + lo) / 2;
  const left = changed ? x0 + notch : x0;
  const outline = changed ? `M${x0},${mid} L${left},${hi} L${x1},${hi} M${x0},${mid} L${left},${lo} L${x1},${lo}` : `M${x0},${hi} L${x1},${hi} M${x0},${lo} L${x1},${lo}`;
  const area = changed ? `M${x0},${mid} L${left},${hi} L${x1},${hi} L${x1},${lo} L${left},${lo} Z` : `M${x0},${hi} L${x1},${hi} L${x1},${lo} L${x0},${lo} Z`;
  return (
    <g>
      {/* Depth: the bus is an object in the indigo body hue, lighter at the top, with a lit top edge. */}
      {depthId ? <path aria-hidden d={area} fill={depthFill(depthId, "indigo")} stroke="none" className="fig-fx" /> : null}
      <path d={area} className="fill-fig-indigo-fill" stroke="none" />
      <path d={outline} className="stroke-fig-indigo" strokeWidth={1.5} fill="none" strokeLinejoin="round" />
      {depthId ? <path aria-hidden d={`M${left + 1},${hi + 1.5} H${x1}`} stroke={rimStroke(depthId)} strokeWidth={1} fill="none" className="fig-fx" /> : null}
      {label !== null ? (
        <text x={x0 + notch + 3} y={mid} dominantBaseline="middle" textLength={textLength} lengthAdjust={textLength === undefined ? undefined : "spacingAndGlyphs"} className={cn("fill-fig-indigo-text font-mono font-medium [font-variant-ligatures:none]", textSize)}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

/**
 * Cycle-based waveform used by assertion, clocking, protocol and coverage
 * visuals. Edge k sits in the middle of column k; dashed guides mark the
 * sampling instant. A screen-reader table repeats the sampled values.
 */
export function CycleWaveform({
  signals,
  edges,
  markers = [],
  highlights = [],
  cursor,
  onToggle,
  onSelectEdge,
  caption,
  title,
  cycleWidth = 44,
  showTitle = false,
  showCaption = true,
  className,
}: CycleWaveformProps) {
  const id = useId();
  const W = cycleWidth;
  const width = LABEL_W + edges * W + 8;
  const height = MARKER_H + signals.length * ROW_H + AXIS_H;
  const edgeX = (k: number) => LABEL_W + k * W + W / 2;
  // value[k] spans from just after edge k-1 to just after edge k.
  const segStart = (k: number) => (k === 0 ? LABEL_W : edgeX(k - 1) + W * 0.2);
  const segEnd = (k: number) => (k === edges - 1 ? LABEL_W + edges * W : edgeX(k) + W * 0.2);
  // The textLength of the bus value drawn at index k: its room runs to the end of its run of equal values.
  const busLengthAt = (values: CycleValue[], k: number) => {
    let last = k;
    while (last + 1 < Math.min(values.length, edges) && values[last + 1] === values[k]) last += 1;
    return busTextLength(show(values[k]), segEnd(last) - (segStart(k) + BUS_TEXT_INSET) - BUS_TEXT_END);
  };
  // Where a cyan (attempt) band already tints the rows, a high level draws no fill of its own.
  const cyanCover: [number, number][] = highlights
    .filter((h) => (h.tone ?? "attempt") === "attempt")
    .map((h) => [edgeX(h.from) - W * 0.35, edgeX(h.to) + W * 0.35]);
  const glyphBaseline = markers.some((m) => m.short) ? MARKER_GLYPH_BASELINE_LABELLED : MARKER_GLYPH_BASELINE;
  // The bus values drawn as text (as in the rows below), for the gaps a band's outline leaves around them.
  const busLabels = signals.flatMap((signal, row) => {
    if (signal.kind !== "bus") return [];
    const mid = MARKER_H + row * ROW_H + ROW_H / 2 - 1;
    const values = signal.values ?? [];
    return values.slice(0, edges).flatMap((v, k) => {
      const changed = k > 0 && values[k - 1] !== v;
      if (isUnknown(v) || isHighZ(v) || !(changed || k === 0)) return [];
      return [{ x: segStart(k) + BUS_TEXT_INSET, text: show(v), mid, width: busLengthAt(values, k) }];
    });
  });
  const bandGaps = bandOutlineGaps(
    highlights.map((h) => ({ x0: edgeX(h.from) - W * 0.35, x1: edgeX(h.to) + W * 0.35 })),
    busLabels,
  );

  return (
    <figure className={cn("glass-liquid fig-panel", className)} data-figure-kit="timing">
      {showTitle ? <FigureTitleBar title={title} /> : null}
      <DiagramScrollFrame label={title} initiallyScrolls={false} className="fig-stage">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label={`${title}. ${edges} clock edges.`}
          className="mx-auto block"
        >
          <defs>
            <XHatch id={`${id}-hatch`} />
            <FigureDepthDefs id={id} hues={["indigo"]} width={width} height={height} level />
          </defs>

          {/* The screen the traces are drawn on sits lower than the panel. */}
          <rect aria-hidden x={LABEL_W - 2} y={MARKER_H - 4} width={edges * W + 8} height={signals.length * ROW_H + 4} rx={6} className="fig-fx fig-well" stroke="none" />

          {/* The label column and the row rules, so the signal names line up like a waveform viewer's. */}
          <rect x={0} y={MARKER_H - 4} width={LABEL_W - 4} height={signals.length * ROW_H + 4} rx={6} className="fill-foreground/[0.035]" />
          {signals.map((signal, row) =>
            row === 0 ? null : (
              <line key={`rule-${signal.name}`} x1={4} x2={width - 4} y1={MARKER_H + row * ROW_H} y2={MARKER_H + row * ROW_H} className="stroke-border/70" strokeWidth={1} />
            ),
          )}

          {highlights.map((h, i) => (
            <React.Fragment key={`hl-${i}`}>
              {/* Where the band's side crosses a bus value, its outline leaves a gap around the text (see bandOutlineGaps). */}
              {bandGaps[i].length ? (
                <mask id={`${id}-band-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={width} height={height}>
                  <rect width={width} height={height} fill="white" />
                  {bandGaps[i].map((g, j) => (
                    <rect key={j} x={g.x} y={g.y} width={g.width} height={g.height} fill="black" />
                  ))}
                </mask>
              ) : null}
              <rect
                x={edgeX(h.from) - W * 0.35}
                y={MARKER_H - 4}
                width={edgeX(h.to) - edgeX(h.from) + W * 0.7}
                height={signals.length * ROW_H + 6}
                rx={6}
                className={cn("fig-band", highlightFill[h.tone ?? "attempt"])}
                strokeWidth={1}
                mask={bandGaps[i].length ? `url(#${id}-band-${i})` : undefined}
              >
                {h.label ? <title>{h.label}</title> : null}
              </rect>
            </React.Fragment>
          ))}

          {/* Sampling guides at every rising edge */}
          {Array.from({ length: edges }, (_, k) => (
            <line
              key={`edge-${k}`}
              x1={edgeX(k)}
              x2={edgeX(k)}
              y1={MARKER_H - 4}
              y2={MARKER_H + signals.length * ROW_H}
              className={k === cursor ? "stroke-fig-cyan" : "stroke-muted-foreground/25"}
              strokeWidth={k === cursor ? 2 : 1}
              strokeDasharray={k === cursor ? undefined : "3 3"}
            />
          ))}

          {/* Markers */}
          {markers.map((m, i) => {
            const style = toneStyles[m.tone];
            return (
              <g key={`mk-${i}`}>
                <title>{m.label}</title>
                <text x={edgeX(m.edge)} y={glyphBaseline} textAnchor="middle" className={cn("text-[13px] font-bold", style.className)}>
                  {m.glyph ?? style.glyph}
                </text>
                {m.short ? (
                  <text x={edgeX(m.edge)} y={MARKER_SHORT_BASELINE} textAnchor="middle" className="fill-muted-foreground text-[9px]">
                    {m.short}
                  </text>
                ) : null}
              </g>
            );
          })}

          {signals.map((signal, row) => {
            const top = MARKER_H + row * ROW_H;
            const hi = top + 6;
            const lo = top + ROW_H - 8;
            const mid = (hi + lo) / 2;
            return (
              <g key={signal.name}>
                <text x={6} y={mid} dominantBaseline="middle" className="fill-foreground font-mono text-[11px] [font-variant-ligatures:none]">
                  {signal.name}
                </text>
                {signal.kind === "clock" ? (
                  <path
                    d={Array.from({ length: edges }, (_, k) => {
                      const x0 = LABEL_W + k * W;
                      const xe = edgeX(k);
                      const x1 = x0 + W;
                      return `${k === 0 ? `M${x0},${lo}` : `L${x0},${lo}`} L${xe},${lo} L${xe},${hi} L${x1},${hi} L${x1},${lo}`;
                    }).join(" ")}
                    fill="none"
                    className="stroke-muted-foreground/80"
                    strokeWidth={1.5}
                    strokeLinejoin="round"
                  />
                ) : (
                  (signal.values ?? []).slice(0, edges).map((v, k) => {
                    const x0 = segStart(k);
                    const x1 = segEnd(k);
                    const prev = k > 0 ? signal.values?.[k - 1] : v;
                    const changed = k > 0 && prev !== v;
                    const cell = (() => {
                      if (isUnknown(v)) return <rect x={x0} y={hi} width={x1 - x0} height={lo - hi} fill={`url(#${id}-hatch)`} />;
                      if (isHighZ(v))
                        return <line x1={x0} x2={x1} y1={mid} y2={mid} className="stroke-fig-amber" strokeWidth={2} strokeDasharray="4 3" />;
                      if (signal.kind === "bit") {
                        const high = isHigh(v);
                        const y = high ? hi : lo;
                        const py = isHigh(prev) ? hi : isUnknown(prev) || isHighZ(prev) ? mid : lo;
                        return <BitCell x0={x0} x1={x1} hi={hi} lo={lo} high={high} edgeFrom={changed ? py : null} y={y} cover={cyanCover} depthId={id} />;
                      }
                      const labelled = changed || k === 0;
                      return <BusCell x0={x0} x1={x1} hi={hi} lo={lo} changed={changed} label={labelled ? show(v) : null} textLength={labelled ? busLengthAt(signal.values ?? [], k) : undefined} depthId={id} />;
                    })();
                    if (!signal.editable || signal.kind !== "bit" || !onToggle) return <g key={k}>{cell}</g>;
                    return (
                      <g
                        key={k}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isHigh(v)}
                        aria-label={`${signal.name} at edge ${k}: ${show(v)}. Toggle.`}
                        onClick={() => onToggle(signal.name, k)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onToggle(signal.name, k);
                          }
                        }}
                        className="cursor-pointer focus:outline-none [&:focus-visible>rect:first-child]:stroke-ring"
                      >
                        <rect
                          x={edgeX(k) - W / 2 + 2}
                          y={top + 2}
                          width={W - 4}
                          height={ROW_H - 4}
                          rx={4}
                          className="fill-transparent stroke-transparent hover:fill-fig-cyan/10"
                          strokeWidth={2}
                        />
                        {cell}
                      </g>
                    );
                  })
                )}
              </g>
            );
          })}

          {/* Edge axis */}
          {Array.from({ length: edges }, (_, k) =>
            onSelectEdge ? (
              <g
                key={`ax-${k}`}
                role="button"
                tabIndex={0}
                aria-label={`Select edge ${k}`}
                aria-pressed={k === cursor}
                onClick={() => onSelectEdge(k)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectEdge(k);
                  }
                }}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-ring"
              >
                <rect x={edgeX(k) - 12} y={height - AXIS_H + 2} width={24} height={AXIS_H - 4} rx={4} className={k === cursor ? "fill-fig-cyan-fill" : "fill-transparent"} strokeWidth={1.5} />
                <text x={edgeX(k)} y={height - 8} textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
                  {k}
                </text>
              </g>
            ) : (
              <text key={`ax-${k}`} x={edgeX(k)} y={height - 8} textAnchor="middle" className="fill-muted-foreground font-mono text-[11px]">
                {k}
              </text>
            ),
          )}
        </svg>
      </DiagramScrollFrame>
      {showCaption ? <figcaption className="fig-caption text-xs text-muted-foreground">{caption}</figcaption> : null}
      {/* sr-only on a wrapper: tables ignore the 1px width sr-only relies on and would overflow. */}
      <div className="sr-only">
      <table>
        <caption>{title}: value sampled at each edge</caption>
        <thead>
          <tr>
            <th scope="col">Signal</th>
            {Array.from({ length: edges }, (_, k) => (
              <th key={k} scope="col">
                edge {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {signals
            .filter((s) => s.kind !== "clock")
            .map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                {Array.from({ length: edges }, (_, k) => (
                  <td key={k}>{show(s.values?.[k])}</td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
