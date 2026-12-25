"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  UVM_DEFAULT_TIMEOUT_NS,
  eventLogLine,
  formatTime,
  simulateRun,
  timeTicks,
  type RunResult,
  type RunScenario,
} from "@/lib/uvm-phase-model";
import { cn } from "@/lib/utils";

/** Objection / end-of-test explorer for run_phase: raise, drop, drain, phase_ready_to_end, timeout. */

type RaiseMode = "start" | "late" | "missing";
type DrainNs = 0 | 50 | 200;
type TimeoutMode = "default" | "explicit";

export interface EndOfTestConfig {
  raise: RaiseMode;
  drop: boolean;
  drain: DrainNs;
  timeout: TimeoutMode;
  /** Scoreboard re-raises in phase_ready_to_end while a response is pending. */
  hook: boolean;
}

const SEQ_NS = 400;
const RESPONSE_AT = 430;
const EXPLICIT_TIMEOUT_NS = 2000;

export const END_OF_TEST_ASSUMPTIONS = [
  "Model of uvm-core 2020.3.1 (IEEE 1800.2-2020): uvm_phase_hopper::execute_phase, uvm_objection drain, uvm_root timeout.",
  "seq.start returns 400 ns after it is called; the DUT's last response reaches the scoreboard 30 ns later.",
  "Drain time is set on uvm_test_top; the scoreboard (env.scb) is its descendant, so one count covers both.",
  "Only run_phase is shown. The 12 runtime phases have no objections here, so each ends at 0 ns.",
  "The log is simplified; real +UVM_OBJECTION_TRACE lines carry more fields.",
];

export const END_OF_TEST_PRESETS: { id: string; label: string; summary: string; config: EndOfTestConfig }[] = [
  {
    id: "healthy",
    label: "Healthy test",
    summary: "The test owns the objection around seq.start and sets a drain time.",
    config: { raise: "start", drop: true, drain: 50, timeout: "explicit", hook: false },
  },
  {
    id: "zero",
    label: "Ends at 0 ns",
    summary: "Bug: nobody raises an objection in run_phase.",
    config: { raise: "missing", drop: true, drain: 0, timeout: "explicit", hook: false },
  },
  {
    id: "late",
    label: "Raise too late",
    summary: "Bug: the test waits #10ns before raising.",
    config: { raise: "late", drop: true, drain: 0, timeout: "explicit", hook: false },
  },
  {
    id: "lost",
    label: "Lost response",
    summary: "Bug: no drain time, and the last response is still in flight when the objection drops.",
    config: { raise: "start", drop: true, drain: 0, timeout: "explicit", hook: false },
  },
  {
    id: "ready",
    label: "phase_ready_to_end",
    summary: "The scoreboard holds the phase open until its last response arrives.",
    config: { raise: "start", drop: true, drain: 0, timeout: "explicit", hook: true },
  },
  {
    id: "hang",
    label: "Never dropped",
    summary: "Bug: the drop is missing. Does the drain time save you?",
    config: { raise: "start", drop: false, drain: 50, timeout: "explicit", hook: false },
  },
];

export function configToScenario(config: EndOfTestConfig): RunScenario {
  const raiseAt = config.raise === "late" ? 10 : 0;
  return {
    timeout: config.timeout === "explicit" ? EXPLICIT_TIMEOUT_NS : UVM_DEFAULT_TIMEOUT_NS,
    run: {
      drainTime: config.drain,
      objections:
        config.raise === "missing"
          ? []
          : [{ who: "uvm_test_top", raiseAt, dropAt: config.drop ? raiseAt + SEQ_NS : null, label: "test objection" }],
      arrivals: config.raise === "start" ? [{ at: RESPONSE_AT, label: "last response" }] : [],
      readyToEnd: config.hook ? { who: "uvm_test_top.env.scb", kind: "until-arrivals" } : undefined,
    },
  };
}

type OutcomeId = "zero" | "atDrop" | "later" | "timeout";

export function classifyOutcome(result: RunResult): OutcomeId {
  if (result.fatal) return "timeout";
  if (result.runEnd === 0) return "zero";
  if (result.runEnd === SEQ_NS) return "atDrop";
  return "later";
}

const OUTCOME_OPTIONS: { id: OutcomeId; label: string; feedback: string }[] = [
  {
    id: "zero",
    label: "run_phase ends at 0 ns.",
    feedback:
      "This happens when nothing has raised an objection by the end of run_phase's first time step: UVM skips the phase and kills its threads at once.",
  },
  {
    id: "atDrop",
    label: "It ends at 400 ns, when the objection drops. The 430 ns response is lost.",
    feedback:
      "This happens when the count reaches 0 with no drain time and no phase_ready_to_end re-raise: the phase ends in that time step and kills the monitor thread.",
  },
  {
    id: "later",
    label: "It ends after 400 ns (drain or phase_ready_to_end). The 430 ns response is checked.",
    feedback:
      "A drain time, counted from the moment the count reaches 0, or a re-raise in phase_ready_to_end keeps run_phase alive until the response arrives.",
  },
  {
    id: "timeout",
    label: "It never ends by itself: the timeout watchdog issues UVM_FATAL.",
    feedback:
      "Only an objection that is never dropped does this. A drain time cannot help, because it starts only when the count reaches 0.",
  },
];

const configKey = (c: EndOfTestConfig) => `${c.raise}|${c.drop}|${c.drain}|${c.timeout}|${c.hook}`;

const RAISE_NEXT: Record<RaiseMode, RaiseMode> = { start: "late", late: "missing", missing: "start" };
const RAISE_LABEL: Record<RaiseMode, string> = { start: "at start", late: "after #10ns", missing: "removed" };
const DRAIN_NEXT: Record<DrainNs, DrainNs> = { 0: 50, 50: 200, 200: 0 };

function codeLines(c: EndOfTestConfig): CodeTraceLine[] {
  const raiseText =
    c.raise === "start"
      ? "    phase.raise_objection(this);"
      : c.raise === "late"
        ? "    #10ns; phase.raise_objection(this);"
        : "    // phase.raise_objection(this);  <- missing";
  return [
    { text: "class my_test extends uvm_test;", owner: "testbench" },
    { text: "  function void build_phase(uvm_phase phase);", owner: "testbench" },
    { text: "    super.build_phase(phase);", owner: "testbench" },
    { text: '    env = my_env::type_id::create("env", this);', owner: "testbench" },
    {
      key: "timeout",
      owner: "testbench",
      text: c.timeout === "explicit" ? "    uvm_root::get().set_timeout(2us);" : "    // no set_timeout: default 9200 s",
    },
    { text: "  endfunction", owner: "testbench" },
    { text: "  task run_phase(uvm_phase phase);", owner: "testbench" },
    { text: '    my_seq seq = my_seq::type_id::create("seq");', owner: "testbench" },
    {
      key: "drain",
      owner: "testbench",
      text: c.drain > 0 ? `    phase.get_objection().set_drain_time(this, ${c.drain}ns);` : "    // no drain time",
    },
    { key: "raise", owner: "testbench", text: raiseText },
    { text: "    seq.start(env.agt.sqr);   // returns 400 ns later", owner: "testbench" },
    {
      key: "drop",
      owner: "testbench",
      text: c.drop ? "    phase.drop_objection(this);" : "    // phase.drop_objection(this);  <- missing",
    },
    { text: "  endtask", owner: "testbench" },
    { text: "endclass", owner: "testbench" },
    { text: "" },
    { text: "class my_scoreboard extends uvm_scoreboard;   // env.scb", owner: "testbench" },
    { text: "  int pending;   // responses expected but not yet seen", owner: "testbench" },
    ...(c.hook
      ? [
          { key: "hook", owner: "testbench" as const, text: "  function void phase_ready_to_end(uvm_phase phase);" },
          { text: '    if (phase.get_name() != "run" || pending == 0) return;', owner: "testbench" as const },
          { text: "    phase.raise_objection(this);", owner: "testbench" as const },
          { text: "    fork begin", owner: "testbench" as const },
          { text: "      wait (pending == 0);", owner: "testbench" as const },
          { text: "      phase.drop_objection(this);", owner: "testbench" as const },
          { text: "    end join_none", owner: "testbench" as const },
          { text: "  endfunction", owner: "testbench" as const },
        ]
      : [{ key: "hook", owner: "testbench" as const, text: "  // no phase_ready_to_end override" }]),
    { text: "endclass", owner: "testbench" },
  ];
}

function whySentence(c: EndOfTestConfig, r: RunResult): string {
  const lane = r.lanes.run;
  if (r.fatal) {
    return `The objection is never dropped, so the count never reaches 0 and ${c.drain > 0 ? `the ${c.drain} ns drain never starts` : "no drain could start"}. run_phase's watchdog fires at ${formatTime(r.fatal.at)}: UVM_FATAL [PH_TIMEOUT]. extract, check and report never run.`;
  }
  if (r.runEnd === 0 && c.raise === "missing") {
    return "Nothing raised an objection in run_phase's first time step, so UVM ended run_phase at 0 ns and killed its threads, including the one about to call seq.start. No traffic and no errors: a false pass.";
  }
  if (r.runEnd === 0) {
    return "The raise waits for #10ns, but UVM looks for objections at the end of the first time step. Finding none, it ended run_phase at 0 ns and killed the thread before the delay elapsed.";
  }
  const seen = lane.arrivals[0]?.seen ?? false;
  const parts = [`The count reached 0 at ${formatTime(SEQ_NS)}.`];
  if (c.drain > 0) parts.push(`The ${c.drain} ns drain held the phase open until ${formatTime(lane.allDroppedAt)}.`);
  if (lane.readyToEndRounds > 1) {
    parts.push(`phase_ready_to_end was called ${lane.readyToEndRounds} times: the scoreboard re-raised until its last response arrived, then let the phase end.`);
  } else if (c.drain === 0) {
    parts.push("No drain time and nobody re-raised in phase_ready_to_end, so the phase ended in that time step.");
  }
  parts.push(
    `run_phase ended at ${formatTime(r.runEnd)}; the response due at ${formatTime(RESPONSE_AT)} was ${seen ? "checked ✓." : "lost ✕: the monitor thread had been killed."}`,
  );
  return parts.join(" ");
}

function scoreboardLine(c: EndOfTestConfig, r: RunResult): { tone: "ok" | "warn" | "error"; text: string } {
  if (r.fatal) return { tone: "error", text: `UVM_FATAL @ ${formatTime(r.fatal.at)} [PH_TIMEOUT] ${r.fatal.message}` };
  if (c.raise !== "start") return { tone: "warn", text: "UVM_INFO [SCB] check_phase: 0 responses expected, 0 matched. The test passes without sending any traffic." };
  const seen = r.lanes.run.arrivals[0]?.seen ?? false;
  return seen
    ? { tone: "ok", text: "UVM_INFO [SCB] check_phase: every expected response matched." }
    : { tone: "error", text: "UVM_ERROR [SCB] check_phase: 1 expected response never arrived." };
}

const W_WIDE = 560;
/** As tall as the wide drawing's rows: the ◆ row (y 135) is the lowest, so no empty band sits under it. */
const H_WIDE = 144;
const R = 20;
const BASE_Y = 104;
const STEP_Y = 30;
/** Below this drawing width the 9-unit labels of the wide drawing would fall under 11 px: draw at 1 unit = 1 px instead. */
const NARROW_BELOW = Math.ceil((W_WIDE * 11) / 9);

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** The width of the scroll box the drawing sits in (null until measured, and where ResizeObserver is missing). */
function useBoxWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  useIsomorphicLayoutEffect(() => {
    const box = ref.current;
    if (!box || typeof ResizeObserver === "undefined") return;
    setWidth(Math.round(box.clientWidth));
    const observer = new ResizeObserver(() => setWidth(Math.round(box.clientWidth)));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

/** A recessed, opaque well (it sits on the amber prediction card, so that hue never shows through it). */
const WELL =
  "rounded-xl border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] p-2 shadow-[inset_0_2px_5px_-3px_hsl(var(--fig-obj-shadow))]";

/**
 * A code-line toggle changes one line on the code screen, so it is an outline chip in the code screen's own inks (not a
 * primary action). An edited line takes the primary border as well as the brighter ink.
 */
const CODE_LINE_CHIP =
  "min-h-7 rounded-md border px-2 py-0.5 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-code-foreground [font-variant-ligatures:none]";
const CODE_LINE_CHIP_REST = "border-code-muted text-code-muted hover:bg-code-foreground/10";
const CODE_LINE_CHIP_EDITED = "border-primary bg-code-foreground/20 text-code-foreground";

/** The false-pass verdict: an escape, so rose, but at rest strength with foreground words, unlike a simulator error line. */
const VERDICT_ESCAPE =
  "border-fig-rose bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] text-foreground";
/** UVM_ERROR and UVM_FATAL lines keep the flat rose fill and rose text. */
const VERDICT_ERROR = "border-fig-rose bg-[linear-gradient(hsl(var(--fig-rose-fill)),hsl(var(--fig-rose-fill)))] text-fig-rose-text";
const VERDICT_OK = "border-fig-emerald bg-[linear-gradient(hsl(var(--fig-emerald-fill)),hsl(var(--fig-emerald-fill)))] text-fig-emerald-text";

/** The focal line's halo (an effect, not a mark): the card, then the well's tint over it, so it is the well's own colour. */
const HALO_W = 5;
const HALO_CARD = "fig-fx stroke-card";
const HALO_WELL = "fig-fx [stroke:hsl(var(--fig-well))]";

/** Rough advance of a label, for keeping it clear of the end line (sans text, about 0.6 em a character). */
const textWidth = (text: string, size: number) => text.length * size * 0.6;
/** The response label's advance, measured in Chromium at about 0.48 em a character; 0.5 keeps a margin. */
const responseWidth = (text: string, size: number) => text.length * size * 0.5;
/** The end label's advance (semibold, measured in Chromium at about 0.51 em a character); 0.53 keeps a margin. */
const endWidth = (text: string, size: number) => text.length * size * 0.53;
/** The response ring's outer radius is 6 (r 5, stroke 2); its label starts 4 units past that. */
const RING_LABEL = 6 + 4;
/** A tick label's advance (digits and "ns", measured in Chromium at about 0.51 em a character). */
const tickWidth = (text: string, size: number) => text.length * size * 0.53;
/** The focal line's glow is 8 wide; a label or mark keeps 4 px clear of it, so it stays this far from the line's centre. */
const GLOW_CLEAR = 4 + 4;
/** Ticks for the axis: the step of timeTicks, made coarser while two neighbouring labels would sit closer than 6 px. */
function axisTicks(windowMax: number, x: (t: number) => number, size: number, coarsen: boolean) {
  let ticks = timeTicks(windowMax);
  const tooClose = (ts: number[]) =>
    ts.some((t, i) => i > 0 && x(t) - x(ts[i - 1]) - (tickWidth(formatTime(t), size) + tickWidth(formatTime(ts[i - 1]), size)) / 2 < 6);
  for (let target = 4; coarsen && target >= 2 && tooClose(ticks); target--) ticks = timeTicks(windowMax, target);
  return ticks;
}
/**
 * Places a row of glyph marks (▼ or ◆) at their wanted x, latest first, so that no mark comes within `gap` of the one
 * after it (an earlier mark gives way to the left), and none comes within GLOW_CLEAR of the focal line.
 */
function spreadMarks(wanted: number[], half: number, gap: number, lineX: number) {
  const out = new Array<number>(wanted.length);
  const order = wanted.map((w, i) => [w, i] as const).sort((a, b) => b[0] - a[0]);
  let next = Infinity;
  for (const [w, i] of order) {
    let at = Math.min(w, next - 2 * half - gap);
    if (Math.abs(at - lineX) < GLOW_CLEAR + half) at = at <= lineX ? lineX - GLOW_CLEAR - half : Math.max(at, lineX + GLOW_CLEAR + half);
    out[i] = at;
    next = at;
  }
  return out;
}

/** A stretch of the focal line where its glow gives way on one side, because a mark stands closer than 4 px to it there. */
interface GlowNotch {
  from: number;
  to: number;
  side: "left" | "right";
}
/** The glow of one stretch of the focal line, as strokes `width` wide centred `dx` from the line: 8 wide, 4 beside a notch. */
function glowStrokes([top, bottom]: [number, number], notches: GlowNotch[]) {
  const cuts = [top, bottom, ...notches.flatMap((n) => [n.from, n.to])].filter((v) => v >= top && v <= bottom);
  const ys = [...new Set(cuts)].sort((a, b) => a - b);
  return ys.slice(1).flatMap((to, i) => {
    const from = ys[i];
    const cut = (side: GlowNotch["side"]) => notches.some((n) => n.side === side && n.from < to && n.to > from);
    const left = cut("left") ? 0 : -4;
    const right = cut("right") ? 0 : 4;
    return right > left ? [{ from, to, dx: (left + right) / 2, width: right - left }] : [];
  });
}

function ObjectionTimeline({ result }: { result: RunResult }) {
  const [boxRef, boxWidth] = useBoxWidth();
  const narrow = boxWidth !== null && boxWidth < NARROW_BELOW;
  // At 1 unit = 1 px down to a 240 px box (a 360 px phone), so its labels stay 11 px there.
  const W = narrow ? Math.max(240, boxWidth) : W_WIDE;
  // At 1 unit = 1 px the drawing is as tall as its rows (150 holds every row), at every narrow width.
  const H = narrow ? 150 : H_WIDE;
  // The wide axis starts at 46, so "count 1" keeps 4 px clear of the end line's glow when run_phase ends at 0 ns.
  const L = narrow ? 54 : 46;
  const small = narrow ? 11 : 9;
  const label = narrow ? 11 : 10;
  const glyph = narrow ? 13 : 12;

  const lane = result.lanes.run;
  const farFatal = result.fatal && result.fatal.at > 5000;
  const end = lane.end ?? 0;
  const windowMax = result.fatal ? (farFatal ? 600 : result.fatal.at) : Math.max(500, Math.ceil((end + 100) / 100) * 100);
  const x = (t: number) => L + (Math.min(t, windowMax) / windowMax) * (W - L - R);
  const y = (count: number) => BASE_Y - count * STEP_Y;
  const shownEnd = farFatal ? windowMax : end;

  let d = "";
  lane.countSteps.forEach(([t, count], i) => {
    if (t > windowMax) return;
    d += i === 0 ? `M ${x(t)} ${y(count)}` : ` H ${x(t)} V ${y(count)}`;
  });
  d += ` H ${x(shownEnd)}`;

  const raises = lane.events.filter((e) => e.kind === "raise" && e.t <= windowMax);
  const drops = lane.events.filter((e) => e.kind === "drop" && e.t <= windowMax);
  const ready = lane.events.filter((e) => e.kind === "ready-to-end");
  const arrival = lane.arrivals[0];

  const summary = [
    raises.length === 0 ? "No objection raised." : `Objections raised at ${raises.map((e) => formatTime(e.t)).join(", ")}.`,
    drops.length ? `Dropped at ${drops.map((e) => formatTime(e.t)).join(", ")}.` : raises.length ? "Never dropped." : "",
    lane.drains.filter((dr) => !dr.cancelled).map((dr) => `Drain from ${formatTime(dr.from)} to ${formatTime(dr.to)}.`).join(" "),
    result.fatal ? `UVM_FATAL PH_TIMEOUT at ${formatTime(result.fatal.at)}.` : `run_phase ends at ${formatTime(lane.end)}.`,
    arrival ? `Last response at ${formatTime(arrival.at)} ${arrival.seen ? "checked" : "lost"}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  // The end (or timeout) line is the focal part. Labels keep clear of it: each takes the side the line is not on.
  const markerX = result.fatal ? x(windowMax) : x(end);
  // The end line is drawn over the other marks on a halo in the well's colour; where the response dot sits on it, the
  // line stops either side of the dot, so the dot is never cut.
  const dotY = y(2) - 6;
  const dotOnLine = arrival !== undefined && Math.abs(x(arrival.at) - markerX) < 8;
  const endText = `■ run_phase ends ${formatTime(end)}`;
  const endLeft = x(end) + GLOW_CLEAR + 1 + endWidth(endText, label) > W - 2;
  const drainLeft = (dr: { from: number; cancelled: boolean }) =>
    markerX > x(dr.from) && markerX < x(dr.from) + 2 + textWidth(dr.cancelled ? "drain cancelled" : "drain", small) + 2;
  const arrivalText = arrival ? (arrival.seen ? "✓ response" : "✕ response lost") : "";
  // Right of its dot where it fits and the end line does not cross it; else left of its dot; else left of the end line.
  const arrivalWidth = responseWidth(arrivalText, label);
  const crosses = (from: number, to: number) => markerX > from - GLOW_CLEAR && markerX < to + GLOW_CLEAR;
  let arrivalX = 0;
  let arrivalY = y(2) - 2;
  let arrivalAnchor: "start" | "end" = "start";
  let arrivalAbove = false;
  if (arrival) {
    const dot = x(arrival.at);
    const right = dot + RING_LABEL;
    const left = dot - RING_LABEL;
    if (right + arrivalWidth <= W - 2 && !crosses(right, right + arrivalWidth)) arrivalX = right;
    else if (!crosses(left - arrivalWidth, left)) [arrivalX, arrivalAnchor] = [left, "end"];
    else {
      // No room on the ring's side of the end line: the label stands above the ring, in a band over the line's top.
      [arrivalX, arrivalAnchor, arrivalY] = [W - 2, "end", 12];
      arrivalAbove = true;
    }
  }
  // Label rows: the end (or timeout) label sits above the response row with a clear band between them. When the
  // response label stands above the ring, the end line starts below it and the end label moves down to the ring's
  // row. When both labels would stand left of the end line, the end label caps the line instead (over its top, as far
  // right as the drawing allows). So the two labels never share an edge or read as one block.
  const endAbove = !result.fatal && endLeft && arrivalAnchor === "end" && !arrivalAbove;
  const endY = arrivalAbove ? y(2) + 4 : endAbove ? 12 : 16;
  const lineTop = arrivalAbove ? 24 : endAbove ? 19 : 12;
  const endX = endAbove
    ? Math.min(W - 2, markerX + endWidth(endText, label) / 2)
    : endLeft
      ? markerX - GLOW_CLEAR - 1
      : markerX + GLOW_CLEAR + 1;
  const endSegments: [number, number][] = dotOnLine
    ? [
        [lineTop, dotY - 9],
        [dotY + 9, BASE_Y],
      ]
    : [[lineTop, BASE_Y]];
  const ticks = axisTicks(windowMax, x, small, narrow);
  // Glyph marks keep clear of each other and of the focal line's glow.
  const glyphHalf = glyph * 0.4;
  const dropX = spreadMarks(drops.map((e) => x(e.t) - (narrow ? 9 : 8)), glyphHalf, 3, markerX);
  // The ◆ row is under the axis, below the end line's foot, so only its neighbours move it.
  const readyX = spreadMarks(ready.map((e) => x(e.t)), label * 0.4, 3, -Infinity);
  // A ▲ sits on its step. Where the end line's glow would come within 4 px of it, the glow gives way on that side; only
  // a ▲ that would meet the line's halo moves off its step.
  const raiseX = raises.map((e) => {
    const at = x(e.t);
    return Math.abs(at - markerX) < HALO_W / 2 + glyphHalf ? markerX - GLOW_CLEAR - glyphHalf : at;
  });
  const notches: GlowNotch[] = raises.flatMap((e, i) => {
    const tip = y(e.count ?? 1) - 6;
    const near = raiseX[i] < markerX && markerX - raiseX[i] < GLOW_CLEAR + glyphHalf;
    return near ? [{ from: tip - glyph * 0.7 - 4, to: tip + 4, side: "left" as const }] : [];
  });
  // The same for a ring beside the line (Lost response on a phone), from the line's top: only a sliver would be left there.
  if (arrival && !dotOnLine && Math.abs(x(arrival.at) - markerX) < GLOW_CLEAR + 6) {
    notches.push({ from: 0, to: dotY + 10, side: x(arrival.at) < markerX ? "left" : "right" });
  }

  return (
    <figure className={WELL}>
      <div ref={boxRef} className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`run_phase objection count over simulation time. ${summary}`} className={cn("block h-auto w-full", !narrow && "min-w-[300px]")}>
          <defs>
            <pattern id="uvm-drain-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" className="stroke-fig-generic" strokeOpacity="0.8" strokeWidth="1.5" />
            </pattern>
          </defs>
          <text x={narrow ? 4 : 2} y={y(1) + 4} fontSize={label} className="fill-muted-foreground">
            count 1
          </text>
          <text x={narrow ? 4 : 2} y={y(0) + 4} fontSize={label} className="fill-muted-foreground">
            0
          </text>
          <line x1={L} x2={W - R} y1={BASE_Y} y2={BASE_Y} strokeWidth="1.5" className="stroke-fig-generic" />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={BASE_Y} y2={BASE_Y + 5} strokeWidth="1.5" className="stroke-fig-generic" />
              <text x={x(t)} y={BASE_Y + (narrow ? 17 : 15)} fontSize={small} textAnchor="middle" className="fill-muted-foreground">
                {formatTime(t)}
              </text>
            </g>
          ))}
          {lane.drains.map((dr) => (
            <g key={`${dr.from}-${dr.cancelled}`}>
              {/* The hatch fills the span; its dashed top edge is the one outline, since the trace, the axis and the end line draw its other three sides. */}
              <rect x={x(dr.from)} y={y(1)} width={Math.max(2, x(dr.to) - x(dr.from))} height={STEP_Y} fill="url(#uvm-drain-hatch)" />
              <line x1={x(dr.from)} x2={x(dr.from) + Math.max(2, x(dr.to) - x(dr.from))} y1={y(1)} y2={y(1)} strokeWidth="1.5" className="stroke-fig-generic" strokeDasharray="3 2" />
              <text
                x={drainLeft(dr) ? x(dr.from) - 6 : x(dr.from) + 2}
                y={drainLeft(dr) ? y(1) - 8 : y(1) - 4}
                fontSize={small}
                textAnchor={drainLeft(dr) ? "end" : undefined}
                className="fill-muted-foreground"
              >
                {dr.cancelled ? "drain cancelled" : "drain"}
              </text>
            </g>
          ))}
          <path d={d} fill="none" strokeWidth="6" className="fig-fx fig-trace stroke-fig-cyan" />
          <path d={d} fill="none" strokeWidth="2.5" className="stroke-fig-cyan" />
          {raises.map((e, i) => (
            <text key={`r${i}`} x={raiseX[i]} y={y(e.count ?? 1) - 6} fontSize={glyph} textAnchor="middle" className="fill-fig-cyan-text">
              ▲
            </text>
          ))}
          {/* A drop sits just left of the step down, so the glyph never lies on the trace or a drain. */}
          {drops.map((e, i) => (
            <text key={`d${i}`} x={dropX[i]} y={y(0) - 6} fontSize={glyph} textAnchor="middle" className="fill-muted-foreground">
              ▼
            </text>
          ))}
          {ready.map((e, i) => (
            <text key={`rte${e.t}`} x={readyX[i]} y={y(0) + (narrow ? 33 : 31)} fontSize={label} textAnchor="middle" className="fill-muted-foreground">
              ◆
            </text>
          ))}
          {arrival ? (
            <g>
              <circle cx={x(arrival.at)} cy={y(2) - 6} r="5" className={arrival.seen ? "fill-fig-emerald stroke-fig-emerald" : "fill-card stroke-fig-rose"} strokeWidth="2" />
              <text
                x={arrivalX}
                y={arrivalY}
                fontSize={label}
                textAnchor={arrivalAnchor === "end" ? "end" : undefined}
                className={cn("font-medium", arrival.seen ? "fill-fig-emerald-text" : "fill-fig-rose-text")}
              >
                {arrival.seen ? "✓ response" : "✕ response lost"}
              </text>
            </g>
          ) : null}
          {result.fatal ? (
            <g data-fig-focus="timeout">
              {endSegments.map(([y1, y2]) => (
                <g key={y1}>
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeWidth={HALO_W} className={HALO_CARD} />
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeWidth={HALO_W} className={HALO_WELL} />
                  {glowStrokes([y1, y2], notches).map((g) => (
                    <line key={g.from} x1={markerX + g.dx} x2={markerX + g.dx} y1={g.from} y2={g.to} strokeWidth={g.width} className="fig-fx fig-glow stroke-fig-rose" strokeOpacity="0.35" />
                  ))}
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeWidth="2.5" className="stroke-fig-rose" />
                </g>
              ))}
              <text x={x(windowMax) - GLOW_CLEAR - 1} y={endY} fontSize={label} textAnchor="end" className="fill-fig-rose-text font-semibold">
                {farFatal ? `⋯ ${formatTime(result.fatal.at)}: ` : ""}✕ PH_TIMEOUT
              </text>
            </g>
          ) : (
            <g data-fig-focus="run-phase-end">
              {endSegments.map(([y1, y2]) => (
                <g key={y1}>
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeWidth={HALO_W} className={HALO_CARD} />
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeWidth={HALO_W} className={HALO_WELL} />
                  {glowStrokes([y1, y2], notches).map((g) => (
                    <line key={g.from} x1={markerX + g.dx} x2={markerX + g.dx} y1={g.from} y2={g.to} strokeWidth={g.width} className="fig-fx fig-glow stroke-foreground" strokeOpacity="0.18" />
                  ))}
                  <line x1={markerX} x2={markerX} y1={y1} y2={y2} strokeDasharray="5 3" strokeWidth="2.5" className="stroke-foreground" />
                </g>
              ))}
              <text x={endX} y={endY} fontSize={label} textAnchor={endLeft ? "end" : undefined} className="fill-foreground font-semibold">
                ■ run_phase ends {formatTime(end)}
              </text>
            </g>
          )}
        </svg>
      </div>
      <figcaption className="mt-1 flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-muted-foreground">
        <span>x-axis: simulation time</span>
        <span>▲ raise · ▼ drop</span>
        <span>hatched: drain time</span>
        <span>◆ phase_ready_to_end call</span>
        <span>■ phase end · ✕ fatal</span>
      </figcaption>
    </figure>
  );
}

export default function UvmPhasingDiagram() {
  const [presetId, setPresetId] = useState("healthy");
  const [config, setConfig] = useState<EndOfTestConfig>(END_OF_TEST_PRESETS[0].config);
  const preset = END_OF_TEST_PRESETS.find((p) => p.id === presetId) ?? END_OF_TEST_PRESETS[0];
  const edited = configKey(preset.config) !== configKey(config);

  const result = useMemo(() => simulateRun(configToScenario(config)), [config]);
  const outcome = classifyOutcome(result);
  const lines = useMemo(() => codeLines(config), [config]);
  const options: PredictionOption[] = OUTCOME_OPTIONS.map((o) => ({ id: o.id, label: o.label, feedback: o.feedback, correct: o.id === outcome }));
  const verdict = scoreboardLine(config, result);
  const log = result.events.filter((e) => e.phase === "run" || e.kind === "timeout").map(eventLogLine);

  const update = (patch: Partial<EndOfTestConfig>) => setConfig((c) => ({ ...c, ...patch }));

  const control = (line: CodeTraceLine) => {
    // An edited line (its value differs from the scenario's) is marked by the primary border, not by lightness alone.
    const btn = (label: string, aria: string, onClick: () => void, changed: boolean) => (
      <button type="button" onClick={onClick} aria-label={aria} className={cn(CODE_LINE_CHIP, changed ? CODE_LINE_CHIP_EDITED : CODE_LINE_CHIP_REST)}>
        {label}
      </button>
    );
    switch (line.key) {
      case "timeout":
        return btn(
          config.timeout === "explicit" ? "timeout: 2 us" : "timeout: default",
          `Timeout is ${config.timeout === "explicit" ? "2 us" : "the default 9200 s"}. Switch to ${config.timeout === "explicit" ? "the default" : "2 us"}`,
          () => update({ timeout: config.timeout === "explicit" ? "default" : "explicit" }),
          config.timeout !== preset.config.timeout,
        );
      case "drain":
        return btn(
          `drain: ${config.drain} ns`,
          `Drain time is ${config.drain} ns. Change to ${DRAIN_NEXT[config.drain]} ns`,
          () => update({ drain: DRAIN_NEXT[config.drain] }),
          config.drain !== preset.config.drain,
        );
      case "raise":
        return btn(
          `raise: ${RAISE_LABEL[config.raise]}`,
          `Raise is ${RAISE_LABEL[config.raise]}. Change to ${RAISE_LABEL[RAISE_NEXT[config.raise]]}`,
          () => update({ raise: RAISE_NEXT[config.raise] }),
          config.raise !== preset.config.raise,
        );
      case "drop":
        return btn(
          config.drop ? "drop: present" : "drop: removed",
          config.drop ? "Remove the drop_objection call" : "Restore the drop_objection call",
          () => update({ drop: !config.drop }),
          config.drop !== preset.config.drop,
        );
      case "hook":
        return btn(
          config.hook ? "hook: on" : "hook: off",
          config.hook ? "Remove the scoreboard's phase_ready_to_end" : "Add phase_ready_to_end to the scoreboard",
          () => update({ hook: !config.hook }),
          config.hook !== preset.config.hook,
        );
      default:
        return null;
    }
  };

  return (
    <VisualFrame
      className="fig-panel"
      label="Objections and end of test explorer"
      eyebrow="Experiment · debug"
      title="When does run_phase end?"
      summary="run_phase ends when every objection has dropped, after any drain time and phase_ready_to_end re-raise. Change the code, predict, then check against the model."
      fidelity="model"
      assumptions={END_OF_TEST_ASSUMPTIONS}
    >
      <div className="space-y-2">
        <SegmentedControl
          label="Scenario"
          value={presetId}
          onChange={(id) => {
            setPresetId(id);
            setConfig((END_OF_TEST_PRESETS.find((p) => p.id === id) ?? END_OF_TEST_PRESETS[0]).config);
          }}
          options={END_OF_TEST_PRESETS.map((p) => ({ value: p.id, label: p.label }))}
        />
        <p className="text-sm text-muted-foreground">
          {preset.summary}
          {edited ? " (edited: your own variant)" : ""}
        </p>
      </div>

      <CodeTrace label="Test and scoreboard (use the buttons to change a line)" lines={lines} renderLineControl={control} />

      <PredictionPrompt
        question="Run this code. When does run_phase end, and is the last response (due at 430 ns) checked?"
        options={options}
        resetKey={configKey(config)}
      >
        <div className="space-y-3">
          <ObjectionTimeline result={result} />
          <p aria-live="polite" className="text-sm text-foreground">
            <strong>Why: </strong>
            {whySentence(config, result)}
          </p>
          <p
            className={cn(
              "rounded-lg border bg-card px-3 py-2 font-mono text-[12px] [font-variant-ligatures:none]",
              verdict.tone === "ok" && VERDICT_OK,
              verdict.tone === "warn" && VERDICT_ESCAPE,
              verdict.tone === "error" && VERDICT_ERROR,
            )}
          >
            {verdict.tone === "ok" ? "✓ " : verdict.tone === "warn" ? "! " : "✕ "}
            {verdict.text}
          </p>
          <details className="rounded-lg border border-border bg-card px-3 py-2 text-sm">
            <summary className="cursor-pointer font-medium text-foreground">Objection trace (simplified +UVM_OBJECTION_TRACE / +UVM_PHASE_TRACE)</summary>
            <pre className="mt-2 overflow-x-auto rounded-lg bg-code-surface p-3 font-mono text-xs leading-5 text-code-foreground [font-variant-ligatures:none]">
              {log.join("\n")}
            </pre>
          </details>
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
