"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

import { BlockDiagram, type DiagramEdge, type DiagramNode, type DiagramPort, type DiagramToken } from "@/components/visual-system/BlockDiagram";
import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { HintLadder } from "@/components/visual-system/HintLadder";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { FigureDepthDefs, ObjectBody, ObjectRim, ObjectShadow, type DepthHue } from "@/components/visual-system/figure-depth";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { usePlayback } from "@/components/visual-system/usePlayback";
import {
  DEFAULT_SB_CONFIG,
  MUTANTS,
  POLICIES,
  SB_T_DROP,
  endOfTestLabels,
  itemShort,
  mutantLabels,
  ns,
  policyLabels,
  policyMatrix,
  runScoreboard,
  scoreboardSource,
  truthLabels,
  type DutOrdering,
  type EndOfTest,
  type MatchPolicy,
  type Mutant,
  type SbConfig,
  type SbItem,
  type SbResult,
  type SbStep,
  type SbTruth,
  normalizePlainSvCheckers,
  plainSvCheckerInfo,
  plainSvKeyOptions,
  plainSvScoreboardSource,
  plainSvStrayProbe,
  plainSvSummaryOptions,
  plainSvVerdictOptions,
  runPlainSvScoreboard,
  svShort,
  type PlainSvChecker,
  type PlainSvCheckResult,
  type PlainSvConfig,
  type PlainSvOption,
  type PlainSvSnapshot,
  type PlainSvStep,
  type PlainSvStrayProbe,
} from "@/lib/scoreboard-model";
import { comparisonStyles } from "@/components/visual-system/visual-language";
import { cn } from "@/lib/utils";

export const SCOREBOARD_MODEL_ASSUMPTIONS = [
  "Five tagged requests (IDs 0 and 1). A correct DUT keeps each ID in request order; the cross-ID DUT answers id 1 faster, which AXI allows.",
  "The predictor writes the expected item when the request is seen. In one cycle its write is processed before the output monitor's; real monitors race, which is why the queue policies hold an early actual instead of failing it.",
  "uvm_scoreboard adds no behaviour (uvm-core src/comps/uvm_scoreboard.svh): matching, draining and accounting are your code, shown on the right.",
  "End of test follows uvm_objection: the test drops at 50 ns; a drain time delays the end; a raised objection holds it (src/base/uvm_objection.svh). Writes after run_phase ends never reach the scoreboard.",
  "Not modelled: latency checks, reset flush, monitors that reuse one handle (always publish a clone).",
];

/** A clean match is emerald and a mismatch rose; a held response and an overwritten slot are neither, so they rest neutral. */
const actionGlyph: Partial<Record<SbStep["action"], { glyph: string; text: string; className: string }>> = {
  match: { glyph: "✓", text: "match", className: "fill-fig-emerald-text" },
  "held-match": { glyph: "✓", text: "match (held)", className: "fill-fig-emerald-text" },
  mismatch: { glyph: "✕", text: "mismatch", className: "fill-fig-rose-text" },
  "held-mismatch": { glyph: "✕", text: "mismatch (held)", className: "fill-fig-rose-text" },
  unexpected: { glyph: "✕", text: "unexpected", className: "fill-fig-rose-text" },
  held: { glyph: "⏸", text: "held", className: "fill-foreground" },
  overwrite: { glyph: "!", text: "overwrote an outstanding item", className: "fill-foreground" },
};

/* ------------------------------------------------------------------------- */
/* Lane timeline                                                              */
/* ------------------------------------------------------------------------- */

const LANE_LABEL_W = 78;
const COL_W = 46;
const ROW_H = 42;
/** The band over the lanes: it holds the label of the line where run_phase ends. */
const HEAD_H = 24;
const CHIP_W = COL_W - 6;
const CHIP_H = 32;
/** Room the label of the run_phase line needs, at 11 px. */
const END_LABEL_W = 212;
/** Every text of the timeline is 11 px: it keeps its natural size and scrolls sideways on a phone. */
const laneText = "text-[11px]";

/**
 * One item on its lane. Expected: teal, dashed. Actual: sky, solid. The item of the current step takes its hue at full
 * strength and a heavier outline; the others rest. An item written after run_phase ended never reached the scoreboard,
 * so it has no body: a hollow neutral frame that keeps its lane's dash and corners.
 */
function Chip({ defs, x, y, item, kind, active, unseen }: { defs: string; x: number; y: number; item: SbItem; kind: "exp" | "act"; active: boolean; unseen: boolean }) {
  const box = { x: x - CHIP_W / 2, y, w: CHIP_W, h: CHIP_H, rx: kind === "exp" ? 4 : 8 };
  return (
    <g>
      {unseen ? null : kind === "exp" ? (
        <ObjectBody id={defs} hue="teal" level={active ? "full" : "rest"} {...box} />
      ) : (
        <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={box.rx} className="fig-fx fill-card" />
      )}
      <rect
        x={box.x}
        y={box.y}
        width={box.w}
        height={box.h}
        rx={box.rx}
        className={cn(unseen ? "fill-none stroke-fig-generic" : kind === "exp" ? "fill-none stroke-fig-teal" : "fill-fig-info-fill stroke-info")}
        strokeWidth={active ? 2.4 : 1.2}
        strokeDasharray={kind === "exp" ? "4 2" : undefined}
      />
      {unseen ? null : <ObjectRim id={defs} {...box} />}
      <text x={x} y={y + 14} textAnchor="middle" className={cn("font-mono font-bold [font-variant-ligatures:none]", laneText, unseen ? "fill-muted-foreground" : "fill-foreground")}>
        #{item.seq}
      </text>
      <text x={x} y={y + 26} textAnchor="middle" className={cn("font-mono [font-variant-ligatures:none]", laneText, unseen ? "fill-muted-foreground" : "fill-foreground/80")}>
        {item.id}·{item.data.toString(16).toUpperCase()}
      </text>
    </g>
  );
}

/**
 * Who holds run_phase open. The test and the scoreboard are testbench parts (amber); a drain time is held by nobody, so
 * it is neutral and dashed; a watchdog that had to end the wait is an error (rose). The name stands above its bar.
 */
function ObjectionBar({ defs, x, y, w, hue, label }: { defs: string; x: number; y: number; w: number; hue: Extract<DepthHue, "amber" | "rose" | "tier">; label: string }) {
  // A bar one cycle long is shorter than its name: the name then ends where the bar ends, clear of the run_phase line.
  const short = w < 60 && label !== "test";
  return (
    <>
      <ObjectBody id={defs} hue={hue} level="rest" x={x} y={y} w={w} h={12} rx={3} />
      <rect
        x={x}
        y={y}
        width={w}
        height={12}
        rx={3}
        className={cn("fill-none", hue === "amber" ? "stroke-fig-amber" : hue === "rose" ? "stroke-fig-rose" : "stroke-fig-generic")}
        strokeDasharray={hue === "tier" ? "3 2" : undefined}
      />
      <text x={short ? x + w - 2 : x + 1} y={y - 5} textAnchor={short ? "end" : undefined} className={cn("fill-foreground", laneText)}>
        {label}
      </text>
    </>
  );
}

function ScoreboardLanes({ result, current }: { result: SbResult; current?: SbStep }) {
  const defs = `sb-lanes-${useId().replace(/:/g, "")}`;
  const maxT = Math.max(result.endTime, ...result.actuals.map((a) => a.t), ...result.expected.map((e) => e.t)) + 1;
  const cols = maxT + 1;
  const width = LANE_LABEL_W + cols * COL_W + 8;
  const height = HEAD_H + ROW_H * 4 + 22;
  const cx = (t: number) => LANE_LABEL_W + t * COL_W + COL_W / 2;
  const rowY = (r: number) => HEAD_H + r * ROW_H;
  const endX = cx(result.endTime) + COL_W / 2;
  const endLabelLeft = width - endX < END_LABEL_W;
  const runSteps = result.steps.filter((s) => s.phase === "run");
  const verdicts = runSteps.filter((s) => actionGlyph[s.action]);
  // The bar that ends with run_phase stops 4 px short of the line, so the two marks never touch.
  const objectionEnd = result.config.endOfTest === "none" ? SB_T_DROP : result.endTime;
  const describe = `Expected items at ${result.expected.map((e) => `#${e.item.seq} ${ns(e.t)}`).join(", ")}. Actual items at ${result.actuals
    .map((a) => `#${a.item.seq} ${ns(a.t)}`)
    .join(", ")}. run_phase ends at ${ns(result.endTime)}.`;
  const isCurrent = (kind: "exp" | "act", t: number, seq?: number) => current?.kind === kind && current.t === t && (seq === undefined || current.item?.seq === seq);

  return (
    <figure>
      <div className={cn("rounded-xl", sbStageOnCard)} data-fig-art="">
        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="block min-w-[300px]" role="img" aria-label={`Transaction timeline. ${describe}`}>
            <defs>
              <FigureDepthDefs id={defs} hues={["teal", "amber", "rose", "tier"]} width={width} height={height} />
            </defs>
            {/* not-observed region */}
            <rect x={endX} y={HEAD_H - 6} width={Math.max(0, width - endX - 4)} height={ROW_H * 4 + 8} className="fill-foreground/[0.05]" />
            {current ? <rect x={cx(current.t) - COL_W / 2} y={HEAD_H - 6} width={COL_W} height={ROW_H * 4 + 8} className="fill-fig-cyan-fill" /> : null}
            <line x1={endX} x2={endX} y1={4} y2={rowY(4) + 2} className={result.timedOut ? "stroke-fig-rose" : "stroke-fig-generic"} strokeWidth={1.8} strokeDasharray="5 3" />
            <text
              x={endLabelLeft ? endX - 6 : endX + 6}
              y={12}
              textAnchor={endLabelLeft ? "end" : undefined}
              className={cn("font-semibold", laneText, result.timedOut ? "fill-fig-rose-text" : "fill-foreground")}
            >
              run_phase ends · later writes unseen
            </text>
            {["EXP predictor", "ACT monitor", "SCB verdict", "objection"].map((label, r) => (
              <g key={label}>
                <line x1={LANE_LABEL_W} x2={width - 4} y1={rowY(r) + ROW_H - 1} y2={rowY(r) + ROW_H - 1} className="fig-fx stroke-border" strokeWidth={0.6} />
                <text x={4} y={rowY(r) + 17} className={cn("fill-foreground font-semibold", laneText)}>
                  {label.split(" ")[0]}
                </text>
                <text x={4} y={rowY(r) + 30} className={cn("fill-muted-foreground", laneText)}>
                  {label.split(" ")[1]}
                </text>
              </g>
            ))}
            {/* One blurred pass for every shadow: 3 px under a part at rest, 7 px under the current item. */}
            <g className="fig-fx fig-fx-blur" filter={`url(#${defs}-shadow)`}>
              {result.expected.map((e) =>
                e.t > result.endTime ? null : (
                  <ObjectShadow key={`se${e.item.seq}`} x={cx(e.t) - CHIP_W / 2} y={rowY(0) + 4} w={CHIP_W} h={CHIP_H} rx={4} rise={isCurrent("exp", e.t, e.item.seq) ? 7 : 3} />
                ),
              )}
              {result.actuals.map((a, i) =>
                a.t > result.endTime ? null : (
                  <ObjectShadow key={`sa${i}`} x={cx(a.t) - CHIP_W / 2} y={rowY(1) + 4} w={CHIP_W} h={CHIP_H} rx={8} rise={isCurrent("act", a.t) ? 7 : 3} />
                ),
              )}
            </g>
            {result.expected.map((e) => (
              <Chip key={`e${e.item.seq}`} defs={defs} x={cx(e.t)} y={rowY(0) + 4} item={e.item} kind="exp" active={isCurrent("exp", e.t, e.item.seq)} unseen={e.t > result.endTime} />
            ))}
            {result.actuals.map((a, i) => (
              <Chip key={`a${i}`} defs={defs} x={cx(a.t)} y={rowY(1) + 4} item={a.item} kind="act" active={isCurrent("act", a.t)} unseen={a.t > result.endTime} />
            ))}
            {verdicts.map((s, i) => {
              const g = actionGlyph[s.action]!;
              const stacked = verdicts.slice(0, i).filter((v) => v.t === s.t).length;
              const together = verdicts.filter((v) => v.t === s.t).length;
              return (
                <text key={`v${i}`} x={cx(s.t) + (stacked - (together - 1) / 2) * 18} y={rowY(2) + 26} textAnchor="middle" className={cn("text-[15px] font-bold", g.className)}>
                  <title>{`${ns(s.t)}: ${g.text}`}</title>
                  {g.glyph}
                </text>
              );
            })}
            {/* objection: test objection to the drop, then the drain */}
            <ObjectionBar defs={defs} x={cx(0) - COL_W / 2} y={rowY(3) + 21} w={cx(SB_T_DROP) - cx(0) + COL_W / 2} hue="amber" label="test" />
            {objectionEnd > SB_T_DROP ? (
              <ObjectionBar
                defs={defs}
                x={cx(SB_T_DROP) + COL_W / 2}
                y={rowY(3) + 21}
                w={cx(objectionEnd) - cx(SB_T_DROP) - 4}
                hue={result.config.endOfTest === "drain-time" ? "tier" : result.timedOut ? "rose" : "amber"}
                label={result.config.endOfTest === "drain-time" ? "drain time" : result.timedOut ? "scoreboard (watchdog)" : "scoreboard"}
              />
            ) : null}
            {Array.from({ length: cols }, (_, t) => (
              <text key={`ax${t}`} x={cx(t)} y={height - 6} textAnchor="middle" className={cn("fill-muted-foreground font-mono", laneText)}>
                {t * 10}
              </text>
            ))}
          </svg>
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        x-axis: simulation time in ns (one column per 10 ns cycle). EXP chips are dashed, ACT chips solid; each shows #request and id·data. ✓ match, ✕
        mismatch or unexpected, ⏸ held for check_phase, ! overwrote an outstanding prediction.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------------- */
/* Topology                                                                   */
/* ------------------------------------------------------------------------- */

/** The scoreboard's surroundings for one policy and step: the boxes stay put; the scoreboard's state, the active line and the token follow the step. */
export function scoreboardTopologyDiagram(
  policy: MatchPolicy,
  step?: SbStep,
): { nodes: DiagramNode[]; ports: DiagramPort[]; edges: DiagramEdge[]; tokens: DiagramToken[] } {
  const nodes: DiagramNode[] = [
    { id: "in_mon", label: "req_mon", kind: "monitor", x: 16, y: 16, w: 130, h: 48 },
    { id: "dut", label: "DUT", sublabel: "tagged requests", kind: "dut", x: 245, y: 16, w: 150, h: 48 },
    { id: "out_mon", label: "rsp_mon", kind: "monitor", x: 494, y: 16, w: 130, h: 48 },
    { id: "pred", label: "predictor", kind: "predictor", x: 16, y: 128, w: 130, h: 50 },
    {
      id: "scb",
      label: "rsp_scoreboard",
      sublabel: policyLabels[policy],
      kind: "scoreboard",
      x: 230,
      y: 122,
      w: 200,
      h: 60,
      state: step?.error ? "error" : step?.action === "match" || step?.action === "held-match" ? "ok" : "normal",
    },
  ];
  const ports: DiagramPort[] = [
    { id: "in_ap", nodeId: "in_mon", side: "bottom", offset: 0.5, kind: "analysis_port" },
    { id: "pred_ap", nodeId: "pred", side: "right", offset: 0.5, kind: "analysis_port" },
    { id: "exp_imp", nodeId: "scb", side: "left", offset: 0.55, kind: "analysis_imp", label: "exp_imp" },
    { id: "act_imp", nodeId: "scb", side: "right", offset: 0.55, kind: "analysis_imp", label: "act_imp" },
    { id: "out_ap", nodeId: "out_mon", side: "bottom", offset: 0.5, kind: "analysis_port" },
  ];
  const edges: DiagramEdge[] = [
    { id: "pins-in", from: "in_mon", to: "dut", style: "structural", label: "pins" },
    { id: "pins-out", from: "dut", to: "out_mon", style: "structural", label: "pins" },
    { id: "req", from: "in_ap", to: "pred", style: "data", label: "req", points: [[81, 100]] },
    { id: "exp", from: "pred_ap", to: "exp_imp", style: "data", label: "exp", state: step?.kind === "exp" ? "active" : "normal" },
    { id: "act", from: "out_ap", to: "act_imp", style: "data", label: "act", points: [[559, 155]], state: step?.kind === "act" ? (step.error ? "error" : "active") : "normal" },
  ];
  const tokens: DiagramToken[] =
    step?.item && (step.kind === "exp" || step.kind === "act")
      ? [{ edgeId: step.kind, t: 0.55, label: `#${step.item.seq}`, tone: step.error ? "error" : step.kind === "exp" ? "control" : "data" }]
      : [];
  return { nodes, ports, edges, tokens };
}

function ScoreboardTopology({ policy, step }: { policy: MatchPolicy; step?: SbStep }) {
  const { nodes, ports, edges, tokens } = scoreboardTopologyDiagram(policy, step);
  return <BlockDiagram title={`Scoreboard topology. ${step ? step.what : ""}`} width={640} height={196} minWidth={480} nodes={nodes} ports={ports} edges={edges} tokens={tokens} showLegend />;
}

/* ------------------------------------------------------------------------- */
/* Prediction feedback built from the model result                            */
/* ------------------------------------------------------------------------- */

function verdictOptions(r: SbResult): PredictionOption[] {
  const firstRun = r.steps.find((s) => s.phase === "run" && s.error);
  const firstCheck = r.steps.find((s) => s.phase === "check" && s.error);
  const o = r.outcome;
  return [
    {
      id: "pass",
      label: "PASS: no UVM_ERROR at all",
      correct: o === "pass",
      feedback:
        o === "pass"
          ? r.summary
          : o === "run"
            ? `A compare fails while the test runs. ${firstRun?.why ?? ""}`
            : `Nothing fails during run_phase, which is exactly why a scoreboard without a leftover check would pass. ${firstCheck?.why ?? ""}`,
    },
    {
      id: "run",
      label: "UVM_ERROR during run_phase: a compare fails",
      correct: o === "run",
      feedback:
        o === "run"
          ? r.summary
          : o === "pass"
            ? `No compare disagrees. ${r.summary}`
            : `No compare disagrees while the test runs: the problem is something that never arrives or never matches, and only check_phase can see that. ${firstCheck?.why ?? ""}`,
    },
    {
      id: "check",
      label: "No run-time error, but check_phase reports leftovers",
      correct: o === "check",
      feedback:
        o === "check"
          ? r.summary
          : o === "pass"
            ? `Nothing is left over to report. ${r.summary}`
            : `It fails earlier, at ${ns(firstRun?.t ?? 0)}: ${firstRun?.why ?? ""}`,
    },
  ];
}

/** A queue of the scoreboard as one drawer: its name in front, its track holding the items (the plain-SV tracker's look). */
function QueueRow({ name, empty, children }: { name: string; empty: boolean; children: React.ReactNode }) {
  return (
    <div className="flex items-stretch">
      <code className={cn("flex min-w-[6rem] shrink-0 items-center rounded-l-md border border-fig-generic px-1.5 py-0.5 text-xs text-foreground", monoText, sbQuiet, sbRim)}>{name}</code>
      <div className={cn("flex min-h-8 min-w-0 flex-wrap items-center gap-1.5 rounded-r-md border border-l-0 px-1.5 py-1", sbTrack)}>
        {empty ? <span className="text-muted-foreground">empty</span> : null}
        {children}
      </div>
    </div>
  );
}

/** What the scoreboard holds after the current step: the focal part, as "Inside exp_by_id" is in the plain-SV tracker. */
function PendingPanel({ step }: { step?: SbStep }) {
  if (!step) return null;
  const { pending, held, outstanding } = step.snapshot;
  return (
    <div className={cn("rounded-2xl", sbStageOnCard)} data-fig-art="">
      <div className={cn("rounded-xl border-2 border-fig-generic p-[11px] text-xs", sbQuiet, sbRaised)} data-fig-focus="scoreboard-queues">
        <p className="mb-2 text-label text-muted-foreground">Inside the scoreboard after this step</p>
        <div className="space-y-1.5">
          {pending.length === 0 ? <p className="text-muted-foreground">No expected items pending.</p> : null}
          {pending.map((p) => (
            <QueueRow key={p.name} name={p.name} empty={p.items.length === 0}>
              {p.items.map((it, i) => (
                <span key={`${p.name}-${i}`} className={cn("rounded border px-1.5 py-0.5 text-xs", monoText, sbExpected, sbRim)}>
                  EXP #{it.seq} {itemShort(it)}
                </span>
              ))}
            </QueueRow>
          ))}
          <QueueRow name="held_q" empty={held.length === 0}>
            {held.map((it, i) => (
              <span key={`h${i}`} className={cn("rounded border px-1.5 py-0.5 text-xs", monoText, sbActual, sbRim)}>
                ACT {itemShort(it)}
              </span>
            ))}
          </QueueRow>
          <p className="text-muted-foreground">
            outstanding = <strong className="text-foreground">{outstanding}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

function RunReveal({ result }: { result: SbResult }) {
  const steps = result.steps;
  const playback = usePlayback(steps.length, JSON.stringify(result.config));
  const step = steps[Math.min(playback.index, steps.length - 1)];
  const lines: CodeTraceLine[] = scoreboardSource(result.config).map((l) => ({ text: l.text, key: l.key, owner: "testbench" }));
  const t = truthLabels[result.truth];
  return (
    <div className="space-y-4">
      <div className={cn("rounded-xl border p-3 text-sm text-foreground", truthCard[result.truth])} aria-live="polite">
        <p className="font-semibold">
          <span aria-hidden className="mr-1.5">
            {t.glyph}
          </span>
          {result.verdict} · {t.text}
        </p>
        <p className="mt-1">{result.summary}</p>
      </div>
      <ScoreboardLanes result={result} current={step} />
      <PlaybackControls playback={playback} stepCount={steps.length} stepNoun="Scoreboard step" describeStep={(i) => steps[i]?.what ?? ""} />
      <div className={cn("rounded-xl border border-border p-3 text-sm", sbQuietCard, sbRim)} aria-live="polite">
        <p className="text-label text-muted-foreground">
          {step.phase === "check" ? "check_phase" : step.phase === "end" ? "end of run_phase" : ns(step.t)} · step {playback.index + 1} of {steps.length}
        </p>
        <p className="mt-1 text-[15px] text-foreground">
          <strong>What: </strong>
          {step.what}
        </p>
        <p className="mt-1 text-foreground/90">
          <strong>Why: </strong>
          {step.why}
        </p>
      </div>
      <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]">
        <div className="min-w-0 space-y-3">
          <ScoreboardTopology policy={result.config.policy} step={step} />
          <PendingPanel step={step} />
        </div>
        <CodeTrace label="rsp_scoreboard (generated from the model)" lines={lines} activeKey={step.codeKey} className="min-w-0" />
      </div>
      <pre className="overflow-x-auto rounded-xl bg-code-surface p-3 font-mono text-[12px] leading-5 text-code-foreground [font-variant-ligatures:none]" aria-label="Simulation log">
        {result.log.join("\n")}
      </pre>
    </div>
  );
}

const reorderOptions: PredictionOption[] = [
  {
    id: "in-order",
    label: "In-order queue",
    correct: false,
    feedback: "An in-order queue compares every response with the oldest prediction, so the swapped pair mismatches. Its trouble is the opposite: it also fires on legal cross-ID reordering.",
  },
  {
    id: "per-id",
    label: "Per-ID queues",
    correct: false,
    feedback: "Per-ID queues compare each response with the oldest prediction for its ID. #3 arriving first meets #1's prediction, so it mismatches at once.",
  },
  {
    id: "single-slot",
    label: "One slot per ID",
    correct: false,
    feedback: "One slot per ID fails on nearly everything here, correct traffic included. It does not let this bug through, but its alarms carry no information.",
  },
  {
    id: "search-any",
    label: "Search any match",
    correct: true,
    feedback:
      "Searching for any equal item ignores order, so #3 and #1 each find their twin and nothing is reported. Same-ID order is a protocol rule; only an ordered per-ID check enforces it.",
  },
];

function PolicyMatrix({ dut }: { dut: DutOrdering }) {
  const matrix = useMemo(() => policyMatrix(dut), [dut]);
  return (
    <div className={cn("overflow-x-auto rounded-xl", sbStageOnCard)}>
      <table className="w-full min-w-[300px] border-collapse text-xs">
        <caption className="mb-2 text-left text-xs text-muted-foreground">
          Every DUT bug against every policy, {dut === "cross-id" ? "DUT reorders across IDs" : "in-order DUT"}, wait-until-idle, check_phase on.
        </caption>
        <thead>
          <tr>
            <th scope="col" className="border-b border-border p-1.5 text-left font-semibold">
              DUT bug
            </th>
            {POLICIES.map((p) => (
              <th key={p} scope="col" className="border-b border-border p-1.5 text-left font-semibold">
                {policyLabels[p]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row) => (
            <tr key={row.mutant}>
              <th scope="row" className="border-b border-border/60 p-1.5 text-left font-medium">
                {mutantLabels[row.mutant]}
              </th>
              {row.cells.map((c) => (
                <td key={c.policy} className={cn("border-b border-border/60 p-1.5", c.truth === "escaped" || c.truth === "false-alarm" ? "font-semibold text-fig-rose-text" : "text-foreground")}>
                  <span aria-hidden className="mr-1">
                    {truthLabels[c.truth].glyph}
                  </span>
                  {truthLabels[c.truth].text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScoreboardExplorer() {
  const [config, setConfig] = useState<SbConfig>(DEFAULT_SB_CONFIG);
  const set = <K extends keyof SbConfig>(key: K, value: SbConfig[K]) => setConfig((c) => ({ ...c, [key]: value }));
  const result = useMemo(() => runScoreboard(config), [config]);
  const configKey = JSON.stringify(config);

  return (
    <VisualFrame
      label="Scoreboard matching experiment"
      eyebrow="Experiment"
      title="Which bugs does your scoreboard catch?"
      summary="Pick a matching policy, a DUT and a DUT bug. Predict the report, then step through every write to the scoreboard."
      fidelity="model"
      assumptions={SCOREBOARD_MODEL_ASSUMPTIONS}
      className="fig-panel"
    >
      <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
        <div>
          <p className="mb-1 text-xs font-semibold text-foreground">Matching policy</p>
          <SegmentedControl<MatchPolicy> label="Matching policy" value={config.policy} onChange={(v) => set("policy", v)} options={POLICIES.map((p) => ({ value: p, label: policyLabels[p] }))} />
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-foreground">DUT response order</p>
          <SegmentedControl<DutOrdering>
            label="DUT response order"
            value={config.dut}
            onChange={(v) => set("dut", v)}
            options={[
              { value: "in-order", label: "In request order" },
              { value: "cross-id", label: "Reorders across IDs" },
            ]}
          />
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-foreground">DUT bug</p>
          <SegmentedControl<Mutant> label="DUT bug" value={config.mutant} onChange={(v) => set("mutant", v)} options={MUTANTS.map((m) => ({ value: m, label: mutantLabels[m] }))} />
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-foreground">End of test</p>
          <SegmentedControl<EndOfTest>
            label="End of test"
            value={config.endOfTest}
            onChange={(v) => set("endOfTest", v)}
            options={(["none", "drain-time", "until-idle"] as EndOfTest[]).map((e) => ({ value: e, label: endOfTestLabels[e] }))}
          />
          <label className="mt-2 flex min-h-10 items-center gap-2 text-xs text-foreground">
            <input type="checkbox" checked={config.checkPhase} onChange={(e) => set("checkPhase", e.target.checked)} className="size-5 shrink-0 accent-primary" />
            check_phase reports leftovers
          </label>
        </div>
      </div>

      <PredictionPrompt
        question={`Five requests, IDs 0 and 1. With “${policyLabels[config.policy]}”, a DUT that ${config.dut === "cross-id" ? "reorders across IDs" : "answers in order"} and “${mutantLabels[config.mutant]}”, what does the test report?`}
        options={verdictOptions(result)}
        resetKey={configKey}
      >
        <RunReveal key={configKey} result={result} />
      </PredictionPrompt>

      <div className="space-y-3 rounded-xl border border-border/70 p-3">
        <p className="text-label text-muted-foreground">Exhaustive check</p>
        <PredictionPrompt question="The DUT swaps two responses that share an ID (#1 and #3). Which scoreboard lets this bug through?" options={reorderOptions} resetKey={config.dut}>
          <PolicyMatrix dut={config.dut} />
        </PredictionPrompt>
      </div>
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------------- */
/* Debug challenge: the single-slot scoreboard                               */
/* ------------------------------------------------------------------------- */

const DEBUG_CONFIG: SbConfig = { policy: "single-slot", dut: "cross-id", mutant: "none", endOfTest: "until-idle", checkPhase: true };

const suspects: { key: string; verdict: "culprit" | "innocent"; feedback: string }[] = [
  {
    key: "exp-store",
    verdict: "culprit",
    feedback:
      "Yes. expected[t.id] = t keeps one prediction per ID. Requests #1 and #3 are both id 0 and both outstanding, so storing #3 erases #1. Every later id-0 compare is against the wrong request.",
  },
  {
    key: "unexpected",
    verdict: "innocent",
    feedback: "This line reports the symptom, not the cause: the slot is gone because an earlier compare consumed the wrong prediction. Ask why the slot held the wrong item.",
  },
  {
    key: "match",
    verdict: "innocent",
    feedback: "Comparing data is right. The compare fails because it is handed the wrong expected item. Look at how predictions are stored.",
  },
  {
    key: "check",
    verdict: "innocent",
    feedback: "check_phase is the part that works: it would catch a dropped response. The false errors happen during run_phase.",
  },
];

const fixes: { policy: MatchPolicy; label: string }[] = [
  { policy: "per-id", label: "Give each ID an ordered queue: exp_q[id].push_back(t) on predict, exp_q[id].pop_front() on compare" },
  { policy: "in-order", label: "Use one queue for every ID and compare in arrival order" },
  { policy: "search-any", label: "Keep a list and claim any pending prediction that equals the response" },
];

function ScoreboardDebugChallenge() {
  const buggy = useMemo(() => runScoreboard(DEBUG_CONFIG), []);
  const [suspect, setSuspect] = useState<string | null>(null);
  const [fix, setFix] = useState<MatchPolicy | null>(null);
  const lines: CodeTraceLine[] = scoreboardSource({ policy: "single-slot", endOfTest: "none", checkPhase: true }).map((l) => ({ text: l.text, key: l.key, owner: "testbench" }));
  const chosen = suspects.find((s) => s.key === suspect);
  const found = chosen?.verdict === "culprit";
  const grade = useMemo(() => {
    if (!fix) return null;
    const rows = MUTANTS.map((mutant) => ({ mutant, r: runScoreboard({ ...DEBUG_CONFIG, policy: fix, mutant }) }));
    const ok = rows.every(({ mutant, r }) => (mutant === "none" ? r.truth === "clean-pass" : r.truth === "caught-run" || r.truth === "caught-check"));
    return { rows, ok };
  }, [fix]);

  return (
    <VisualFrame
      label="Scoreboard debugging challenge"
      eyebrow="Debug it"
      title="A correct AXI-style DUT fails every regression"
      summary="The DUT keeps each ID in order and answers id 1 faster, which the protocol allows. The scoreboard below still reports errors. Find the line, then pick a fix; the model regrades it against a correct DUT and four buggy ones."
      fidelity="model"
      assumptions={SCOREBOARD_MODEL_ASSUMPTIONS}
      className="fig-panel"
    >
      {/* The failing log leads until a fix is graded; then the verdict on the fix does. */}
      <div className="fig-stage relative rounded-xl !p-0" data-fig-art="">
        <pre className="overflow-x-auto rounded-xl bg-code-surface p-3 font-mono text-[12px] leading-5 text-code-foreground [font-variant-ligatures:none]" aria-label="Failing log">
          {buggy.log.join("\n")}
        </pre>
        {found && grade ? null : <span aria-hidden data-fig-focus="failing-log" className={sbLogRing} />}
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold text-foreground">Step 1: select the line that causes the false errors</p>
        <CodeTrace
          label="ooo_scoreboard (the original lesson code)"
          lines={lines}
          activeKey={suspect ?? undefined}
          renderLineControl={(line) =>
            suspects.some((s) => s.key === line.key) && lines.find((l) => l.key === line.key) === line ? (
              <button
                type="button"
                aria-pressed={suspect === line.key}
                aria-label={`Suspect line: ${line.text.trim()}`}
                onClick={() => setSuspect(line.key as string)}
                className={cn(
                  "min-h-7 rounded-md border px-2 py-0.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-code-foreground",
                  suspect === line.key ? "border-primary bg-code-foreground/20 text-code-foreground" : "border-code-muted text-code-muted hover:bg-code-foreground/10",
                )}
              >
                {suspect === line.key ? "suspected" : "suspect"}
              </button>
            ) : null
          }
        />
        {chosen ? (
          <p aria-live="polite" className={cn("mt-2 text-sm", found ? "text-fig-emerald-text" : "text-fig-rose-text")}>
            <strong>{found ? "Found it. " : "Not this one. "}</strong>
            {chosen.feedback}
          </p>
        ) : null}
        {!found ? (
          <HintLadder
            className="mt-2"
            hints={[
              "How many id-0 requests are outstanding at 30 ns? Count them in the timeline: #1 and #3.",
              "Where does the scoreboard keep a prediction until its response arrives? How many can it keep per ID?",
              "Follow #1: it is written at 10 ns. What happens to it at 30 ns?",
            ]}
          />
        ) : null}
      </div>
      {found ? (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-foreground">Step 2: choose a fix; the model reruns a correct DUT and every DUT bug</legend>
          <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            {fixes.map((f) => (
              <label key={f.policy} className={cn("flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm", fix === f.policy ? "border-primary bg-primary/10" : "border-border")}>
                <input type="radio" name="sb-fix" checked={fix === f.policy} onChange={() => setFix(f.policy)} className="size-5 shrink-0 mt-px accent-primary" />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
          {grade ? (
            <div
              aria-live="polite"
              data-fig-focus="fix-verdict"
              className={cn("mt-3 space-y-2 rounded-xl border p-3 text-sm", grade.ok ? sbVerdict.accepted : sbVerdict.rejected)}
            >
              <p className="font-semibold text-foreground">
                {grade.ok
                  ? "Accepted. Clean on the correct DUT, and every bug is caught."
                  : fix === "in-order"
                    ? "Rejected. The correct DUT still fails: one queue assumes responses return in request order across IDs."
                    : "Rejected. The correct DUT passes, but a same-ID reorder now escapes."}
              </p>
              <ul className="space-y-1">
                {grade.rows.map(({ mutant, r }) => (
                  <li key={mutant} className="flex flex-wrap gap-x-2">
                    <span className="min-w-[13rem] text-foreground/80">{mutantLabels[mutant]}</span>
                    <span className={r.truth === "escaped" || r.truth === "false-alarm" ? "font-semibold text-fig-rose-text" : "text-foreground"}>
                      <span aria-hidden className="mr-1">
                        {truthLabels[r.truth].glyph}
                      </span>
                      {truthLabels[r.truth].text}
                    </span>
                  </li>
                ))}
              </ul>
              {grade.ok ? (
                <pre className="overflow-x-auto rounded-lg bg-code-surface p-3 font-mono text-[12px] text-code-foreground [font-variant-ligatures:none]">
                  {scoreboardSource({ policy: "per-id", endOfTest: "until-idle", checkPhase: true })
                    .map((l) => l.text)
                    .join("\n")}
                </pre>
              ) : null}
            </div>
          ) : null}
        </fieldset>
      ) : null}
    </VisualFrame>
  );
}

/* ------------------------------------------------------------------------- */
/* Plain SystemVerilog tracker (F2B Dynamic Structures)                       */
/* ------------------------------------------------------------------------- */

export const PLAIN_SV_ASSUMPTIONS = [
  "The lesson's scripted traffic: add_expected for A1, B1, A2 and C1, then the check_actual calls, then final. INJECT_BUGS = 1 plays a DUT that answers ID 1 out of order and never answers ID 3.",
  "exists() before any read (IEEE 1800-2023 §7.9.3): reading a missing key warns and returns the default, an empty queue (§7.8.6, Table 7-1).",
  "A key is allocated by assignment (§7.8.7) and deleted when its queue empties (§7.9.2), so the keys left at the end are the pending IDs.",
  "pop_front() removes and returns the front item (§7.10.2.4). On an empty queue it returns the default and may warn; this tracker never pops an empty queue.",
  "final runs at the end of simulation (§9.2.3). $error output carries a tool-specific prefix (§20.10); “Error: ” stands for it here, as in the lesson.",
  "Not modelled: the warning text a tool prints, and simulator-specific allocation on push_back to a missing key (the lesson allocates explicitly).",
  "The stray-response probe after the script is not in the lesson. Its unguarded read treats exp_by_id[id].pop_front() on a missing key as a read that warns (§7.8.6); §7.8.7 does not say whether that method call allocates the key, and simulators differ.",
];

const plainButton =
  "inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-card px-3 py-2 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none";
const plainPrimaryButton =
  "inline-flex min-h-10 items-center justify-center rounded-lg bg-primary px-4 py-2 text-left text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none";
/** The commit button of a prediction: the amber the lesson's other labs give it (PredictionPrompt), in figure tokens. */
const plainPredictButton =
  "inline-flex min-h-10 items-center justify-center rounded-lg bg-fig-amber-body px-4 py-2 text-left text-sm font-semibold text-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none dark:bg-fig-amber dark:text-background";
const plainTextButton =
  "inline-flex min-h-10 items-center text-sm text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const monoText = "font-mono [font-variant-ligatures:none]";

/*
 * Figure paint for the plain-SV tracker (DESIGN.md sections 13 and 14). The drawing is the checker panels, set on a
 * recessed stage. exp_by_id is drawn as a cabinet: each key is a neutral drawer joined to its queue, a recessed track
 * whose items are expected values (teal, dashed, lit). A checked response is an actual value (sky, solid); a match is
 * emerald with its ✓; a mismatch or an unexpected response is a rose plate with its ✕, and so is a key still pending
 * at final (with its ▲). A deleted key has no body: a hollow dashed frame, struck through. In the single-checker view
 * the panel "Inside exp_by_id" is the focal part: raised, with the heavier outline. In the Kata's comparison the two
 * checker panels are equals. The call list reads as progress: run calls are glass, the next call is the lit cyan
 * one (the call the code panel marks active), calls still to come are flat.
 */
const sbRim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part and the next call sit higher: shadow offset 7 instead of 3 (DESIGN.md section 14, rule 3). */
const sbRaised = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no protected meaning (a key, a counter, a checker panel). */
const sbQuiet = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** An expected value waiting in a queue: teal, dashed, a lit body (visual-language.md, "Expected"). */
const sbExpected =
  "border-dashed border-fig-teal text-fig-teal-text bg-[linear-gradient(180deg,hsl(var(--fig-teal-body)/var(--fig-obj-top)),hsl(var(--fig-teal-body)/var(--fig-obj-bottom)))]";
/** An actual value, a response the checker has seen: sky, solid (visual-language.md, "Actual"). */
const sbActual = "border-solid border-info bg-fig-info-fill text-foreground";
/** An error state: a mismatch, an unexpected response, a key still pending at final. */
const sbError = "border border-fig-rose bg-fig-rose-fill text-fig-rose-text";
/** A queue's track: recessed into the panel, so the items stand on it. */
const sbTrack = "border-fig-generic bg-[hsl(var(--fig-well))] shadow-[inset_0_2px_5px_hsl(var(--fig-obj-shadow))]";
/**
 * The stage the checker panels stand on: a well with a hairline edge, so the focal panel's own 2 px outline, 6 px
 * inside it, never reads as a second ring around the panel (a focus ring is drawn that way).
 */
const sbStage = "fig-stage border border-border bg-[hsl(var(--fig-well))] shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow))]";
const sbNextCall =
  "border-fig-cyan-text bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))]";

/*
 * The UVM modes (the experiment and the debugging challenge) take the same parts. The experiment opens its run inside
 * the amber prediction card, so its stages and cards are opaque there. Its focal part is "Inside the scoreboard after
 * this step"; the challenge's is the failing log, then the verdict on the fix.
 */
const sbStageOnCard = "fig-stage border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow))]";
const sbQuietCard = "bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** The report of a run, at rest (40% of its hue): a caught bug or a clean pass is emerald, an escape or a false alarm rose. */
const sbReportOk = `border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))] ${sbRim}`;
const sbReportBad = `border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] ${sbRim}`;
const truthCard: Record<SbTruth, string> = {
  "clean-pass": sbReportOk,
  "caught-run": sbReportOk,
  "caught-check": sbReportOk,
  // Neither an error nor a clean end: the run passed with items nobody checked.
  "hollow-pass": `border-fig-generic ${sbQuietCard} ${sbRim}`,
  "false-alarm": sbReportBad,
  escaped: sbReportBad,
};
/** The verdict on a fix, the focal part once it is graded: its hue at full strength, raised, a doubled outline and a soft glow. */
const sbVerdict = {
  accepted: "border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_0_0_1px_hsl(var(--fig-emerald)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_16px_-3px_hsl(var(--fig-emerald)/calc(var(--fig-glow)*0.6))]",
  rejected: "border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),inset_0_0_0_1px_hsl(var(--fig-rose)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_16px_-3px_hsl(var(--fig-rose)/calc(var(--fig-glow)*0.6))]",
} as const;
/**
 * The ring of the failing log: an empty overlay on the log's own edge, so it takes no layout and the log stays the dark
 * code screen. The outline is the figure's secondary neutral in the code screen's own ink (--code-muted).
 */
const sbLogRing =
  "pointer-events-none absolute inset-0 rounded-xl border-[2.5px] border-fig-generic shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow)),0_0_10px_-3px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))] [--muted-foreground:var(--code-muted)]";

interface PlainSvAnswer {
  verdict?: string;
  key?: string;
  summary?: string;
  skipped?: boolean;
}

function ExpChip({ value, front }: { value: number; front: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-xs", monoText, sbExpected, sbRim)}>
      <span className="sr-only">expected </span>
      {svShort(value)}
      {front ? <span className="text-xs text-foreground/80">front</span> : null}
    </span>
  );
}

/** A queue, drawn as the track of its drawer: the front item stands at the left end, next to the key. */
function QueueStrip({ items, label }: { items: number[]; label: string }) {
  return (
    <span
      className={cn("inline-flex min-w-0 flex-wrap items-center gap-1 rounded-r-md border border-l-0 px-1 py-[2px]", sbTrack)}
      aria-label={`${label}: ${items.length ? items.map(svShort).join(", ") : "empty"}`}
    >
      {items.length === 0 ? <span className="px-0.5 text-xs text-muted-foreground">empty</span> : null}
      {items.map((v, i) => (
        <ExpChip key={`${label}-${i}`} value={v} front={i === 0} />
      ))}
    </span>
  );
}

/** A key (or exp_q) and its queue as one drawer: the name is the drawer's front, the queue its track. */
function Drawer({ name, items, label }: { name: string; items: number[]; label: string }) {
  return (
    <span className="inline-flex min-w-0 max-w-full items-stretch">
      <span className={cn("inline-flex min-w-[3.5rem] shrink-0 items-center rounded-l-md border border-fig-generic px-1.5 py-0.5 text-xs text-foreground", monoText, sbQuiet, sbRim)}>{name}</span>
      <QueueStrip items={items} label={label} />
    </span>
  );
}

function PendingAtFinal({ children }: { children: React.ReactNode }) {
  return (
    <span className={cn("rounded-md px-1.5 py-0.5 text-xs font-medium", sbError, sbRim)}>
      <span aria-hidden className="mr-0.5">
        ▲
      </span>
      {children}
    </span>
  );
}

function ConsumedList({ results, checker }: { results: { label: string; r: PlainSvCheckResult }[]; checker: PlainSvChecker }) {
  const mine = results.filter((x) => x.r.checker === checker);
  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground">Responses checked</p>
      {mine.length === 0 ? <p className="text-xs text-muted-foreground">None yet.</p> : null}
      <ul className="mt-1 space-y-1">
        {mine.map(({ label, r }) => {
          const ok = r.outcome === "match";
          const style = ok ? comparisonStyles.match : comparisonStyles.mismatch;
          return (
            <li key={label} className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className={cn("rounded border px-1.5 py-0.5", monoText, sbActual, sbRim)}>
                <span className="sr-only">actual </span>
                id {r.id} {svShort(r.actual)}
              </span>
              <span className={cn("font-medium", ok ? "text-fig-emerald-text" : cn("rounded-md px-1.5 py-0.5", sbError, sbRim))}>
                <span aria-hidden className="mr-0.5">
                  {style.glyph}
                </span>
                {r.outcome === "match" ? "match" : r.outcome === "mismatch" ? `MISMATCH, expected ${svShort(r.expected!)}` : "UNEXPECTED"}
              </span>
              {r.note ? (
                <span className={cn("rounded border border-border px-1.5 py-0.5 text-foreground", sbQuiet)}>
                  <span aria-hidden className="mr-0.5">
                    !
                  </span>
                  {r.note}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function CounterRow({ names, counts, hidden }: { names: [string, string, string]; counts: { match: number; mismatch: number; pending: number }; hidden: boolean }) {
  const values = [counts.match, counts.mismatch, counts.pending];
  return (
    <p className="flex flex-wrap gap-1.5 text-xs">
      {names.map((n, i) => (
        <span key={n} className={cn("rounded border border-border px-1.5 py-0.5 tabular-nums text-foreground", monoText, sbQuiet, sbRim)}>
          {n} = {hidden ? "?" : values[i]}
        </span>
      ))}
      {hidden ? <span className="text-muted-foreground">Counters stay hidden until you predict the summary.</span> : null}
    </p>
  );
}

function PerIdPanel({
  snapshot,
  both,
  deleted,
  results,
  finished,
  hideCounters,
}: {
  snapshot: PlainSvSnapshot;
  both: boolean;
  deleted: { id: number; label: string }[];
  results: { label: string; r: PlainSvCheckResult }[];
  finished: boolean;
  hideCounters: boolean;
}) {
  // Alone, this panel is the focal part (the lesson: "watch exp_by_id change"): raised, with a 2 px outline that gives
  // back 1 px of padding, so its outer size does not change. Beside checker A it is one of two equals.
  return (
    <section
      aria-label={both ? "Checker B state" : "exp_by_id state"}
      data-fig-focus={both ? undefined : "exp_by_id"}
      className={cn("min-w-0 space-y-3 rounded-xl border-fig-generic", sbQuiet, both ? cn("border p-3", sbRim) : cn("border-2 p-[11px]", sbRaised))}
    >
      <div>
        <p className="text-sm font-semibold text-foreground">{both ? plainSvCheckerInfo["per-id"].title : "Inside exp_by_id"}</p>
        <p className="text-xs text-muted-foreground">
          <code className={monoText}>bit [31:0] exp_by_id [int][$]</code>: {plainSvCheckerInfo["per-id"].rule}.
        </p>
      </div>
      <ul className="space-y-1.5" aria-label="Keys of exp_by_id">
        {snapshot.byId.length === 0 ? <li className="text-xs text-muted-foreground">No keys: the array holds no entries.</li> : null}
        {snapshot.byId.map((row) => (
          <li key={row.id} className="flex flex-wrap items-center gap-1.5">
            <Drawer name={`key ${row.id}`} items={row.items} label={`exp_by_id[${row.id}]`} />
            {finished ? <PendingAtFinal>pending at final: $error PENDING</PendingAtFinal> : null}
          </li>
        ))}
      </ul>
      <div>
        <p className="text-xs font-medium text-muted-foreground">Deleted keys</p>
        {deleted.length === 0 ? <p className="text-xs text-muted-foreground">None yet.</p> : null}
        <ul className="mt-1 flex flex-wrap gap-1.5">
          {deleted.map((d) => (
            <li key={`${d.id}-${d.label}`} className="rounded-md border border-dashed border-fig-generic px-1.5 py-0.5 text-xs text-muted-foreground">
              <span className={cn("line-through", monoText)}>key {d.id}</span> deleted after <span className={monoText}>{d.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <ConsumedList results={results} checker="per-id" />
      <CounterRow names={both ? ["b_match", "b_mismatch", "b_pending"] : ["n_match", "n_mismatch", "n_pending"]} counts={snapshot.counts["per-id"]} hidden={hideCounters} />
    </section>
  );
}

function InOrderPanel({ snapshot, results, finished, hideCounters }: { snapshot: PlainSvSnapshot; results: { label: string; r: PlainSvCheckResult }[]; finished: boolean; hideCounters: boolean }) {
  return (
    <section aria-label="Checker A state" className={cn("min-w-0 space-y-3 rounded-xl border border-fig-generic p-3", sbQuiet, sbRim)}>
      <div>
        <p className="text-sm font-semibold text-foreground">{plainSvCheckerInfo["in-order"].title}</p>
        <p className="text-xs text-muted-foreground">
          <code className={monoText}>bit [31:0] exp_q [$]</code>: {plainSvCheckerInfo["in-order"].rule}.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <Drawer name="exp_q" items={snapshot.inOrder} label="exp_q" />
        {finished && snapshot.inOrder.length ? <PendingAtFinal>pending at final</PendingAtFinal> : null}
      </div>
      <ConsumedList results={results} checker="in-order" />
      {/* Checker A has no pending variable: its code reads exp_q.size() live (§7.10.2), so the third value is the queue's
          current length, not the model's pending counter, which final alone sets. */}
      <CounterRow names={["a_match", "a_mismatch", "exp_q.size()"]} counts={{ ...snapshot.counts["in-order"], pending: snapshot.inOrder.length }} hidden={hideCounters} />
    </section>
  );
}

function ChoiceGroup({ legend, name, options, value, onChange }: { legend: string; name: string; options: PlainSvOption[]; value?: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 text-sm font-medium text-foreground">{legend}</legend>
      <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
        {options.map((o) => (
          <label
            key={o.id}
            className={cn(
              "flex min-h-10 cursor-pointer items-start gap-2 rounded-lg border bg-card p-2.5 text-sm text-foreground",
              value === o.id ? "border-primary bg-muted" : "border-border",
            )}
          >
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} className="mt-px size-5 shrink-0 accent-primary" />
            <span className={cn("min-w-0 break-words", /SCB_SUMMARY|^[A-Z]{4,}$/.test(o.label) && monoText)}>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function questionsFor(step: PlainSvStep, both: boolean, summary: { checker: PlainSvChecker; options: PlainSvOption[] }) {
  if (step.call.kind === "final") {
    return [
      {
        field: "summary" as const,
        legend: both ? "What does checker A's SCB_SUMMARY line print?" : "What does the SCB_SUMMARY line print?",
        options: summary.options,
      },
    ];
  }
  return [
    {
      field: "verdict" as const,
      legend: both ? `Which checker calls $error on ${step.label}?` : `What does ${step.label} report?`,
      options: plainSvVerdictOptions(step),
    },
    {
      field: "key" as const,
      legend: both ? "Which key of exp_by_id (checker B) disappears?" : "Which key of exp_by_id disappears?",
      options: plainSvKeyOptions(step),
    },
  ];
}

function CallPrediction({ step, both, summary, onCommit }: { step: PlainSvStep; both: boolean; summary: { checker: PlainSvChecker; options: PlainSvOption[] }; onCommit: (a: PlainSvAnswer) => void }) {
  // Two embeds can sit on one lesson page: a per-instance prefix keeps their native radio groups apart.
  const groupId = useId();
  const [answer, setAnswer] = useState<PlainSvAnswer>({});
  const questions = questionsFor(step, both, summary);
  const ready = questions.every((q) => answer[q.field]);
  return (
    <div className="space-y-3 rounded-xl border border-fig-amber/40 bg-fig-amber/[0.06] p-3" role="group" aria-label={`Predict ${step.label}`} data-prediction="">
      <p className="text-sm text-foreground">
        <span className="mr-2 rounded bg-warning-subtle px-1.5 py-0.5 text-label text-warning">Predict</span>
        Next call: <code className={monoText}>{step.label}</code>
      </p>
      {questions.map((q) => (
        <ChoiceGroup key={q.field} legend={q.legend} name={`${groupId}-${step.index}-${q.field}`} options={q.options} value={answer[q.field]} onChange={(id) => setAnswer((a) => ({ ...a, [q.field]: id }))} />
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={plainPredictButton} disabled={!ready} onClick={() => onCommit(answer)}>
          Lock in prediction
        </button>
        <button type="button" className={plainTextButton} onClick={() => onCommit({ skipped: true })}>
          Reveal without predicting
        </button>
      </div>
    </div>
  );
}

function PredictionFeedback({ step, both, answer, summary }: { step: PlainSvStep; both: boolean; answer: PlainSvAnswer; summary: { checker: PlainSvChecker; options: PlainSvOption[] } }) {
  const questions = questionsFor(step, both, summary);
  return (
    <div className="space-y-2 rounded-xl border border-border bg-card p-3 text-sm">
      {questions.map((q) => {
        const correct = q.options.find((o) => o.correct)!;
        const chosen = q.options.find((o) => o.id === answer[q.field]);
        return (
          <div key={q.field}>
            <p className="text-xs font-medium text-muted-foreground">{q.legend}</p>
            {chosen ? (
              <p className={chosen.correct ? "text-success" : "text-danger"}>
                <span aria-hidden className="mr-1">
                  {chosen.correct ? "✓" : "✕"}
                </span>
                <strong className="font-semibold">{chosen.correct ? "Correct. " : "Not quite. "}</strong>
                <span className="text-foreground">{chosen.feedback}</span>
              </p>
            ) : null}
            {!chosen || !chosen.correct ? (
              <p className="text-muted-foreground">
                <strong className="font-semibold text-foreground">Answer: </strong>
                <span className={cn(/SCB_SUMMARY/.test(correct.label) && monoText)}>{correct.label}</span>. {correct.feedback}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** Phone-width excerpt: the line the CodeTrace highlights and the last output, kept beside the prediction. */
function NarrowExcerpt({ lines, activeKey, log }: { lines: CodeTraceLine[]; activeKey?: string; log: string[] }) {
  const active = activeKey ? lines.filter((l) => l.key === activeKey) : [];
  if (!active.length && !log.length) return null;
  return (
    <div className="space-y-2 rounded-xl border border-code-border bg-code-surface p-3 md:hidden" aria-label="Current line and latest output">
      {active.length ? (
        <div>
          <p className="text-xs text-code-muted">Current line in tb_top</p>
          <pre className={cn("mt-1 whitespace-pre-wrap break-words text-[12px] leading-5 text-code-foreground", monoText)}>{active.map((l) => l.text.trim()).join("\n")}</pre>
        </div>
      ) : null}
      {log.length ? (
        <div>
          <p className="text-xs text-code-muted">Latest output</p>
          <pre className={cn("mt-1 whitespace-pre-wrap break-words text-[12px] leading-5 text-code-foreground", monoText)}>{log.slice(-2).join("\n")}</pre>
        </div>
      ) : null}
    </div>
  );
}

interface ProbeAnswer {
  verdict?: string;
  unguarded?: string;
}

/** Past the lesson: one stray response, the guarded check beside what an unguarded read would do. */
function StrayProbe({ probe, both }: { probe: PlainSvStrayProbe; both: boolean }) {
  const groupId = useId();
  const [answer, setAnswer] = useState<ProbeAnswer>({});
  const [committed, setCommitted] = useState<ProbeAnswer | "skipped" | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (committed) resultRef.current?.focus();
  }, [committed]);
  const questions = [
    {
      field: "verdict" as const,
      legend: both ? `With the exists() guard, which checker calls $error on ${probe.label}?` : `With the exists() guard, what does ${probe.label} report?`,
      options: probe.verdictOptions,
    },
    {
      field: "unguarded" as const,
      legend: `Without the guard, what would ${both ? "checker B's " : ""}expected = exp_by_id[${probe.id}].pop_front() do?`,
      options: probe.unguardedOptions,
    },
  ];
  const ready = questions.every((q) => answer[q.field]);
  return (
    <section aria-label="Past the lesson: a stray response" className="space-y-3 rounded-xl border border-border bg-card p-3 text-sm">
      <div>
        <p className="text-sm font-semibold text-foreground">Past the lesson: a response nobody asked for</p>
        <p className="text-xs text-muted-foreground">
          Not in the lesson&apos;s script: one more response, <code className={monoText}>{probe.label}</code>, arrives just before final. No request ever used ID {probe.id}. This is a what-if: the SCB_SUMMARY above is from the lesson&apos;s run without it.
        </p>
      </div>
      {!committed ? (
        <div className="space-y-3" role="group" aria-label={`Predict ${probe.label}`}>
          {questions.map((q) => (
            <ChoiceGroup key={q.field} legend={q.legend} name={`${groupId}-${q.field}`} options={q.options} value={answer[q.field]} onChange={(id) => setAnswer((a) => ({ ...a, [q.field]: id }))} />
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className={plainPredictButton} disabled={!ready} onClick={() => setCommitted(answer)}>
              Lock in prediction
            </button>
            <button type="button" className={plainTextButton} onClick={() => setCommitted("skipped")}>
              Reveal without predicting
            </button>
          </div>
        </div>
      ) : (
        <div ref={resultRef} tabIndex={-1} className="space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" role="status">
          {questions.map((q) => {
            const correct = q.options.find((o) => o.correct)!;
            const chosen = committed === "skipped" ? undefined : q.options.find((o) => o.id === committed[q.field]);
            return (
              <div key={q.field}>
                <p className="text-xs font-medium text-muted-foreground">{q.legend}</p>
                {chosen ? (
                  <p className={chosen.correct ? "text-success" : "text-danger"}>
                    <span aria-hidden className="mr-1">
                      {chosen.correct ? "✓" : "✕"}
                    </span>
                    <strong className="font-semibold">{chosen.correct ? "Correct. " : "Not quite. "}</strong>
                    <span className="text-foreground">{chosen.feedback}</span>
                  </p>
                ) : null}
                {!chosen || !chosen.correct ? (
                  <p className="text-muted-foreground">
                    <strong className="font-semibold text-foreground">Answer: </strong>
                    {correct.label}. {correct.feedback}
                  </p>
                ) : null}
              </div>
            );
          })}
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
            <div className="rounded-lg border border-border bg-muted p-2.5">
              <p className="text-xs font-medium text-foreground">
                <span aria-hidden className={cn("mr-1", comparisonStyles.match.className)}>
                  {comparisonStyles.match.glyph}
                </span>
                With exists() first
              </p>
              <p className="mt-1 text-foreground">{probe.step.what}</p>
              <pre className={cn("mt-1 whitespace-pre-wrap break-words text-[12px] leading-5 text-foreground", monoText)} aria-label="Stray response output">
                {probe.step.log.join("\n")}
              </pre>
            </div>
            <div className="rounded-lg border border-border bg-muted p-2.5">
              <p className="text-xs font-medium text-foreground">
                <span aria-hidden className={cn("mr-1", comparisonStyles.mismatch.className)}>
                  {comparisonStyles.mismatch.glyph}
                </span>
                Without the guard
              </p>
              <p className="mt-1 text-foreground">{probe.unguardedText}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PlainSvTracker({ checkers, ignored }: { checkers: PlainSvChecker[]; ignored: string[] }) {
  const both = checkers.includes("in-order");
  // The lesson's own defaults: the Make It Work bench sets INJECT_BUGS = 1, the Kata solution 0.
  const [injectBugs, setInjectBugs] = useState(!both);
  const config = useMemo<PlainSvConfig>(() => ({ injectBugs, checkers }), [injectBugs, checkers]);
  const result = useMemo(() => runPlainSvScoreboard(config), [config]);
  // No owner tag: the whole file is testbench, so a TB tag on every line would say nothing.
  const source = useMemo<CodeTraceLine[]>(() => plainSvScoreboardSource(config).map((l) => ({ text: l.text, key: l.key })), [config]);
  const summary = useMemo(() => plainSvSummaryOptions(config), [config]);
  const probe = useMemo(() => plainSvStrayProbe(config), [config]);
  const [cursor, setCursor] = useState(0);
  const [answers, setAnswers] = useState<Record<number, PlainSvAnswer>>({});
  // Bumped on Start over and INJECT_BUGS changes so the probe forgets its answer.
  const [runId, setRunId] = useState(0);

  const steps = result.steps;
  const next = steps[cursor];
  const last = cursor > 0 ? steps[cursor - 1] : undefined;
  const done = steps.slice(0, cursor);
  const snapshot = last ? last.after : steps[0].before;
  const awaiting = Boolean(next?.gated && !answers[next.index]);
  const finished = cursor === steps.length;
  const hideCounters = awaiting && next?.call.kind === "final";
  const results = done.flatMap((s) => s.results.map((r) => ({ label: s.label, r })));
  const deleted = done.filter((s) => s.deletedKey !== undefined).map((s) => ({ id: s.deletedKey!, label: s.label }));
  const log = done.flatMap((s) => s.log);
  const activeKey = awaiting || !last ? next?.callKey : last.activeKey;

  // Focus: Run, Lock in and Start over can unmount or disable the focused button.
  // After a move, if focus fell to <body>, put it on the next thing to do.
  const moved = useRef(false);
  const predictionRef = useRef<HTMLDivElement>(null);
  const runRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const active = document.activeElement as HTMLElement | null;
    const lost = !active || active === document.body || !active.isConnected || (active instanceof HTMLButtonElement && active.disabled);
    if (!lost) return;
    const target =
      predictionRef.current?.querySelector<HTMLElement>("input") ??
      runRef.current ??
      probeRef.current?.querySelector<HTMLElement>("input, [tabindex='-1']") ??
      (backRef.current && !backRef.current.disabled ? backRef.current : null);
    target?.focus();
  }, [cursor, answers, injectBugs, runId]);

  const move = (fn: () => void) => {
    moved.current = true;
    fn();
  };
  const setInject = (v: "0" | "1") => {
    setInjectBugs(v === "1");
    setCursor(0);
    setAnswers({});
    setRunId((n) => n + 1);
  };
  const commit = (a: PlainSvAnswer) => {
    if (!next) return;
    move(() => {
      setAnswers((prev) => ({ ...prev, [next.index]: a }));
      setCursor((c) => c + 1);
    });
  };
  const back = () =>
    move(() => {
      const to = Math.max(0, cursor - 1);
      setCursor(to);
      // The step you step back over can be predicted again.
      setAnswers((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => Number(k) < to)));
    });
  const startOver = () =>
    move(() => {
      setCursor(0);
      setAnswers({});
      setRunId((n) => n + 1);
    });

  const narration = last
    ? { head: `Step ${cursor} of ${steps.length}: ${last.label}`, what: last.what, why: last.why }
    : { head: `Step 0 of ${steps.length}`, what: "Nothing has run yet. exp_by_id holds no entries: an associative array allocates storage only when an entry is written (§7.8).", why: "Run the calls one at a time. Before each check_actual and before final, predict what happens." };

  return (
    <VisualFrame
      label={both ? "Checker A against checker B on the same traffic" : "Expected-by-ID tracker walkthrough"}
      eyebrow="Experiment"
      title={both ? "One queue against one queue per ID" : "An associative array of queues as an expected-by-ID tracker"}
      summary={
        both
          ? "The Kata's two checkers see the same requests and responses. Predict which one reports an error on each response, then watch checker A misread a legal overtake across IDs."
          : "Step through the lesson's tb_top: push per request, exists() before any read, pop_front() per response, delete a key when its queue empties, and a leftover check in final."
      }
      fidelity="model"
      assumptions={PLAIN_SV_ASSUMPTIONS}
      className="fig-panel"
    >
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-xs font-medium text-foreground">
            <code className={monoText}>INJECT_BUGS</code>
          </p>
          <SegmentedControl<"0" | "1">
            label="INJECT_BUGS"
            className="[&>button]:min-h-10"
            value={injectBugs ? "1" : "0"}
            onChange={setInject}
            options={[
              { value: "0", label: "0: correct DUT" },
              { value: "1", label: "1: buggy DUT" },
            ]}
          />
          <p className="mt-1 text-xs text-muted-foreground">1 replays a DUT that answers ID 1 out of order and never answers ID 3.</p>
        </div>
      </div>
      {ignored.length ? (
        <p className="text-xs text-muted-foreground">
          The plain-SV bench compares an in-order queue with per-ID queues only; {ignored.join(", ")} {ignored.length === 1 ? "is" : "are"} not part of the lesson and not shown.
        </p>
      ) : null}

      <ol className="flex flex-wrap gap-1.5" aria-label="Calls in the lesson's script">
        {steps.map((s, i) => {
          const state = i < cursor ? "done" : i === cursor ? "current" : "todo";
          const errored = s.results.some((r) => r.outcome !== "match") || (s.call.kind === "final" && s.log.some((l) => l.startsWith("Error")));
          return (
            <li
              key={s.index}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "rounded-md border px-2 py-1 text-xs",
                monoText,
                state === "current"
                  ? cn("border-l-2 text-foreground", sbNextCall, sbRaised)
                  : state === "done"
                    ? cn("border-border text-foreground", sbQuiet, sbRim)
                    : "border-border/60 text-muted-foreground",
              )}
            >
              {state === "done" && s.gated ? (
                <span aria-hidden className={cn("mr-1", errored ? "text-fig-rose-text" : "text-fig-emerald-text")}>
                  {errored ? comparisonStyles.mismatch.glyph : comparisonStyles.match.glyph}
                </span>
              ) : null}
              {s.label}
              <span className="sr-only">{state === "done" ? (s.gated ? (errored ? ", reported an error" : ", no error") : ", done") : state === "current" ? ", next" : ""}</span>
            </li>
          );
        })}
      </ol>

      <div role="status" aria-live="polite" aria-label="Prediction result">
        {last?.gated && answers[last.index] ? <PredictionFeedback step={last} both={both} answer={answers[last.index]} summary={summary} /> : null}
      </div>

      <div className="rounded-xl border border-border bg-card p-3 text-sm" aria-live="polite" aria-atomic="true">
        <p className="text-xs font-medium text-muted-foreground">{narration.head}</p>
        <p className="mt-1 text-foreground">
          <strong className="font-semibold">What: </strong>
          {narration.what}
        </p>
        <p className="mt-1 text-muted-foreground">
          <strong className="font-semibold text-foreground">Why: </strong>
          {narration.why}
        </p>
        {finished ? (
          <p className="mt-2 text-foreground">
            <strong className="font-semibold">Result: </strong>
            {result.summaries.map((x) => x.line).join(" · ")}
            {result.summaries.every((x) => x.counts.mismatch === 0 && x.counts.pending === 0) ? " (pass)" : " (fail)"}
          </p>
        ) : null}
      </div>

      <NarrowExcerpt lines={source} activeKey={activeKey} log={log} />

      {awaiting && next ? (
        <div ref={predictionRef}>
          <CallPrediction key={`${injectBugs}-${runId}-${next.index}`} step={next} both={both} summary={summary} onCommit={commit} />
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button ref={backRef} type="button" className={plainButton} disabled={cursor === 0} onClick={back}>
          Back one call
        </button>
        {!awaiting && next ? (
          <button ref={runRef} type="button" className={plainPrimaryButton} onClick={() => move(() => setCursor((c) => c + 1))}>
            Run <code className={cn("ml-1", monoText)}>{next.label}</code>
          </button>
        ) : null}
        <button type="button" className={plainButton} disabled={cursor === 0} onClick={startOver}>
          Start over
        </button>
      </div>

      {finished ? (
        <div ref={probeRef}>
          <StrayProbe key={`${injectBugs}-${runId}`} probe={probe} both={both} />
        </div>
      ) : null}

      {/* The stage: its border and padding hang into the gaps and the frame's padding (negative margins in a flow
          root), so the panels keep their width and the tracker keeps its reserved height. */}
      <div className="flow-root">
        <div className={cn("-m-[7px] rounded-2xl !p-[6px]", sbStage)} data-fig-art="">
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            {both ? <InOrderPanel snapshot={snapshot} results={results} finished={finished} hideCounters={hideCounters} /> : null}
            <PerIdPanel snapshot={snapshot} both={both} deleted={deleted} results={results} finished={finished} hideCounters={hideCounters} />
          </div>
        </div>
      </div>

      <CodeTrace
        label={both ? "tb_top, the Kata solution (generated from the model)" : "tb_top from Make It Work (generated from the model)"}
        lines={source}
        activeKey={activeKey}
        contextKeys={awaiting || !last ? [] : last.contextKeys}
      />
      <div className="rounded-xl border border-code-border bg-code-surface p-3">
        <p className="text-xs text-code-muted">Output so far (“Error: ” stands for the tool&apos;s own $error prefix, §20.10)</p>
        <pre className={cn("mt-1 whitespace-pre-wrap break-words text-[12px] leading-5 text-code-foreground", monoText)} aria-label="Simulation output">
          {log.length ? log.join("\n") : "(nothing printed yet)"}
        </pre>
      </div>
    </VisualFrame>
  );
}

export interface ScoreboardMatchingVisualizerProps {
  /** "debug" shows the single-slot find-and-fix challenge (UVM variant only). */
  mode?: "explore" | "debug";
  /** "uvm" (default): the UVM scoreboard experiment. "plain-sv": the F2B lesson's plain SystemVerilog tracker. */
  variant?: "uvm" | "plain-sv";
  /** Traffic for the plain-SV variant; it always runs the F2B lesson's script ("default" is treated as "f2b-lesson"). */
  traffic?: "default" | "f2b-lesson";
  /** Plain-SV only: include "in-order" to show checker A beside the per-ID checker B (the Kata). */
  compare?: MatchPolicy[];
}

/**
 * Scoreboard matching: in-order vs per-ID queues, end-of-test accounting and
 * draining, and which DUT bugs each policy catches. `mode="debug"` shows the
 * broken single-slot scoreboard as a find-and-fix challenge.
 * `variant="plain-sv"` shows the F2B lesson's associative array of queues
 * (no UVM); add `compare={["in-order", "per-id"]}` for the Kata's checker A
 * beside checker B.
 */
export default function ScoreboardMatchingVisualizer({ mode = "explore", variant = "uvm", compare }: ScoreboardMatchingVisualizerProps) {
  const plain = useMemo(() => normalizePlainSvCheckers(compare), [compare?.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps
  if (variant === "plain-sv") return <PlainSvTracker checkers={plain.checkers} ignored={plain.ignored} />;
  return mode === "debug" ? <ScoreboardDebugChallenge /> : <ScoreboardExplorer />;
}
