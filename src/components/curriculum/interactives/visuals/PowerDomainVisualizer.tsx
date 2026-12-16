"use client";

import React, { useId, useMemo, useState } from "react";

import {
  CodeTrace,
  CycleWaveform,
  PlaybackControls,
  PredictionPrompt,
  SegmentedControl,
  ValueChip,
  VisualFrame,
  usePlayback,
  type CycleMarker,
  type PredictionOption,
} from "@/components/visual-system";
import {
  CHECKS,
  CHECK_IDS,
  CTX_VALUE,
  EVENT_LABELS,
  PMU_EVENTS,
  POWER_SCENARIOS,
  hex,
  runPowerSequence,
  upfLines,
  type PmuEvent,
  type PowerOutcome,
  type PowerRun,
  type PowerScenarioId,
  type PowerSnapshot,
  type PowerValue,
} from "@/lib/power-sequence-model";
import { cn } from "@/lib/utils";

const ASSUMPTIONS = [
  "One switchable domain (PD_CPU) beside an always-on domain (PD_TOP). One retained register, ctx = 8'hA5, drives cpu_out across the boundary; scratch is not retained.",
  "UPF corruption semantics: while VDD_CPU is off every PD_CPU register reads X. The switch psw_cpu takes the always-on 0.8 V port VDD_LV as its input (a switch does not change voltage); retention elements sit on SS_RET (VDD_LV, 0.8 V) and isolation cells on SS_AON (VDD, 1.2 V).",
  "Each step is one PMU action. Clock gating, reset, supply settling time and the PMU's req/ack handshakes are not modelled; real flows usually stop the clock before save and reset non-retained logic after power-up.",
  "The UPF is illustrative: IEEE 1801-2018 (UPF 3.1) command forms as taught in I-SV-8, scope soc_top, level shifters and domain power states omitted. Check option spelling against your tool's UPF version.",
];

type Mode = PowerScenarioId | "custom";

const OUTCOME_LABELS: Record<PowerOutcome, string> = {
  clean: `PD_TOP only ever sees ${hex(CTX_VALUE)} or the clamp value 0, and ctx comes back as ${hex(CTX_VALUE)}.`,
  x_leak: `X reaches PD_TOP at some step, but ctx still comes back as ${hex(CTX_VALUE)}.`,
  context_lost: `No X reaches PD_TOP, but ctx does not come back as ${hex(CTX_VALUE)}.`,
  both: "X reaches PD_TOP, and ctx is lost.",
};

const claimsLeak = (o: PowerOutcome) => o === "x_leak" || o === "both";
const claimsLost = (o: PowerOutcome) => o === "context_lost" || o === "both";

function stepName(s: PowerSnapshot) {
  return s.event ? `step ${s.step} (${EVENT_LABELS[s.event]})` : "the initial state";
}

/** Diagnostic sentences built from the model run: each one names the step that decides the claim. */
function facts(run: PowerRun) {
  const snaps = run.snapshots;
  const leak = run.xLeakSteps.length ? snaps[run.xLeakSteps[0]] : null;
  const xSteps = snaps.filter((s) => s.cpuOut === "X").map((s) => s.step);
  const leakFact = leak
    ? `At ${stepName(leak)} PD_TOP receives X: ${leak.why}`
    : xSteps.length
      ? `cpu_out is X at step ${xSteps.join(", ")}, and cpu_iso_en is 1 at every one of those steps, so PD_TOP only sees the clamp.`
      : "cpu_out never goes X, so there is nothing to leak.";
  const restore = snaps.find((s) => s.event === "RESTORE");
  const save = snaps.find((s) => s.event === "SAVE");
  const ctxFact = run.contextRestored
    ? `The save at step ${save?.step} copied ${hex(CTX_VALUE)} while powered, and the restore at step ${restore?.step} copied it back.`
    : restore
      ? `At ${stepName(restore)}: ${restore.why}`
      : "There is no restore step, so ctx stays X after power-off.";
  return { leakFact, ctxFact };
}

function predictionOptions(run: PowerRun): PredictionOption[] {
  const { leakFact, ctxFact } = facts(run);
  return (Object.keys(OUTCOME_LABELS) as PowerOutcome[]).map((o) => {
    const correct = o === run.outcome;
    const parts: string[] = [];
    if (correct || claimsLeak(o) !== claimsLeak(run.outcome)) parts.push(leakFact);
    if (correct || claimsLost(o) !== claimsLost(run.outcome)) parts.push(ctxFact);
    return { id: o, label: OUTCOME_LABELS[o], correct, feedback: parts.join(" ") };
  });
}

// ---------------------------------------------------------------------------
// Figure look (DESIGN.md section 14)
// The point of both lessons is the step at which the always-on side first sees X, so the focal part is the value
// PD_TOP receives (top_cpu_out). Everything that can sit on the amber prediction card is opaque (bg-card under its tint).
// ---------------------------------------------------------------------------

/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no role, the foreground over the card at the quiet alphas. */
const QUIET_BODY = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A readout (the narration, the assertion list): opaque neutral glass with its rim and soft shadow. */
const READOUT = cn("border-border bg-card", QUIET_BODY, AT_REST);
/** A chip of the sequence under test: opaque neutral glass. */
const SEQUENCE_CHIP = cn("border-border bg-card", QUIET_BODY);
/** The outcome at rest: emerald for a clean end (ok), rose for a fault (error). Opaque; its text stays the foreground. */
const VERDICT_OK =
  "border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))] text-foreground shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
const VERDICT_BAD =
  "border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] text-foreground shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";

type Box = { x: number; y: number; w: number; h: number; rx: number };

/**
 * One drawn object: shadow (or raised shadow and glow), the body gradient, the outline and the lit rim. A part at rest
 * (`rest`) keeps its hue only in its 40% body; its outline is the neutral part edge (a hue outline at 40% falls under
 * 3:1), so only the focal part and a part in a state have a lit outline.
 */
function ObjectBox({ box, gradient, stroke, x, strokeWidth = 1.5, rest = false, rimId }: { box: Box; gradient: string; stroke: string; x?: string; strokeWidth?: number; rest?: boolean; rimId: string }) {
  const { x: bx, y, w, h, rx } = box;
  return (
    <>
      <rect x={bx} y={y} width={w} height={h} rx={rx} className="fill-card" stroke="none" />
      <rect x={bx} y={y} width={w} height={h} rx={rx} fill={`url(#${gradient})`} stroke="none" className="fig-fx" aria-hidden="true" />
      {x ? <rect x={bx} y={y} width={w} height={h} rx={rx} fill={x} stroke="none" /> : null}
      <rect x={bx} y={y} width={w} height={h} rx={rx} fill="none" className={rest ? "stroke-fig-generic" : stroke} strokeWidth={strokeWidth} />
      <rect x={bx + 1} y={y + 1} width={w - 2} height={h - 2} rx={Math.max(0, rx - 0.8)} fill="none" stroke={`url(#${rimId})`} strokeWidth={1} className="fig-fx" aria-hidden="true" />
    </>
  );
}

/**
 * Schematic of the two domains at one step: the switch and PD_CPU on top, then the isolation cell and PD_TOP side by
 * side, so the value flows down out of ctx and across into PD_TOP. Text carries every state; colour only reinforces
 * it. Drawn 300 units wide and 176 high (the base drawing's proportion, so the operated states keep their height), its
 * smallest text (11.5 units) stays at 11 px or more at 390.
 */
function PowerDiagram({ snap }: { snap: PowerSnapshot }) {
  const id = useId().replace(/:/g, "");
  const off = !snap.supplyOn;
  const xFill = `url(#${id}-x)`;
  const wire = (v: PowerValue) => (v === "X" ? "stroke-fig-rose" : "stroke-fig-indigo");
  const topX = snap.topSees === "X";
  // An X part shows the rose hatch over neutral glass: its role tint would be a second lit hue under the error.
  const body = (v: PowerValue, role: string) => (v === "X" ? `${id}-quiet` : role);
  // Geometry (viewBox units)
  const ctxBox: Box = { x: 14, y: 77, w: 84, h: 22, rx: 3 };
  const scratchBox: Box = { x: 108, y: 77, w: 66, h: 22, rx: 3 };
  const retBox: Box = { x: 190, y: 30, w: 96, h: 40, rx: 3 };
  const isoBox: Box = { x: 28, y: 115, w: 56, h: 36, rx: 3 };
  const topBox: Box = { x: 104, y: 120, w: 64, h: 26, rx: 4 };
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <svg
        viewBox="0 0 300 176"
        className="block h-auto w-full min-w-[300px]"
        role="img"
        aria-label={`Step ${snap.step}: VDD_CPU ${off ? "off" : "on"}, isolation ${snap.isoEn ? "clamping to 0" : "passing"}, ctx ${hex(snap.ctx)}, retention ${hex(snap.retained)}, PD_TOP sees ${hex(snap.topSees)}`}
      >
        <defs>
          <pattern id={`${id}-x`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" className="fill-fig-rose-fill" />
            <line x1="0" y1="0" x2="0" y2="6" className="stroke-fig-rose" strokeWidth="2" />
          </pattern>
          <linearGradient id={`${id}-design`} x2="0" y2="1" className="text-fig-violet-body fig-grad-rest">
            <stop className="fig-stop-top" />
            <stop offset="1" className="fig-stop-bottom" />
          </linearGradient>
          <linearGradient id={`${id}-value`} x2="0" y2="1" className="text-fig-indigo-body">
            <stop className="fig-stop-top" />
            <stop offset="1" className="fig-stop-bottom" />
          </linearGradient>
          <linearGradient id={`${id}-active`} x2="0" y2="1" className="text-fig-cyan-body">
            <stop className="fig-stop-top" />
            <stop offset="1" className="fig-stop-bottom" />
          </linearGradient>
          <linearGradient id={`${id}-quiet`} x2="0" y2="1" className="fig-grad-quiet">
            <stop className="fig-stop-top" />
            <stop offset="1" className="fig-stop-bottom" />
          </linearGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="fig-rim-top" />
            <stop offset="0.7" className="fig-rim-end" />
          </linearGradient>
          <filter id={`${id}-shadow`} filterUnits="userSpaceOnUse" x={-20} y={-20} width={340} height={216}>
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <filter id={`${id}-raise`} filterUnits="userSpaceOnUse" x={-20} y={-20} width={340} height={216}>
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* The two domains are recessed wells; PD_CPU is dashed while its supply is off. */}
        <rect x={6} y={22} width={288} height={82} rx={10} className="fig-well stroke-fig-generic" strokeWidth={1.5} strokeDasharray={off ? "6 4" : undefined} />
        <rect x={92} y={108} width={202} height={66} rx={10} className="fig-well stroke-fig-generic" strokeWidth={1.5} />

        {/* The boundary path: lit traces under the lines, painted before the parts so they stop at each part's edge. */}
        <g className="fig-fx" aria-hidden="true">
          <line x1={56} y1={99} x2={56} y2={115} className={cn("fig-trace", wire(snap.cpuOut))} strokeWidth={6} />
          <line x1={84} y1={133} x2={104} y2={133} className={cn("fig-trace", wire(snap.topSees))} strokeWidth={6} />
        </g>

        {/* Shadows: every part at offset 3; the focal value raised (offset 7) with a glow in its own hue. */}
        <g className="fig-fx fig-fx-blur" filter={`url(#${id}-shadow)`} aria-hidden="true">
          {[scratchBox, ctxBox, retBox, isoBox].map((b, i) => (
            <rect key={i} x={b.x + 1} y={b.y + 3} width={b.w - 2} height={b.h} rx={b.rx} className="fig-shadow" />
          ))}
        </g>
        <g className="fig-fx fig-fx-blur" filter={`url(#${id}-raise)`} aria-hidden="true">
          <rect x={topBox.x + 2} y={topBox.y + 7} width={topBox.w - 4} height={topBox.h} rx={topBox.rx} className="fig-shadow" />
          <rect x={topBox.x - 2} y={topBox.y - 2} width={topBox.w + 4} height={topBox.h + 4} rx={topBox.rx + 2} className={cn("fig-glow", topX ? "fill-fig-rose" : "fill-fig-indigo")} />
        </g>

        {/* PD_TOP */}
        <text x={288} y={125} textAnchor="end" className="fill-foreground text-[13px] font-semibold">PD_TOP</text>
        <text x={288} y={141} textAnchor="end" className="fill-muted-foreground text-[11.5px]">always on (VDD)</text>
        <text x={104} y={167} className="fill-muted-foreground text-[11.5px]">top_cpu_out</text>
        <ObjectBox box={topBox} gradient={body(snap.topSees, `${id}-value`)} stroke={topX ? "stroke-fig-rose" : "stroke-fig-indigo"} x={topX ? xFill : undefined} strokeWidth={2} rimId={`${id}-rim`} />
        {/* The focal ring: the strongest outline in the figure (3 units in the foreground colour, over the cell's 2). */}
        <rect data-fig-focus="top-cpu-out" x={topBox.x - 4} y={topBox.y - 4} width={topBox.w + 8} height={topBox.h + 8} rx={topBox.rx + 3} fill="none" className="stroke-foreground" strokeWidth={3} />
        <text x={136} y={138} textAnchor="middle" className="fill-foreground font-mono text-[13px] font-semibold">
          {hex(snap.topSees)}
        </text>
        {snap.topSees === "X" ? (
          <text x={288} y={163} textAnchor="end" className="fill-fig-rose-text text-[11.5px] font-semibold">✕ X reached PD_TOP</text>
        ) : null}

        {/* Isolation cell: active (cyan) while it clamps, neutral glass while it passes. */}
        <line x1={56} y1={99} x2={56} y2={115} className={wire(snap.cpuOut)} strokeWidth={2.5} />
        <line x1={84} y1={133} x2={98} y2={133} className={wire(snap.topSees)} strokeWidth={2.5} />
        <ObjectBox box={isoBox} gradient={snap.isoEn ? `${id}-active` : `${id}-quiet`} stroke={snap.isoEn ? "stroke-fig-cyan" : "stroke-fig-generic"} rimId={`${id}-rim`} />
        <text x={56} y={130} textAnchor="middle" className="fill-foreground text-[11.5px] font-bold">ISO</text>
        <text x={56} y={145} textAnchor="middle" className="fill-foreground text-[11.5px]">{snap.isoEn ? "clamp 0" : "pass"}</text>
        <text x={56} y={167} textAnchor="middle" className="fill-muted-foreground text-[11.5px]">iso_en={snap.isoEn}</text>

        {/* PD_CPU */}
        <text x={14} y={39} className="fill-foreground text-[13px] font-semibold">PD_CPU</text>
        <text x={14} y={54} className="fill-muted-foreground text-[11.5px]">VDD_CPU {off ? "OFF (corrupt)" : "ON"}</text>
        <text x={14} y={72} className="fill-muted-foreground text-[11.5px]">ctx (retained)</text>
        <ObjectBox box={ctxBox} gradient={body(snap.ctx, `${id}-design`)} stroke={snap.ctx === "X" ? "stroke-fig-rose" : "stroke-fig-violet"} x={snap.ctx === "X" ? xFill : undefined} rest={snap.ctx !== "X"} rimId={`${id}-rim`} />
        <text x={56} y={93} textAnchor="middle" className="fill-foreground font-mono text-[13px] font-semibold">{hex(snap.ctx)}</text>
        <text x={108} y={72} className="fill-muted-foreground text-[11.5px]">scratch</text>
        <ObjectBox box={scratchBox} gradient={body(snap.scratch, `${id}-design`)} stroke={snap.scratch === "X" ? "stroke-fig-rose" : "stroke-fig-violet"} x={snap.scratch === "X" ? xFill : undefined} rest={snap.scratch !== "X"} rimId={`${id}-rim`} />
        <text x={141} y={93} textAnchor="middle" className="fill-foreground font-mono text-[13px] font-semibold">{hex(snap.scratch)}</text>
        {/* Retention element: a design register on the always-on supply, drawn solid even when the domain is off */}
        <ObjectBox box={retBox} gradient={`${id}-design`} stroke="stroke-fig-violet" rest rimId={`${id}-rim`} />
        <text x={238} y={46} textAnchor="middle" className="fill-foreground text-[11.5px] font-bold">RET (VDD_LV)</text>
        <text x={238} y={63} textAnchor="middle" className="fill-foreground font-mono text-[13px]">{hex(snap.retained)}</text>
        {snap.save ? <text x={238} y={90} textAnchor="middle" className="fill-fig-amber-text text-[11.5px] font-bold">◆ save</text> : null}
        {snap.restore ? <text x={238} y={90} textAnchor="middle" className="fill-fig-amber-text text-[11.5px] font-bold">◆ restore</text> : null}

        {/* Power switch: closed is a logic 1 (cyan), open a dashed logic 0 (slate). */}
        <text x={150} y={12} textAnchor="middle" className="fill-foreground text-[11.5px]">
          psw_cpu: {snap.pwrEn ? "closed (pwr_en=1)" : "open (pwr_en=0)"}
        </text>
        <line x1={150} y1={16} x2={150} y2={22} className={off ? "stroke-fig-slate" : "stroke-fig-cyan"} strokeWidth={2} strokeDasharray={off ? "2 3" : undefined} />
      </svg>
    </div>
  );
}

function waveSignals(run: PowerRun) {
  const s = run.snapshots;
  return [
    { name: "pwr_en", kind: "bit" as const, values: s.map((x) => x.pwrEn) },
    { name: "iso_en", kind: "bit" as const, values: s.map((x) => x.isoEn) },
    { name: "save", kind: "bit" as const, values: s.map((x) => x.save) },
    { name: "restore", kind: "bit" as const, values: s.map((x) => x.restore) },
    { name: "ctx", kind: "bus" as const, values: s.map((x) => (x.ctx === "X" ? "X" : hex(x.ctx).replace("8'h", ""))) },
    { name: "top_out", kind: "bus" as const, values: s.map((x) => (x.topSees === "X" ? "X" : hex(x.topSees).replace("8'h", ""))) },
  ];
}

function waveMarkers(run: PowerRun): CycleMarker[] {
  return run.snapshots
    .filter((s) => s.failures.length > 0)
    .map((s) => ({ edge: s.step, tone: "fail" as const, label: `step ${s.step}: ${s.failures.join(", ")} fails` }));
}

function SequenceView({ run, playbackKey }: { run: PowerRun; playbackKey: string }) {
  const playback = usePlayback(run.snapshots.length, playbackKey);
  const index = Math.min(playback.index, run.snapshots.length - 1);
  const snap = run.snapshots[index];
  const prev = run.snapshots[Math.max(0, index - 1)];
  const upf = upfLines().map((l) => ({ ...l, owner: "design" as const }));
  const failingSoFar = (id: (typeof CHECK_IDS)[number]) => {
    const step = run.firstFailure[id];
    return step !== undefined && step <= index ? step : undefined;
  };

  return (
    <div className="space-y-4">
      <p className={cn("rounded-lg border p-3 text-sm font-medium", run.outcome === "clean" ? VERDICT_OK : VERDICT_BAD)} aria-live="polite">
        <span aria-hidden className="mr-1">{run.outcome === "clean" ? "✓" : "✕"}</span>
        {run.summary}
      </p>
      <PlaybackControls playback={playback} stepCount={run.snapshots.length} stepNoun="PMU step" describeStep={(i) => run.snapshots[i]?.what ?? ""} />
      <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]">
        <div className="min-w-0 space-y-3">
          <PowerDiagram snap={snap} />
          <div aria-live="polite" className={cn("rounded-lg border p-3 text-[15px]", READOUT)}>
            <p className="text-label text-muted-foreground">
              Step {snap.step} of {run.snapshots.length - 1}
              {snap.event ? ` · ${EVENT_LABELS[snap.event]}` : " · initial state"}
            </p>
            <p className="mt-1 text-foreground"><strong>What: </strong>{snap.what}</p>
            <p className="mt-1 text-muted-foreground"><strong className="text-foreground">Why: </strong>{snap.why}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ValueChip name="pwr_en" value={snap.pwrEn} changed={index > 0 && snap.pwrEn !== prev.pwrEn} />
            <ValueChip name="iso_en" value={snap.isoEn} changed={index > 0 && snap.isoEn !== prev.isoEn} />
            <ValueChip name="ctx" value={snap.ctx === "X" ? "X" : hex(snap.ctx)} changed={index > 0 && snap.ctx !== prev.ctx} />
            <ValueChip name="top_out" value={snap.topSees === "X" ? "X" : hex(snap.topSees)} changed={index > 0 && snap.topSees !== prev.topSees} />
          </div>
        </div>
        <div className="min-w-0 space-y-3">
          <CodeTrace label="power_intent.upf (illustrative)" lines={upf} activeKey={snap.upfKeys[snap.upfKeys.length - 1]} contextKeys={snap.upfKeys} />
          <section aria-label="Power-aware assertions" className={cn("rounded-lg border p-3 text-sm", READOUT)}>
            <p className="mb-1 text-label text-muted-foreground">Power-aware assertions (up to this step)</p>
            <ul className="space-y-1">
              {CHECK_IDS.map((id) => {
                const fail = failingSoFar(id);
                return (
                  <li key={id} className={fail !== undefined ? "text-fig-rose-text" : "text-foreground"}>
                    <span aria-hidden className="mr-1 font-bold">{fail !== undefined ? "✕" : "✓"}</span>
                    <code className="font-mono text-[12px] [font-variant-ligatures:none]">{CHECKS[id].sva}</code>
                    <span className="text-muted-foreground"> — {fail !== undefined ? `fails at step ${fail}` : "holds so far"}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
      <CycleWaveform
        title="PMU control signals and boundary values"
        caption="x-axis: PMU steps (model time, one action per step), not clock cycles. Hatched = X. ✕ marks a step where an assertion fails."
        signals={waveSignals(run)}
        edges={run.snapshots.length}
        markers={waveMarkers(run)}
        cursor={index}
        onSelectEdge={(k) => playback.seek(k)}
      />
    </div>
  );
}

export const PowerDomainVisualizer: React.FC = () => {
  const [mode, setMode] = useState<Mode>("correct");
  const [custom, setCustom] = useState<PmuEvent[]>([]);
  const events = mode === "custom" ? custom : POWER_SCENARIOS[mode].events;
  const run = useMemo(() => runPowerSequence(events), [events]);
  const options = useMemo(() => predictionOptions(run), [run]);
  const key = `${mode}|${events.join(",")}`;

  return (
    <VisualFrame
      label="Power domain sequence model"
      eyebrow="Model"
      title="Power PD_CPU down and back up without corrupting PD_TOP"
      summary="Pick a PMU sequence, predict what the always-on domain sees, then step through it with the UPF command that governs each step."
      fidelity="model"
      assumptions={ASSUMPTIONS}
      className="fig-panel"
    >
      <SegmentedControl
        label="PMU sequence"
        value={mode}
        onChange={setMode}
        options={[
          ...(Object.keys(POWER_SCENARIOS) as PowerScenarioId[]).map((id) => ({ value: id as Mode, label: POWER_SCENARIOS[id].title })),
          { value: "custom" as Mode, label: "Build your own" },
        ]}
      />
      <ol aria-label="Sequence under test" className="flex flex-wrap gap-2 text-xs">
        {events.length === 0 ? <li className="text-muted-foreground">No actions yet: add PMU actions below.</li> : null}
        {events.map((e, i) => (
          <li key={`${e}-${i}`} className={cn("rounded-full border px-2.5 py-1 font-mono [font-variant-ligatures:none]", SEQUENCE_CHIP)}>
            {i + 1}. {EVENT_LABELS[e]}
          </li>
        ))}
      </ol>

      {mode === "custom" ? (
        <div className="space-y-4">
          <div role="group" aria-label="Add a PMU action" className="flex flex-wrap gap-2">
            {PMU_EVENTS.map((e) => (
              <button
                key={e}
                type="button"
                disabled={custom.includes(e)}
                onClick={() => setCustom((c) => [...c, e])}
                className="min-h-10 rounded-lg border border-border/70 px-3 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
              >
                + {EVENT_LABELS[e]}
              </button>
            ))}
            <button type="button" disabled={custom.length === 0} onClick={() => setCustom((c) => c.slice(0, -1))} className="min-h-10 rounded-lg border border-border/70 px-3 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">
              Undo last
            </button>
            <button type="button" disabled={custom.length === 0} onClick={() => setCustom([])} className="min-h-10 rounded-lg border border-border/70 px-3 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">
              Clear
            </button>
          </div>
          <SequenceView run={run} playbackKey={key} />
        </div>
      ) : (
        <PredictionPrompt resetKey={key} question="Before stepping through: what does the always-on domain experience with this sequence?" options={options}>
          <SequenceView run={run} playbackKey={key} />
        </PredictionPrompt>
      )}
    </VisualFrame>
  );
};

export default PowerDomainVisualizer;
