"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { FigureDepthDefs, ObjectBody, ObjectRim, ObjectShadow, shadowFilter } from "@/components/visual-system/figure-depth";
import { HintLadder } from "@/components/visual-system/HintLadder";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { usePlayback } from "@/components/visual-system/usePlayback";
import {
  classSourceLines,
  formatQueue,
  getHeapPreset,
  gradeMonitor,
  heapPresets,
  MONITOR_SAMPLES,
  monitorScenario,
  scenarioCodeLines,
  simulateHeap,
  type HeapObject,
  type HeapPreset,
  type HeapScenario,
  type HeapScenarioId,
  type HeapState,
  type MonitorVariant,
} from "@/lib/sv-object-model";
import { useSvgFontSize } from "@/hooks/useSvgFontSize";
import { cn } from "@/lib/utils";

export const OBJECT_MODEL_ASSUMPTIONS = [
  "Implements IEEE 1800-2023 Clause 8: handles start null (§8.4); new initializes properties then runs the constructor (§8.7); h2 = h1 copies the handle and h2 = new h1 is a shallow copy that skips the constructor and shares nested objects (§8.12).",
  "A queue property is copied element by element by a shallow copy, so it is never shared (§7.6).",
  "copy() is the user-written deep copy shown in the class code. It is a convention, not a built-in method.",
  "Grey objects are unreachable: no handle in scope leads to them, so they are eligible for automatic reclamation (§8.29). When a simulator actually frees memory is not modelled.",
  "A null access stops the run, as simulators do. The standard calls it illegal with an indeterminate result (§8.4).",
  "Object names such as packet@1 mimic simulator handle names; real tools number objects differently.",
];

// ---------------------------------------------------------------------------
// Heap picture
// ---------------------------------------------------------------------------

// Figure look (DESIGN.md section 14): the heap is a recessed screen inside the glass panel; handle variables are
// lit amber pills (testbench variables), objects are lit indigo boxes (data), a handle at rest is a neutral line, and
// what this step changed is the one focal part (raised, full strength, its new handle a lit cyan trace).

const VAR_X = 4;
const VAR_W = 92;
const CHIP_H = 24;
const ROW_GAP = 8;
const COL_X1 = 128;
const COL_W: Record<number, number> = { 1: 150, 2: 114 };
const COL_GAP = 24;
const TITLE_H = 22;
const FIELD_H = 16;
const BOX_GAP = 12;
const VIEW_W = 420;
/** Advance of the mono face (JetBrains Mono), in em. */
const MONO_EM = 0.6;

/** Text sizes in viewBox units: never smaller than before, and never under about 11.5 px rendered. */
interface HeapType {
  chip: number;
  field: number;
  title: number;
  label: number;
  axis: number;
  /** viewBox units per rendered CSS px. */
  px: number;
}

const heapType = (floor: number): HeapType => ({
  px: floor / 11.5,
  chip: Math.max(12.5, floor),
  field: Math.max(11.5, floor),
  title: Math.max(12, floor),
  label: Math.max(10, floor),
  axis: Math.max(9, floor),
});

const monoWidth = (text: string, size: number) => [...text].length * size * MONO_EM;
/**
 * The ▲ "changed" mark is drawn as its own glyph in a fixed slot before the label, so the label's width never depends
 * on how wide the fallback font draws ▲ (about 1 em, not the 0.6 em of the mono face).
 */
const MARK_EM = 1.2;
const markWidth = (size: number) => size * MARK_EM;

function ChangedMark({ x, y, size, className }: { x: number; y: number; size: number; className: string }) {
  return (
    <text x={x + size * 0.5} y={y} textAnchor="middle" fontSize={size} className={className}>
      ▲
    </text>
  );
}

interface VarSlot {
  key: string;
  label: string;
  ref: string | null;
  x: number;
  y: number;
  w: number;
  changed: boolean;
}

interface BoxSlot {
  object: HeapObject;
  x: number;
  y: number;
  w: number;
  h: number;
  titleY: number;
  rows: { name: string; text: string; ref?: string | null; changed: boolean; y: number; top: number }[];
}

function fieldText(object: HeapObject, name: string) {
  const f = object.fields[name];
  if (f.kind === "int") return `${name} = ${f.value}`;
  if (f.kind === "intQueue") return `${name} = ${formatQueue(f.items)}`;
  return f.ref ? `${name}` : `${name} = null`;
}

/** The object one queue of stored handles refers to more than once: the aliasing bug (stored handles, one object, where copies were meant). */
function aliasedTarget(scenario: HeapScenario, state: HeapState): string | null {
  for (const v of scenario.vars) {
    const value = state.vars[v.name];
    if (value.kind !== "handleQueue") continue;
    const seen = new Set<string>();
    for (const r of value.refs) {
      if (!r) continue;
      if (seen.has(r)) return r;
      seen.add(r);
    }
  }
  return null;
}

/** The heap's focal part: the shared object of an aliasing bug, else what this step changed, else (before the first statement) the null handles. */
type HeapFocus = { kind: "obj"; id: string } | { kind: "var"; name: string } | { kind: "field"; id: string; name: string } | { kind: "handles" } | null;

function heapFocus(scenario: HeapScenario, state: HeapState, changed: string[]): HeapFocus {
  const alias = aliasedTarget(scenario, state);
  if (alias) return { kind: "obj", id: alias };
  const obj = changed.find((c) => c.startsWith("obj:"));
  if (obj) return { kind: "obj", id: obj.slice(4) };
  const v = changed.find((c) => c.startsWith("var:"));
  if (v) return { kind: "var", name: v.slice(4) };
  const field = changed.find((c) => c.startsWith("field:"));
  if (field) {
    const path = field.slice(6);
    const dot = path.lastIndexOf(".");
    return { kind: "field", id: path.slice(0, dot), name: path.slice(dot + 1) };
  }
  if (changed.length === 0 && state.objects.length === 0) return { kind: "handles" };
  return null;
}

/** Spacing of one layout pass, in viewBox units. */
interface HeapSpacing {
  top: number;
  rowGap: number;
  varX: number;
  chipH: number;
  /** Room under the drawing for the axis labels, in em of their size. */
  axisEm: number;
}

function layoutPass(scenario: HeapScenario, state: HeapState, changed: string[], type: HeapType, { top, rowGap, varX, chipH, axisEm }: HeapSpacing) {
  // Stacked queue pills keep at least 6 px between them.
  const queueGap = Math.max(4, 6 * type.px);
  const slots: VarSlot[] = [];
  const labels: { text: string; y: number; x: number }[] = [];
  // The handle column: wide enough for the longest label, the ▲ mark and "∅ null" at the sizes in use.
  const nullW = monoWidth("∅ null", type.label);
  let chipW = VAR_W;
  for (const v of scenario.vars) {
    const value = state.vars[v.name];
    if (value.kind === "handle") chipW = Math.max(chipW, Math.ceil(9 + markWidth(type.chip) + monoWidth(v.name, type.chip) + 8 + nullW + 8));
    else value.refs.forEach((_, i) => (chipW = Math.max(chipW, Math.ceil(14 + 9 + markWidth(type.chip) + monoWidth(`[${i}]`, type.chip) + 8 + nullW + 8))));
  }
  let y = top;
  let lastOwner: string | undefined;
  let lastBottom = top;
  const ownerH = Math.max(14, Math.ceil(type.label * 1.3));
  const queueH = Math.max(18, Math.ceil(type.label * 1.3) + 4);
  for (const v of scenario.vars) {
    if (v.owner && v.owner !== lastOwner) {
      labels.push({ text: v.owner.toUpperCase(), x: varX, y: y + ownerH - 5 });
      y += ownerH;
      lastOwner = v.owner;
    }
    const value = state.vars[v.name];
    const varChanged = changed.includes(`var:${v.name}`);
    if (value.kind === "handle") {
      slots.push({ key: v.name, label: v.name, ref: value.ref, x: varX, y, w: chipW, changed: varChanged });
      lastBottom = y + chipH;
      y += chipH + rowGap;
    } else {
      labels.push({ text: `${v.name}[$]${value.refs.length ? "" : "  (empty)"}`, x: varX, y: y + queueH - 6 });
      y += queueH;
      lastBottom = y;
      value.refs.forEach((r, i) => {
        slots.push({ key: `${v.name}[${i}]`, label: `[${i}]`, ref: r, x: varX + 14, y, w: chipW - 14, changed: varChanged && i === value.refs.length - 1 });
        lastBottom = y + chipH;
        y += chipH + queueGap;
      });
      y += rowGap - queueGap;
    }
  }
  const varRight = Math.max(varX + chipW, ...labels.map((l) => l.x + monoWidth(l.text, type.label)));

  // Object columns: as wide as their longest title or field, never narrower than before.
  const columnOf = (o: HeapObject) => scenario.classes.find((c) => c.name === o.className)?.column ?? 1;
  const widthOf = (column: number) =>
    state.objects
      .filter((o) => (columnOf(o) === 2 ? 2 : 1) === column)
      .reduce((w, o) => {
        const titleW = (changed.includes(`obj:${o.id}`) ? markWidth(type.title) : 0) + monoWidth(`${o.id}${o.reachable ? "" : "  ⊘ GC"}`, type.title);
        const fields = Object.keys(o.fields).map((n) => (changed.includes(`field:${o.id}.${n}`) ? markWidth(type.field) : 0) + monoWidth(fieldText(o, n), type.field));
        return Math.max(w, Math.ceil(6 + titleW + 3), ...fields.map((fw) => Math.ceil(8 + fw + 10)));
      }, COL_W[column]);
  // The left inset of the handle column (varX past VAR_X) comes out of the air before the objects, so the objects keep
  // their place and the two object columns still sit side by side where they did.
  const x1 = Math.max(COL_X1, Math.ceil(varRight) + 32 - (varX - VAR_X));
  const w1 = widthOf(1);
  const w2 = widthOf(2);
  const hasColumn2 = state.objects.some((o) => columnOf(o) === 2);
  // When the two object columns do not fit side by side at a legible size, column 2 stacks under column 1 and the
  // handles that reach it arrive on its right edge.
  const stacked = hasColumn2 && x1 + w1 + COL_GAP + w2 + 4 > VIEW_W;
  const colX = { 1: x1, 2: stacked ? x1 : x1 + w1 + COL_GAP };
  const colW = { 1: stacked ? Math.max(w1, w2) : w1, 2: stacked ? Math.max(w1, w2) : w2 };

  const titleH = Math.max(TITLE_H, Math.ceil(type.title + 10));
  const fieldH = Math.max(FIELD_H, Math.ceil(type.field * 1.35));
  const boxes: BoxSlot[] = [];
  const colY: Record<number, number> = { 1: top, 2: top };
  const order = stacked ? [...state.objects.filter((o) => columnOf(o) !== 2), ...state.objects.filter((o) => columnOf(o) === 2)] : state.objects;
  for (const object of order) {
    const column = stacked ? 1 : columnOf(object) === 2 ? 2 : 1;
    const own = columnOf(object) === 2 ? 2 : 1;
    const names = Object.keys(object.fields);
    const x = colX[own];
    const w = colW[own];
    const boxTop = colY[column];
    const h = titleH + names.length * fieldH + 8;
    boxes.push({
      object,
      x,
      y: boxTop,
      w,
      h,
      titleY: boxTop + titleH - 7,
      rows: names.map((name, i) => {
        const f = object.fields[name];
        return {
          name,
          text: fieldText(object, name),
          ref: f.kind === "handle" ? f.ref : undefined,
          changed: changed.includes(`field:${object.id}.${name}`),
          y: boxTop + titleH + i * fieldH + fieldH - 5,
          top: boxTop + titleH + i * fieldH,
        };
      }),
    });
    colY[column] = boxTop + h + BOX_GAP;
  }
  // Draw (and so read) the objects in the model's order, whatever column they were placed in.
  boxes.sort((a, b) => state.objects.indexOf(a.object) - state.objects.indexOf(b.object));
  const contentBottom = Math.max(lastBottom, ...boxes.map((b) => b.y + b.h));
  const height = Math.max(Math.max(y, ...Object.values(colY)) + 6, contentBottom + Math.ceil(type.axis * axisEm) + 2);
  return { slots, labels, boxes, height, stacked, objectsX: colX[1], varX, chipH, fieldH, contentBottom, plain: Math.max(y, ...Object.values(colY)) + 6 };
}

function layoutHeap(scenario: HeapScenario, state: HeapState, changed: string[], type: HeapType) {
  // The drawing keeps at least 8 px of air inside the well on the left and at the top, and 6 px between stacked pills.
  const minTop = 8 * type.px;
  const minGap = 6 * type.px;
  const varX = Math.max(VAR_X, Math.ceil(minTop));
  // On a phone (the drawing narrower than its viewBox, so a px is more than 1.1 units) the text is larger than the pills
  // were drawn for: the pills lose 2 units of height (about 1.5 px) so the margins fit in the height the drawing had.
  // At desktop widths the drawing is 600 px wide (a px is 0.7 units) and the pills keep their height.
  const chipH = type.px > 1.1 ? CHIP_H - 2 : CHIP_H;
  const first = layoutPass(scenario, state, changed, type, { top: Math.max(8, minTop), rowGap: Math.max(ROW_GAP, minGap), varX, chipH, axisEm: 1.3 });
  // With objects drawn, larger text already makes the drawing taller: keep the margins.
  if (state.objects.length > 0) return first;
  // Before the first object (the default state) the drawing keeps the height it had (the reserved height of the
  // lesson slot), within 3 px: take the room from the top margin and the gaps between the pills down to their
  // minimums, then from the room under the axis labels.
  const target = layoutPass(scenario, state, changed, type, { top: 8, rowGap: ROW_GAP, varX: VAR_X, chipH: CHIP_H, axisEm: 1.3 }).plain + 3 * type.px;
  if (first.height <= target) return first;
  const steps = [0, 0.25, 0.5, 0.75, 1];
  for (const axisEm of [1.3, 1.2, 1.1]) {
    for (const t of steps) {
      const top = Math.max(8, minTop) - t * (Math.max(8, minTop) - minTop);
      for (const g of steps) {
        const rowGap = Math.max(ROW_GAP, minGap) - g * (Math.max(ROW_GAP, minGap) - minGap);
        const next = layoutPass(scenario, state, changed, type, { top, rowGap, varX, chipH, axisEm });
        if (next.height <= target) return next;
      }
    }
  }
  return layoutPass(scenario, state, changed, type, { top: minTop, rowGap: minGap, varX, chipH, axisEm: 1.1 });
}

function arrowPath(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(24, (x2 - x1) / 2);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

/** Text alternative: every handle and where it points, plus each object's reachability. */
export function describeHeap(scenario: HeapScenario, state: HeapState): string[] {
  const lines: string[] = [];
  for (const v of scenario.vars) {
    const value = state.vars[v.name];
    if (value.kind === "handle") lines.push(value.ref ? `${v.name} → ${value.ref}` : `${v.name} = null`);
    else if (value.refs.length === 0) lines.push(`${v.name} is an empty queue of handles`);
    else value.refs.forEach((r, i) => lines.push(`${v.name}[${i}] → ${r ?? "null"}`));
  }
  for (const o of state.objects) {
    const fields = Object.entries(o.fields).map(([name, f]) =>
      f.kind === "handle" ? (f.ref ? `${name} → ${f.ref}` : `${name} = null`) : f.kind === "int" ? `${name} = ${f.value}` : `${name} = ${formatQueue(f.items)}`,
    );
    lines.push(`${o.id}: ${fields.join(", ")}${o.reachable ? "" : " — unreachable, eligible for garbage collection"}`);
  }
  for (const [key, value] of Object.entries(state.statics)) lines.push(`${key} = ${value} (static: one per class)`);
  return lines;
}

interface HeapViewProps {
  scenario: HeapScenario;
  state: HeapState;
  changed?: string[];
  caption?: string;
  className?: string;
}

type ArrowTone = "rest" | "changed" | "alias" | "gone";

interface HeapArrow {
  key: string;
  d: string;
  tone: ArrowTone;
  title: string;
}

const arrowStroke: Record<ArrowTone, string> = {
  rest: "stroke-foreground/75",
  changed: "stroke-fig-cyan",
  alias: "stroke-fig-rose",
  gone: "stroke-muted-foreground",
};
const arrowFill: Record<ArrowTone, string> = {
  rest: "fill-foreground/75",
  changed: "fill-fig-cyan",
  alias: "fill-fig-rose",
  gone: "fill-muted-foreground",
};

/** Handles are labelled chips; arrows point to object boxes; unreachable objects are dashed and grey. */
export function HeapView({ scenario, state, changed = [], caption, className }: HeapViewProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  // Text keeps about 11.5 px at every width (never smaller than before); the layout widens its pills and boxes to fit.
  const floor = useSvgFontSize(svgRef, VIEW_W, { min: 1, max: 18 });
  const type = useMemo(() => heapType(floor), [floor]);
  const { slots, labels, boxes, height, stacked, objectsX, varX, chipH } = useMemo(() => layoutHeap(scenario, state, changed, type), [scenario, state, changed, type]);
  const focus = useMemo(() => heapFocus(scenario, state, changed), [scenario, state, changed]);
  const alias = useMemo(() => aliasedTarget(scenario, state), [scenario, state]);
  const boxById = new Map(boxes.map((b) => [b.object.id, b]));
  // In the stacked layout a handle from a field reaches a column-2 object on its right edge.
  const fromRight = (ref: string) => stacked && scenario.classes.find((c) => c.name === boxById.get(ref)?.object.className)?.column === 2;
  // Spread the arrowheads of several handles to one object along the edge they arrive on.
  const totals = new Map<string, number>();
  const count = (ref: string | null | undefined, side: string) => {
    if (ref) totals.set(`${ref}|${side}`, (totals.get(`${ref}|${side}`) ?? 0) + 1);
  };
  boxes.forEach((b) => b.rows.forEach((r) => r.ref && count(r.ref, fromRight(r.ref) ? "r" : "l")));
  slots.forEach((s) => count(s.ref, "l"));
  const incoming = new Map<string, number>();
  const target = (ref: string, right = false) => {
    const box = boxById.get(ref);
    if (!box) return null;
    const side = `${ref}|${right ? "r" : "l"}`;
    const k = incoming.get(side) ?? 0;
    incoming.set(side, k + 1);
    const n = totals.get(side) ?? 1;
    return { x: right ? box.x + box.w : box.x, y: n === 1 ? box.y + 12 : box.y + 8 + (k * (box.h - 16)) / (n - 1) };
  };
  const unreachable = state.objects.filter((o) => !o.reachable).length;
  const summary = `Heap: ${slots.filter((s) => s.ref).length} non-null handle${slots.filter((s) => s.ref).length === 1 ? "" : "s"}, ${state.objects.length} object${state.objects.length === 1 ? "" : "s"}${unreachable ? `, ${unreachable} unreachable` : ""}.`;
  const lines = describeHeap(scenario, state);

  const isFocalObj = (id: string) => focus?.kind === "obj" && focus.id === id;
  const focalVarSlot = focus?.kind === "var" ? slots.find((s) => s.changed) : undefined;
  const objectHue = (o: HeapObject) => (o.id === alias ? "rose" : "indigo");

  const fieldArrows = boxes.flatMap((b) =>
    b.rows
      .filter((r) => r.ref)
      .map((r): HeapArrow | null => {
        const right = fromRight(r.ref as string);
        const t = target(r.ref as string, right);
        if (!t) return null;
        const x1 = b.x + b.w - 8;
        const y1 = r.y - 3.5;
        const d = right
          ? `M ${x1} ${y1} C ${b.x + b.w + 40} ${y1}, ${t.x + 48} ${t.y}, ${t.x + 1} ${t.y}`
          : t.x > x1
            ? arrowPath(x1, y1, t.x, t.y)
            : `M ${x1} ${y1} C ${x1 + 40} ${y1}, ${x1 + 40} ${t.y}, ${t.x + 1} ${t.y}`;
        const tone: ArrowTone = !b.object.reachable ? "gone" : r.changed ? "changed" : "rest";
        return { key: `${b.object.id}.${r.name}`, d, tone, title: `${b.object.id}.${r.name} refers to ${r.ref}` };
      })
      .filter((a): a is HeapArrow => a !== null),
  );
  // A stored handle (a queue entry) to the shared object is the aliasing bug: rose. A handle this step set is cyan.
  const slotTone = (s: VarSlot): ArrowTone => (s.ref && s.ref === alias && s.label.startsWith("[") ? "alias" : s.changed ? "changed" : "rest");
  const varArrows = slots.map((s) => {
    const t = s.ref ? target(s.ref) : null;
    if (!t) return null;
    const tone = slotTone(s);
    return { key: s.key, d: arrowPath(s.x + s.w - 10, s.y + chipH / 2, t.x, t.y), tone, title: `${s.key} refers to ${s.ref}` };
  });
  const tones: ArrowTone[] = ["rest", "changed", "alias", "gone"];
  const marker = (tone: ArrowTone) => `url(#${uid}-arrow-${tone})`;

  // A pill's label sits on the baseline it had; larger text is centred in the pill instead.
  const chipBase = (s: VarSlot) => s.y + (type.chip > 12.5 ? chipH / 2 + type.chip * 0.36 : 16);
  const slot = (s: VarSlot) => {
    const lit = s.changed || focus?.kind === "handles";
    const a = varArrows[slots.indexOf(s)];
    return (
      <g key={s.key}>
        <ObjectBody id={uid} hue="amber" x={s.x} y={s.y} w={s.w} h={chipH} rx={12} level={lit ? "full" : "rest"} />
        <rect x={s.x} y={s.y} width={s.w} height={chipH} rx={12} fill="none" strokeWidth={s.changed ? 2.5 : 1.25} className="stroke-fig-amber" />
        <ObjectRim id={uid} x={s.x} y={s.y} w={s.w} h={chipH} rx={12} />
        {s.changed ? <ChangedMark x={s.x + 9} y={chipBase(s)} size={type.chip} className="fill-foreground font-semibold" /> : null}
        <text x={s.x + 9 + (s.changed ? markWidth(type.chip) : 0)} y={chipBase(s)} fontSize={type.chip} className="fill-foreground font-mono font-semibold [font-variant-ligatures:none]">
          {s.label}
        </text>
        {s.ref ? (
          <circle cx={s.x + s.w - 10} cy={s.y + chipH / 2} r={3.5} className={arrowFill[slotTone(s)]} />
        ) : (
          <text x={s.x + s.w - 8} y={chipBase(s)} textAnchor="end" fontSize={type.label} className="fill-foreground/70 font-mono [font-variant-ligatures:none]">
            ∅ null
          </text>
        )}
        {a ? (
          <path d={a.d} fill="none" strokeWidth={a.tone === "changed" ? 2.5 : 1.5} markerEnd={marker(a.tone)} className={arrowStroke[a.tone]}>
            <title>{a.title}</title>
          </path>
        ) : null}
      </g>
    );
  };

  return (
    <figure className={cn("min-w-0 space-y-2", className)}>
      {/* The heap is a screen: a recessed well over an opaque card, so its labels keep the contrast they had on the card. */}
      <div className="fig-stage overflow-x-auto rounded-xl border border-fig-generic bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] !p-0 shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]">
        <svg ref={svgRef} viewBox={`0 0 ${VIEW_W} ${height}`} role="img" aria-label={summary} className="mx-auto block w-full min-w-[300px] max-w-[600px] text-foreground">
          <defs>
            <FigureDepthDefs id={uid} hues={["amber", "indigo", "rose", "tier"]} width={VIEW_W} height={height} />
            {tones.map((tone) => (
              <marker key={tone} id={`${uid}-arrow-${tone}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className={arrowFill[tone]} />
              </marker>
            ))}
          </defs>
          <text x={varX + 6} y={height - Math.max(4, Math.ceil(type.axis * 0.3))} fontSize={type.axis} className="fill-foreground/70">
            handles
          </text>
          <text x={objectsX} y={height - Math.max(4, Math.ceil(type.axis * 0.3))} fontSize={type.axis} className="fill-foreground/70">
            objects (heap)
          </text>

          {labels.map((l) => (
            <text key={`${l.text}-${l.y}`} x={l.x} y={l.y} fontSize={type.label} className="fill-foreground/70 font-mono font-semibold [font-variant-ligatures:none]">
              {l.text}
            </text>
          ))}

          {/* One blurred pass for every shadow: the focal part sits higher (7 instead of 3). Unreachable boxes cast none. */}
          <g aria-hidden className="fig-fx fig-fx-blur" filter={shadowFilter(uid)}>
            {boxes
              .filter((b) => b.object.reachable)
              .map((b) => (
                <ObjectShadow key={b.object.id} x={b.x} y={b.y} w={b.w} h={b.h} rx={4} rise={isFocalObj(b.object.id) ? 7 : 3} />
              ))}
            {slots.map((s) => (
              <ObjectShadow key={s.key} x={s.x} y={s.y} w={s.w} h={chipH} rx={12} rise={s.changed || focus?.kind === "handles" ? 7 : 3} />
            ))}
          </g>
          {/* The lit traces: a band under each handle this step set, and under the handles of an aliasing bug. */}
          <g aria-hidden className="fig-fx">
            {[...fieldArrows, ...varArrows].map((a) =>
              a && (a.tone === "changed" || a.tone === "alias") ? <path key={a.key} d={a.d} strokeWidth={6} className={cn("fig-trace", arrowStroke[a.tone])} /> : null,
            )}
          </g>

          {boxes.map((b) => {
            const focal = isFocalObj(b.object.id);
            const hue = objectHue(b.object);
            return (
              <g key={b.object.id} data-fig-focus={focal ? (b.object.id === alias ? "shared-object" : "new-object") : undefined}>
                <title>{`${b.object.id}${b.object.reachable ? "" : ": unreachable, eligible for garbage collection"}`}</title>
                {b.object.reachable ? <ObjectBody id={uid} hue={hue} x={b.x} y={b.y} w={b.w} h={b.h} rx={4} level={focal || hue === "rose" ? "full" : "rest"} /> : null}
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  rx={4}
                  strokeWidth={focal || changed.includes(`obj:${b.object.id}`) ? 2.5 : 1.5}
                  strokeDasharray={b.object.reachable ? undefined : "5 3"}
                  className={b.object.reachable ? (hue === "rose" ? "fill-none stroke-fig-rose" : "fill-none stroke-fig-indigo") : "fill-transparent stroke-muted-foreground"}
                />
                {b.object.reachable ? <ObjectRim id={uid} x={b.x} y={b.y} w={b.w} h={b.h} rx={4} /> : null}
                {changed.includes(`obj:${b.object.id}`) ? (
                  <ChangedMark x={b.x + 6} y={b.titleY} size={type.title} className={cn("font-semibold", b.object.reachable ? "fill-foreground" : "fill-foreground/70")} />
                ) : null}
                <text
                  x={b.x + 6 + (changed.includes(`obj:${b.object.id}`) ? markWidth(type.title) : 0)}
                  y={b.titleY}
                  fontSize={type.title}
                  className={cn("font-mono font-semibold [font-variant-ligatures:none]", b.object.reachable ? "fill-foreground" : "fill-foreground/70")}
                >
                  {b.object.id}
                  {b.object.reachable ? "" : "  ⊘ GC"}
                </text>
                {b.rows.map((r) => {
                  const focalRow = focus?.kind === "field" && focus.id === b.object.id && focus.name === r.name;
                  return (
                    <g key={r.name} data-fig-focus={focalRow ? "changed-field" : undefined}>
                      {r.changed ? (
                        // The "just changed" ring of the visual language: a cyan outline round the field this step wrote.
                        <rect x={b.x + 3} y={r.y - type.field * 1.02 - 0.3} width={b.w - 6} height={type.field * 1.32 + 0.6} rx={3} strokeWidth={1.5} className="fill-fig-cyan-fill stroke-fig-cyan" />
                      ) : null}
                      {r.changed ? <ChangedMark x={b.x + 8} y={r.y} size={type.field} className="fill-fig-cyan-text font-semibold" /> : null}
                      <text
                        x={b.x + 8 + (r.changed ? markWidth(type.field) : 0)}
                        y={r.y}
                        fontSize={type.field}
                        className={cn(
                          "font-mono [font-variant-ligatures:none]",
                          r.changed ? "fill-fig-cyan-text font-semibold" : b.object.reachable ? "fill-foreground" : "fill-foreground/70",
                        )}
                      >
                        {r.text}
                      </text>
                      {r.ref ? <circle cx={b.x + b.w - 8} cy={r.y - 3.5} r={3} className={arrowFill[!b.object.reachable ? "gone" : r.changed ? "changed" : "rest"]} /> : null}
                    </g>
                  );
                })}
              </g>
            );
          })}

          {fieldArrows.map((a) => (
            <path key={a.key} d={a.d} fill="none" strokeWidth={a.tone === "changed" ? 2.5 : 1.5} markerEnd={marker(a.tone)} className={arrowStroke[a.tone]}>
              <title>{a.title}</title>
            </path>
          ))}

          {focus?.kind === "handles" ? (
            <g data-fig-focus="null-handles">{slots.map(slot)}</g>
          ) : (
            slots.map((s) => (s === focalVarSlot ? <g key={s.key} data-fig-focus="changed-handle">{slot(s)}</g> : slot(s)))
          )}
        </svg>
      </div>
      <figcaption className="text-xs text-muted-foreground">
        {caption ?? "Amber pills are handle variables, boxes are objects, arrows are handles. ▲ marks what this step changed; dashed grey boxes marked ⊘ GC have no handle left."}
      </figcaption>
      <details className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-xs" open>
        <summary className="cursor-pointer font-medium text-foreground">Handles and targets, in words</summary>
        <ul className="mt-1 space-y-0.5 font-mono text-xs text-foreground [font-variant-ligatures:none]" aria-label="Handles and targets">
          {lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </details>
    </figure>
  );
}

// ---------------------------------------------------------------------------
// Trace mode
// ---------------------------------------------------------------------------

function RevealSignal({ id, onReveal }: { id: string; onReveal: (id: string) => void }) {
  useEffect(() => {
    onReveal(id);
  }, [id, onReveal]);
  return null;
}

// Lit objects and neutral glass for the HTML parts of the figure (DESIGN.md section 14).
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part sits higher: shadow offset 7 instead of 3. */
const focalRim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
/** A part with no role: neutral glass, no hue. */
const quiet = "border-fig-generic bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]";
const roseFull = "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
const emeraldFull = "bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))]";
const cyanFull = "bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))]";
const amberRest = "bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-amber-body)/calc(var(--fig-obj-bottom)*0.4)))]";

const toLines = (lines: { text: string; key?: string }[], owner: CodeTraceLine["owner"] = "testbench"): CodeTraceLine[] => lines.map((l) => ({ ...l, owner }));

function HeapTrace({ preset }: { preset: HeapPreset }) {
  const scenario = useMemo(() => preset.build(), [preset]);
  const run = useMemo(() => simulateHeap(scenario), [scenario]);
  const codeLines = useMemo(() => toLines(scenarioCodeLines(scenario)), [scenario]);
  const classLines = useMemo(() => toLines(scenario.classes.flatMap(classSourceLines)), [scenario]);
  const playback = usePlayback(run.trace.length, scenario.id);
  const step = run.trace[Math.min(playback.index, run.trace.length - 1)];
  const [revealed, setRevealed] = useState<string[]>([]);
  const onReveal = useCallback((id: string) => setRevealed((prev) => (prev.includes(id) ? prev : [...prev, id])), []);

  const gates = useMemo(
    () =>
      preset.gates
        .map((g) => ({ gate: g, stepIndex: run.trace.findIndex((s) => s.stmtId === g.stmtId) }))
        .filter((g) => g.stepIndex > 0)
        .sort((a, b) => a.stepIndex - b.stepIndex),
    [preset, run],
  );
  const blocking = gates.find((g) => g.stepIndex <= playback.index && !revealed.includes(g.gate.id));
  // Show the gate that is masking the result; otherwise the latest gate whose ask point has been reached.
  const promptGate = blocking ?? [...gates].reverse().find((g) => playback.index >= g.stepIndex - 1);
  const masked = Boolean(blocking);
  // The one focal part of this step: the prediction while the result is hidden, the step that stopped the run, else
  // what the step changed (in the heap, else the static counter), else the line it printed.
  const heapFocal = !masked && heapFocus(scenario, step.state, step.changed) !== null;
  const printed = step.changed.length === 0 && step.state.log.length > (run.trace[step.index - 1]?.state.log.length ?? 0);
  const focal = masked ? "prediction" : step.error ? "step" : heapFocal ? "heap" : step.changed.some((c) => c.startsWith("static:")) ? "static" : printed ? "log" : null;

  return (
    <div className="space-y-4">
      <div className="grid items-start gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]">
        <div className="min-w-0 space-y-3">
          <CodeTrace label="Test code (generated from the model)" lines={codeLines} activeKey={step.stmtId} />
          <details className="rounded-xl border border-border bg-card px-3 py-2 text-sm">
            <summary className="cursor-pointer font-medium text-foreground">Class declarations</summary>
            <CodeTrace label="Classes" lines={classLines} className="mt-2" />
          </details>
        </div>
        <div className="min-w-0 space-y-3">
          <div
            aria-live="polite"
            data-fig-focus={focal === "step" ? "run-error" : undefined}
            className={cn("rounded-xl border p-3 text-sm", step.error && !masked ? cn("border-fig-rose", roseFull, focalRim) : quiet)}
          >
            <p className="text-label text-muted-foreground">
              Step {step.index + 1} of {run.trace.length}
              {step.iteration ? ` · loop iteration ${step.iteration}` : ""}
            </p>
            {masked ? (
              <p className="mt-1 text-foreground">
                <strong>Predict first. </strong>The result of this step is hidden until you lock in a prediction (or choose to reveal it).
              </p>
            ) : (
              <>
                <p className={cn("mt-1 font-medium", step.error ? "text-fig-rose-text" : "text-foreground")}>
                  {step.error ? <span aria-hidden>✕ </span> : null}
                  <span className="sr-only">What: </span>
                  {step.what}
                </p>
                <p className="mt-1 text-muted-foreground">
                  <strong className="text-foreground">Why: </strong>
                  {step.why}
                </p>
              </>
            )}
          </div>
          {gates.map(({ gate }) => (
            <div key={gate.id} hidden={promptGate?.gate.id !== gate.id}>
              <PredictionPrompt question={gate.question} options={gate.options.map((o) => ({ ...o, label: <span className="[font-variant-ligatures:none]">{o.label}</span> }))}>
                {() => <RevealSignal id={gate.id} onReveal={onReveal} />}
              </PredictionPrompt>
            </div>
          ))}
          <div
            data-fig-focus={focal === "log" ? "printed-line" : undefined}
            className={cn(
              "rounded-lg border bg-code-surface p-3 font-mono text-xs text-code-foreground [font-variant-ligatures:none]",
              focal === "log" ? "border-fig-cyan" : "border-border/70",
            )}
            aria-label="Simulation log"
          >
            {masked ? (
              <span className="text-code-muted">(hidden until you predict)</span>
            ) : step.state.log.length === 0 ? (
              <span className="text-code-muted">(no output yet)</span>
            ) : (
              step.state.log.map((l, i) => <div key={i}>{l}</div>)
            )}
          </div>
        </div>
      </div>

      <PlaybackControls playback={playback} stepCount={run.trace.length} stepNoun="Statement" describeStep={(i) => run.trace[i]?.source ?? "initial state"} />

      {masked ? (
        <div
          data-fig-focus="prediction"
          className={cn("flex min-h-[160px] items-center justify-center rounded-xl border border-dashed border-fig-amber p-4 text-center text-sm text-muted-foreground", amberRest)}
        >
          <p>
            The heap after <code className="mx-1 font-mono text-foreground [font-variant-ligatures:none]">{step.source}</code> is hidden until you answer the prediction.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {Object.keys(step.state.statics).length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-label text-muted-foreground">Static (one per class)</span>
              {Object.entries(step.state.statics).map(([key, value]) => {
                const changed = step.changed.includes(`static:${key}`);
                return (
                  <span
                    key={key}
                    data-fig-focus={changed && focal === "static" ? "changed-static" : undefined}
                    className={cn("rounded-sm border px-2 py-0.5 font-mono text-foreground [font-variant-ligatures:none]", changed ? cn("border-fig-cyan", cyanFull, rim) : quiet)}
                  >
                    {changed ? "▲ " : ""}
                    {key} = {value}
                  </span>
                );
              })}
            </div>
          ) : null}
          <HeapView scenario={scenario} state={step.state} changed={step.changed} />
        </div>
      )}
    </div>
  );
}

function TraceMode({ scenario: initial, scenarios }: { scenario?: HeapScenarioId; scenarios?: HeapScenarioId[] }) {
  const presets = scenarios ? heapPresets.filter((p) => scenarios.includes(p.id)) : heapPresets;
  const [presetId, setPresetId] = useState<HeapScenarioId>(initial ?? presets[0]?.id ?? "aliasing");
  const preset = getHeapPreset(presetId);
  const scenario = useMemo(() => preset.build(), [preset]);

  return (
    <VisualFrame
      className="fig-panel"
      label="Object handle visualizer"
      eyebrow="A handle is an arrow, not the box"
      title={scenario.title}
      summary={<>{preset.summary} Step through the code and predict before each key statement.</>}
      fidelity="model"
      assumptions={OBJECT_MODEL_ASSUMPTIONS}
    >
      {presets.length > 1 ? (
        <SegmentedControl
          label="Scenario"
          mono
          options={presets.map((p) => ({ value: p.id, label: p.label }))}
          value={presetId}
          onChange={(v) => setPresetId(v)}
        />
      ) : null}
      <HeapTrace key={presetId} preset={preset} />
    </VisualFrame>
  );
}

// ---------------------------------------------------------------------------
// Spot-the-bug mode: the scoreboard stores a handle the monitor reuses
// ---------------------------------------------------------------------------

const suspects: Record<string, { verdict: "culprit" | "close" | "innocent"; feedback: string }> = {
  m1: {
    verdict: "culprit",
    feedback:
      "new runs once, before the loop, so exactly one txn object exists. Every push_back stores another handle to that same object, and each bus_sample() overwrites the data all the stored handles point to.",
  },
  m2: { verdict: "innocent", feedback: "Writing the sample is right. The question is which object it writes into." },
  m3: {
    verdict: "close",
    feedback: "This line stores a handle, not a snapshot, so it is where the alias appears. It would be correct if t referred to a fresh object each time. How many txn objects does this code create?",
  },
};

const fixes: { id: MonitorVariant; label: string; review: string }[] = [
  {
    id: "new-in-loop",
    label: "Move t = new; inside the loop",
    review: "Accepted. Each iteration creates its own txn, so each stored handle refers to a different object. In a UVM monitor this is the usual pattern: create a new item for every observed transaction.",
  },
  {
    id: "copy-before-store",
    label: "Store a copy: c = new t; exp_q.push_back(c);",
    review: "Accepted. A shallow copy is enough here because txn holds only values. With nested objects you would need a deep copy (in UVM, clone()).",
  },
  {
    id: "alias-before-store",
    label: "Copy the handle first: c = t; exp_q.push_back(c);",
    review: "Rejected. c = t copies the arrow, not the box. Every entry still refers to txn@1.",
  },
  {
    id: "null-after-store",
    label: "Clear it after storing: t = null;",
    review: "Rejected. On the next iteration, t.data = … writes through a null handle: a run-time error (§8.4).",
  },
];

/** Tells its host while it is on the page (the heap behind the last hint). */
function MountSignal({ onChange }: { onChange: (mounted: boolean) => void }) {
  useEffect(() => {
    onChange(true);
    return () => onChange(false);
  }, [onChange]);
  return null;
}

function StoredHandleBug() {
  const buggy = useMemo(() => monitorScenario("buggy"), []);
  const buggyGrade = useMemo(() => gradeMonitor("buggy"), []);
  const lines = useMemo(() => toLines(scenarioCodeLines(buggy)), [buggy]);
  const [suspect, setSuspect] = useState<string | null>(null);
  const [fixId, setFixId] = useState<MonitorVariant | null>(null);
  const found = suspect !== null && suspects[suspect]?.verdict === "culprit";
  const fix = fixes.find((f) => f.id === fixId);
  const result = useMemo(() => (fixId ? gradeMonitor(fixId) : null), [fixId]);
  const fixScenario = useMemo(() => (fixId ? monitorScenario(fixId) : null), [fixId]);
  const [hintHeap, setHintHeap] = useState(false);
  // The one focal part: the symptom (the scoreboard log) until a picture explains it. The heap behind the last hint
  // draws the one shared object as its focal part; after a fix, the verdict on it, unless the rerun heap still shows
  // one shared object, which is then the focal part.
  const fixAliased = Boolean(fixScenario && result && aliasedTarget(fixScenario, result.run.final));
  const focal = result ? (fixAliased ? "fix-heap" : "verdict") : hintHeap && !found ? "hint-heap" : "symptom";

  return (
    <VisualFrame
      className="fig-panel"
      label="Stored handle debugging challenge"
      eyebrow="Spot the bug"
      title="The scoreboard's expected items changed after it stored them"
      summary={
        <>
          The monitor samples {MONITOR_SAMPLES.join(", ")} and stores each as an expected item. When the DUT's outputs arrive, the scoreboard reports two mismatches.
        </>
      }
      fidelity="model"
      assumptions={OBJECT_MODEL_ASSUMPTIONS}
    >
      <div
        data-fig-focus={focal === "symptom" ? "scoreboard-errors" : undefined}
        className="rounded-xl border border-fig-rose bg-code-surface p-3 font-mono text-xs text-code-foreground [font-variant-ligatures:none]"
        aria-label="Scoreboard log"
      >
        {MONITOR_SAMPLES.map((expected, i) => {
          const stored = buggyGrade.stored?.[i];
          const ok = stored === expected;
          return (
            <div key={i} className={ok ? "text-emerald-300" : "text-rose-300"}>
              {ok
                ? `UVM_INFO [SCB] item ${i}: DUT data=${expected} matches stored data=${stored}`
                : `UVM_ERROR [SCB] item ${i}: DUT data=${expected}, stored expected data=${stored}`}
            </div>
          );
        })}
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-foreground">Step 1: select the line that causes the mismatch</p>
        <CodeTrace
          label="Monitor and scoreboard code"
          lines={lines}
          activeKey={suspect ?? undefined}
          renderLineControl={(line) =>
            line.key && suspects[line.key] ? (
              <button
                type="button"
                aria-pressed={suspect === line.key}
                aria-label={`Suspect line: ${line.text.trim()}`}
                onClick={() => setSuspect(line.key as string)}
                className={cn(
                  "min-h-7 rounded-md border px-2 py-0.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300",
                  suspect === line.key ? "border-amber-400 bg-amber-400/20 text-amber-100" : "border-slate-500 text-slate-300 hover:bg-white/10",
                )}
              >
                {suspect === line.key ? "suspected" : "suspect"}
              </button>
            ) : null
          }
        />
        {suspect ? (
          <p
            aria-live="polite"
            className={cn(
              "mt-2 text-sm",
              found ? "text-fig-emerald-text" : suspects[suspect]?.verdict === "close" ? "text-fig-amber-text" : "text-fig-rose-text",
            )}
          >
            <strong>{found ? "Found it. " : suspects[suspect]?.verdict === "close" ? "Close. " : "Not this one. "}</strong>
            {suspects[suspect]?.feedback}
          </p>
        ) : null}
        {!found ? (
          <HintLadder
            className="mt-2"
            hints={[
              "Count the objects: how many times does new run?",
              "exp_q holds three handles. Picture where each one points.",
              <div key="heap" className="mt-1">
                <p className="mb-1">The heap at the end of the run:</p>
                <MountSignal onChange={setHintHeap} />
                <HeapView scenario={buggy} state={buggyGrade.run.final} caption="Three stored handles, one object." />
              </div>,
            ]}
          />
        ) : null}
      </div>

      {found ? (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-foreground">Step 2: choose a fix. The model reruns the monitor and the scoreboard reads the items back.</legend>
          <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            {fixes.map((f) => (
              <label
                key={f.id}
                className={cn("flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm", fixId === f.id ? cn("border-fig-cyan text-foreground", cyanFull, rim) : quiet)}
              >
                <input type="radio" name="stored-handle-fix" checked={fixId === f.id} onChange={() => setFixId(f.id)} className="mt-px size-5 shrink-0 accent-[hsl(var(--fig-cyan))]" />
                <span className="font-mono text-[13px] [font-variant-ligatures:none]">{f.label}</span>
              </label>
            ))}
          </div>
          {result && fix && fixScenario ? (
            <div className="mt-3 space-y-3">
              <div
                aria-live="polite"
                data-fig-focus={focal === "verdict" ? "fix-verdict" : undefined}
                className={cn(
                  "space-y-1 rounded-xl border p-3 text-sm",
                  result.pass ? cn("border-fig-emerald", emeraldFull) : cn("border-fig-rose", roseFull),
                  focal === "verdict" ? focalRim : rim,
                )}
              >
                <p className="font-medium text-foreground">
                  {result.stored
                    ? `Scoreboard reads back ${result.stored.join(", ")} from ${result.distinctObjects} distinct object${result.distinctObjects === 1 ? "" : "s"} `
                    : "Run-time error before the scoreboard runs "}
                  {result.pass ? "✓ matches the samples" : "✕ still wrong"}
                </p>
                {result.run.error ? <p className="text-fig-rose-text">{result.run.error}</p> : null}
                <p className="text-foreground/90">
                  <strong>Review: </strong>
                  {fix.review}
                </p>
              </div>
              <div className="grid items-start gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
                <CodeTrace label="Your fixed code" lines={toLines(scenarioCodeLines(fixScenario))} activeKey={result.run.error ? result.run.trace.at(-1)?.stmtId : undefined} />
                <HeapView scenario={fixScenario} state={result.run.final} caption="Heap when the run ends." />
              </div>
            </div>
          ) : null}
        </fieldset>
      ) : null}
    </VisualFrame>
  );
}

// ---------------------------------------------------------------------------

interface ObjectHandleVisualizerProps {
  /** Initial scenario in trace mode. */
  scenario?: HeapScenarioId;
  /** Restrict the scenario picker; defaults to every preset. */
  scenarios?: HeapScenarioId[];
  /** "trace" steps through a script with predictions; "bug" is the stored-handle debugging challenge. */
  mode?: "trace" | "bug";
}

/**
 * Heap view of SystemVerilog class handles and objects, driven by
 * `sv-object-model`: handle chips with arrows to objects, nested references,
 * unreachable objects greyed, predictions before each key statement.
 */
export default function ObjectHandleVisualizer({ scenario, scenarios, mode = "trace" }: ObjectHandleVisualizerProps) {
  if (mode === "bug") return <StoredHandleBug />;
  return <TraceMode scenario={scenario} scenarios={scenarios} />;
}

