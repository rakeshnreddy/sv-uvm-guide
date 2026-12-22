"use client";

import React, { useId, useMemo, useState } from "react";

import { FigureDepthDefs, ObjectBody, ObjectRim, ObjectShadow, shadowFilter } from "@/components/visual-system/figure-depth";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import type { DependencyEdge } from "@/lib/axi-dependency-model";
import {
  DEADLOCK_PRESETS,
  DEADLOCK_VERDICT_LABELS,
  PREDICTION_CHOICES,
  WRITE_POLICIES,
  analyzeWriteConfig,
  policyKey,
  predictionFeedback,
  type DeadlockAnalysis,
  type PolicyId,
  type WaitPolicy,
} from "@/lib/axi-deadlock-model";
import { cn } from "@/lib/utils";

export const DEADLOCK_ASSUMPTIONS = [
  "One write transaction on one master–slave interface. Read channels follow the same rules (IHI0022E §A3.3.1).",
  "An arrow X → Y means X is not asserted until Y is. A deadlock is a closed loop of such waits; the model lists every loop.",
  "Legality follows IHI0022E §A3.2.1 and §A3.3.1: a source must not wait for READY; a destination may wait for VALID; BVALID must follow the AW and WLAST handshakes (AXI4).",
  "Interconnect-level deadlocks, such as W-data ordering across two slaves, are out of scope.",
];

// ---------------------------------------------------------------------------
// Figure look (batch 8). The lessons ask one thing of this experiment: draw the wait-for graph and look for a closed
// loop ("it draws the wait-for graph and lists every loop"). The focal part is the wait-for graph: a recessed, opaque
// screen with the foreground ring drawn inside its edge, shown once the answer is revealed. Inside it the loop is the
// lit part (error, rose, at full strength, raised, on a lit trace band); every other node is neutral glass at rest.
// A forbidden wait outside a loop is a rose dashed line (error, as its "forbidden wait" tag); an allowed wait is an
// emerald dashed line (ok, as its "allowed wait" tag) and a wait AXI4 requires the grey secondary neutral. A deadlock verdict is error (rose), a clean
// end ok (emerald), and the latent violation, which completes but breaks a rule, a neutral panel. The controls take
// the site's own looks: a pressed preset is a selected choice (border-primary, primary tint), checkboxes
// accent-primary. Cards and trays that sit on the amber prediction card are opaque.
// ---------------------------------------------------------------------------

/** The focal wait-for graph: recessed and opaque, with the foreground ring drawn inside its edge (no layout). */
const GRAPH_SCREEN =
  "overflow-x-auto rounded-lg border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] p-2 ring-2 ring-inset ring-foreground shadow-[inset_0_1px_3px_hsl(var(--fig-obj-shadow))]";
/** A wait in the list: an opaque resting card on the prediction card. */
const WAIT_CARD = "rounded-lg border border-border bg-card p-2";
/** A side's waits: a recessed, opaque tray whose border is the parts' own hairline. The legend sits inside it on its own
 * band (V4); the top padding is 8 px so the tray keeps the base's outer height. */
const POLICY_TRAY =
  "min-w-0 rounded-xl border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] px-3 pb-3 pt-2 shadow-[inset_0_1px_3px_hsl(var(--fig-obj-shadow))]";
const OK_TEXT = "text-fig-emerald-text";
const ERROR_TEXT = "text-fig-rose-text";
/** SVG text sizes: larger under sm, so the drawing's smallest text stays at 11 px or more at 390. */
const SVG_SMALL_TEXT = "text-[13.5px] sm:text-[10px]";
const SVG_NODE_TEXT = "text-[13.5px] sm:text-[11px]";

// ---------------------------------------------------------------------------
// Wait-for graph geometry (view only)
// ---------------------------------------------------------------------------

const ROW_Y: Record<string, number> = { AW: 40, W: 110, B: 180 };
const NODE_W = 104;
const NODE_H = 30;
const MASTER_X = 12;
const SLAVE_X = 244;

const rowOf = (signal: string) => (signal.startsWith("AW") ? "AW" : signal.startsWith("W") ? "W" : "B");

function nodeBox(node: string) {
  const [owner, signal] = node.split(".");
  const y = ROW_Y[rowOf(signal)];
  const x = owner === "master" ? MASTER_X : SLAVE_X;
  return { x, y: y - NODE_H / 2, cy: y, anchorX: owner === "master" ? x + NODE_W : x, signal, owner };
}

const GRAPH_NODES = ["master.AWVALID", "master.WVALID", "master.BREADY", "slave.AWREADY", "slave.WREADY", "slave.BVALID"];

type Point = { x: number; y: number };

/** The largest badge radius (phones); badge placement and line gaps use it at every width. */
const BADGE_R = 10;
/** Where a badge may sit along its line, in order of preference (0.35 is the base's place). */
const BADGE_TS = [0.35, 0.3, 0.4, 0.25, 0.45, 0.5, 0.2, 0.55, 0.6, 0.65, 0.7];

function edgeCurve(edge: DependencyEdge) {
  const a = nodeBox(edge.from);
  const b = nodeBox(edge.to);
  const p1 = { x: a.anchorX, y: a.cy };
  const p2 = { x: b.anchorX, y: b.cy };
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = 18;
  const c = { x: (p1.x + p2.x) / 2 + (-dy / len) * bow, y: (p1.y + p2.y) / 2 + (dx / len) * bow };
  const at = (t: number): Point => ({
    x: (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * c.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * c.y + t * t * p2.y,
  });
  /** The control point of the piece of the curve between t0 and t1 (its blossom). */
  const control = (t0: number, t1: number): Point => ({
    x: (1 - t0) * (1 - t1) * p1.x + ((1 - t0) * t1 + t0 * (1 - t1)) * c.x + t0 * t1 * p2.x,
    y: (1 - t0) * (1 - t1) * p1.y + ((1 - t0) * t1 + t0 * (1 - t1)) * c.y + t0 * t1 * p2.y,
  });
  const piece = (t0: number, t1: number) => {
    const s = at(t0);
    const q = control(t0, t1);
    const e = at(t1);
    return `M ${s.x} ${s.y} Q ${q.x} ${q.y} ${e.x} ${e.y}`;
  };
  return { p1, p2, c, at, piece, samples: Array.from({ length: 61 }, (_, i) => at(i / 60)) };
}

const distToBox = (p: Point, box: { x: number; y: number }) =>
  Math.hypot(Math.max(box.x - p.x, 0, p.x - (box.x + NODE_W)), Math.max(box.y - p.y, 0, p.y - (box.y + NODE_H)));

/**
 * Lays out the edges: each number badge takes the first place along its own line that clears every other line, every
 * node and every badge already placed (or, if none does, the place with the most room), and its own line leaves a gap
 * under the badge. View only: the edges, their order and their numbers come from the model unchanged.
 */
function layoutEdges(list: DependencyEdge[]) {
  const curves = list.map(edgeCurve);
  const boxes = GRAPH_NODES.map(nodeBox);
  const placed: Point[] = [];
  return list.map((edge, i) => {
    const curve = curves[i];
    const room = (p: Point) =>
      Math.min(
        ...curves.filter((_, j) => j !== i).flatMap((o) => o.samples.map((s) => Math.hypot(s.x - p.x, s.y - p.y) - BADGE_R - 2)),
        ...boxes.map((box) => distToBox(p, box) - BADGE_R - 2),
        ...placed.map((b) => Math.hypot(b.x - p.x, b.y - p.y) - 2 * BADGE_R - 2),
        Infinity,
      );
    let best = { t: BADGE_TS[0], room: -Infinity };
    for (const t of BADGE_TS) {
      const r = room(curve.at(t));
      if (r >= 0) {
        best = { t, room: r };
        break;
      }
      if (r > best.room) best = { t, room: r };
    }
    const badge = curve.at(best.t);
    placed.push(badge);
    // The gap under the badge: the curve leaves the badge's disc (plus a hairline) on both sides.
    const clear = (t: number) => Math.hypot(curve.at(t).x - badge.x, curve.at(t).y - badge.y) > BADGE_R + 1;
    let t0 = best.t;
    while (t0 > 0 && !clear(t0)) t0 = Math.max(0, t0 - 0.005);
    let t1 = best.t;
    while (t1 < 1 && !clear(t1)) t1 = Math.min(1, t1 + 0.005);
    const { p1, p2, c } = curve;
    const tx = p2.x - c.x;
    const ty = p2.y - c.y;
    const tl = Math.hypot(tx, ty) || 1;
    const ux = tx / tl;
    const uy = ty / tl;
    const head = [
      `${p2.x},${p2.y}`,
      `${p2.x - ux * 9 - uy * 4.5},${p2.y - uy * 9 + ux * 4.5}`,
      `${p2.x - ux * 9 + uy * 4.5},${p2.y - uy * 9 - ux * 4.5}`,
    ].join(" ");
    return {
      /** The whole curve (the loop's trace band under it). */
      full: `M ${p1.x} ${p1.y} Q ${c.x} ${c.y} ${p2.x} ${p2.y}`,
      /** The drawn line: the curve with a gap under its badge. */
      d: `${curve.piece(0, t0)} ${curve.piece(t1, 1)}`,
      head,
      badge,
    };
  });
}

const inLoop = (analysis: DeadlockAnalysis, edge: DependencyEdge) =>
  analysis.cycles.some((cycle) => cycle.slice(0, -1).some((from, i) => from === edge.from && cycle[i + 1] === edge.to));

const pretty = (node: string) => node.replace(".", " ");

function WaitGraph({ analysis }: { analysis: DeadlockAnalysis }) {
  const fx = `${useId().replace(/:/g, "")}-fx`;
  const loopNodes = new Set(analysis.cycles.flat());
  const label =
    analysis.cycles.length > 0
      ? `Wait-for graph with ${analysis.edges.length} waits. Loop: ${analysis.cycles.map((c) => c.map(pretty).join(" → ")).join("; ")}.`
      : `Wait-for graph with ${analysis.edges.length} waits and no loop.`;
  const geometry = layoutEdges(analysis.edges);
  const edges = analysis.edges.map((edge, i) => ({ edge, g: geometry[i], loop: inLoop(analysis, edge) }));
  return (
    <div className={GRAPH_SCREEN} data-fig-focus="wait-for-graph">
      <svg viewBox="0 0 360 214" role="img" aria-label={label} className="mx-auto block h-auto w-full min-w-[300px] max-w-[520px] overflow-visible text-foreground">
        <defs>
          <FigureDepthDefs id={fx} hues={["rose", "tier"]} width={360} height={214} />
        </defs>
        <text x={MASTER_X} y={12} className={cn("fill-muted-foreground font-semibold", SVG_SMALL_TEXT)}>
          Master
        </text>
        <text x={SLAVE_X} y={12} className={cn("fill-muted-foreground font-semibold", SVG_SMALL_TEXT)}>
          Slave
        </text>
        {/* Depth, all decoration (fig-fx): the shadows under the nodes and the loop's lit trace band. The band stops short
            of both ends, so each rose arrowhead keeps 3:1 against the screen rather than sitting on rose. */}
        <g aria-hidden className="fig-fx fig-fx-blur" filter={shadowFilter(fx)}>
          {GRAPH_NODES.map((node) => {
            const box = nodeBox(node);
            return <ObjectShadow key={node} x={box.x} y={box.y} w={NODE_W} h={NODE_H} rx={6} rise={loopNodes.has(node) ? 7 : 3} />;
          })}
        </g>
        <g aria-hidden className="fig-fx">
          {edges
            .filter((e) => e.loop)
            .map(({ edge, g }) => (
              <path key={`${edge.from}-${edge.to}`} d={g.full} fill="none" strokeWidth={7} pathLength={100} strokeDasharray="0 8 76 16" className="fig-trace stroke-fig-rose" />
            ))}
        </g>
        {edges.map(({ edge, g, loop }) => {
          const required = edge.legality === "legal";
          const forbidden = edge.legality === "illegal";
          const stroke = loop || forbidden ? "stroke-fig-rose" : required ? "stroke-fig-generic" : "stroke-fig-emerald";
          const fill = loop || forbidden ? "fill-fig-rose" : required ? "fill-fig-generic" : "fill-fig-emerald";
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <path d={g.d} fill="none" className={stroke} strokeWidth={loop ? 2.5 : 1.5} strokeDasharray={loop ? undefined : "5 4"} />
              <polygon points={g.head} className={cn("fig-solid", fill)} />
            </g>
          );
        })}
        {/* The number badges, after every line and in the same number order, so no line is drawn over a badge. */}
        {edges.map(({ edge, g, loop }, i) => (
          <g key={`badge-${edge.from}-${edge.to}`}>
            <circle cx={g.badge.x} cy={g.badge.y} r={8} className={cn("fill-card max-sm:[r:10px]", loop ? "stroke-fig-rose" : "stroke-fig-generic")} strokeWidth={1} />
            <text x={g.badge.x} y={g.badge.y} dominantBaseline="central" textAnchor="middle" className={cn("fill-foreground font-semibold", SVG_SMALL_TEXT)}>
              {i + 1}
            </text>
          </g>
        ))}
        {GRAPH_NODES.map((node) => {
          const box = nodeBox(node);
          const looped = loopNodes.has(node);
          return (
            <g key={node}>
              <ObjectBody id={fx} hue={looped ? "rose" : "tier"} x={box.x} y={box.y} w={NODE_W} h={NODE_H} rx={6} level={looped ? "full" : "rest"} />
              <rect
                x={box.x}
                y={box.y}
                width={NODE_W}
                height={NODE_H}
                rx={6}
                fill="none"
                className={looped ? "stroke-fig-rose" : "stroke-fig-generic"}
                strokeWidth={looped ? 2 : 1.5}
              />
              <ObjectRim id={fx} x={box.x} y={box.y} w={NODE_W} h={NODE_H} rx={6} />
              <text x={box.x + NODE_W / 2} y={box.cy} dominantBaseline="central" textAnchor="middle" className={cn("fill-foreground font-mono", SVG_NODE_TEXT)}>
                {looped ? `↻ ${box.signal}` : box.signal}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-1 text-xs text-muted-foreground">
        Arrow X → Y: X waits for Y. Numbers match the list below. Thick solid arrows and ↻ nodes form a loop; grey arrows are waits AXI4 requires.
      </p>
    </div>
  );
}

function legalityTag(edge: DependencyEdge) {
  if (edge.legality === "illegal") return { text: "✕ forbidden wait", className: ERROR_TEXT };
  if (edge.legality === "legal-destination-policy") return { text: "✓ allowed wait", className: OK_TEXT };
  return { text: "■ required by AXI4", className: "text-muted-foreground" };
}

function Outcome({ analysis }: { analysis: DeadlockAnalysis }) {
  const verdict = DEADLOCK_VERDICT_LABELS[analysis.verdict];
  return (
    <div className="space-y-3" aria-live="polite">
      <p
        className={cn(
          "rounded-lg border p-3 text-sm font-semibold",
          "bg-card",
          analysis.verdict === "deadlock" && "border-fig-rose bg-[linear-gradient(hsl(var(--fig-rose-fill)),hsl(var(--fig-rose-fill)))] text-fig-rose-text",
          analysis.verdict === "latent-violation" && "border-border text-foreground",
          analysis.verdict === "safe" && "border-fig-emerald bg-[linear-gradient(hsl(var(--fig-emerald-fill)),hsl(var(--fig-emerald-fill)))] text-fig-emerald-text",
        )}
      >
        <span aria-hidden>{verdict.glyph} </span>
        Model result: {verdict.title}
      </p>
      {analysis.cycles.length > 0 ? (
        <ol className="space-y-1 text-sm" aria-label="Wait-for loops">
          {analysis.cycles.map((cycle) => (
            <li key={cycle.join(">")} className={cn("font-mono [font-variant-ligatures:none]", ERROR_TEXT)}>
              ↻ {cycle.map(pretty).join(" → ")}
            </li>
          ))}
        </ol>
      ) : null}
      <WaitGraph analysis={analysis} />
      <ol className="space-y-2 text-sm" aria-label="Waits in this configuration">
        {analysis.edges.map((edge, i) => {
          const tag = legalityTag(edge);
          return (
            <li key={`${edge.from}-${edge.to}`} className={WAIT_CARD}>
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold text-muted-foreground">{i + 1}.</span>
                <span className="font-mono [font-variant-ligatures:none]">
                  {pretty(edge.from)} waits for {pretty(edge.to)}
                </span>
                <span className={cn("text-xs font-semibold", tag.className)}>{tag.text}</span>
                {edge.rule ? <span className="font-mono text-xs text-muted-foreground">{edge.rule}</span> : null}
              </p>
              <p className="mt-1 text-muted-foreground">{edge.explanation}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PolicyGroup({ side, title, selected, onToggle }: { side: WaitPolicy["side"]; title: string; selected: PolicyId[]; onToggle: (id: PolicyId) => void }) {
  return (
    <fieldset className={POLICY_TRAY}>
      {/* The legend floats, so it sits inside the tray on its own band rather than on the tray's edge. */}
      <legend className="float-left mb-1 w-full px-1 text-sm font-semibold text-foreground">{title}</legend>
      <div className="clear-both space-y-1">
        {WRITE_POLICIES.filter((p) => p.side === side).map((policy) => (
          <label key={policy.id} className="flex min-h-10 cursor-pointer items-center gap-2 rounded-md px-1 text-sm hover:bg-muted/50">
            <input type="checkbox" checked={selected.includes(policy.id)} onChange={() => onToggle(policy.id)} className="size-5 shrink-0 accent-primary" />
            <span className="font-mono [font-variant-ligatures:none]">{policy.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function AxiDeadlockSimulator() {
  const [policies, setPolicies] = useState<PolicyId[]>(DEADLOCK_PRESETS[0].policies);
  const key = policyKey(policies);
  const analysis = useMemo(() => analyzeWriteConfig(policies), [policies]);

  const toggle = (id: PolicyId) => setPolicies((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const options: PredictionOption[] = PREDICTION_CHOICES.map((choice) => ({
    id: choice.id,
    label: choice.label,
    correct: choice.id === analysis.verdict,
    feedback: predictionFeedback(analysis, choice.id),
  }));

  return (
    <div data-testid="axi-deadlock-simulator">
      <VisualFrame
        label="AXI write deadlock experiment"
        eyebrow="Experiment"
        title="Will this write deadlock?"
        summary="Choose which signals wait for which on each side. Predict the outcome, then see the wait-for graph and every loop in it."
        fidelity="model"
        assumptions={DEADLOCK_ASSUMPTIONS}
        className="fig-panel"
      >
        <div role="group" aria-label="Presets" className="flex flex-wrap gap-2">
          {DEADLOCK_PRESETS.map((preset) => {
            const active = policyKey(preset.policies) === key;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPolicies(preset.policies)}
                className={cn(
                  "min-h-10 rounded-full border px-3 text-xs transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "border-primary bg-primary/10 font-semibold text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted",
                )}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
          <PolicyGroup side="master" title="Master waits (drives AW, W; receives B)" selected={policies} onToggle={toggle} />
          <PolicyGroup side="slave" title="Slave waits (receives AW, W; drives B)" selected={policies} onToggle={toggle} />
        </div>
        <p className="text-xs text-muted-foreground">
          Always present: the slave&apos;s BVALID waits for the AW handshake and the W handshake carrying WLAST (AXI4, IHI0022E §A3.3.1).
        </p>

        <PredictionPrompt question="With these waits, what happens to a single write?" options={options} resetKey={key}>
          <Outcome analysis={analysis} />
        </PredictionPrompt>
      </VisualFrame>
    </div>
  );
}
