"use client";

import React, { useId, useMemo } from "react";

import { depthFill, FigureDepthDefs, glowFilter, rimStroke, shadowFilter } from "@/components/visual-system/figure-depth";
import { cycleEdgeKeys, edgeKey, HOLDER_EDGE_NOTE, type WaitForEdge, type WaitForGraph as WaitForGraphData, type WaitForNode } from "@/lib/sv-ipc-smell-scenarios";
import { cn } from "@/lib/utils";

interface WaitForGraphProps {
  graph: WaitForGraphData;
  /** Accessible name prefix, e.g. "Wait-for graph at t = 5 ns". */
  label: string;
  className?: string;
}

/*
 * The box is the one the graph always had: a 320-unit viewBox whose height is
 * set by the rows (PAD and ROW), so it draws as tall as before at every width.
 * Inside it the nodes are narrower and the process columns sit further out,
 * which leaves room between the columns for an edge label. At 390 px the
 * drawing is 280 px wide (scale 0.875), so 12.75-unit text renders at 11.2 px.
 */
const W = 320;
const ROW = 74;
const PAD = 40;
const NODE_W = 66;
const NODE_H = 30;
/** Process columns (left, right) and the semaphore column. */
const PROC_X = NODE_W / 2 + 4;
const SEM_X = W / 2;
const NODE_TEXT = 12.75;
const LABEL_TEXT = 12.75;
/** Node outline radius: a process is a plate (8, the kit's node radius); a semaphore is a pill. */
const radius = (n: WaitForNode) => (n.kind === "semaphore" ? NODE_H / 2 : 8);

interface Placed extends WaitForNode {
  x: number;
  y: number;
}

/** Processes alternate between the left and right columns; semaphores sit in the middle. */
function layout(nodes: WaitForNode[]): { placed: Placed[]; height: number } {
  const procs = nodes.filter((n) => n.kind === "process");
  const sems = nodes.filter((n) => n.kind === "semaphore");
  const left = procs.filter((_, i) => i % 2 === 0);
  const right = procs.filter((_, i) => i % 2 === 1);
  const rows = Math.max(left.length, right.length, sems.length, 1);
  const height = PAD * 2 + (rows - 1) * ROW;
  const column = (list: WaitForNode[], x: number): Placed[] =>
    list.map((n, i) => ({ ...n, x, y: PAD + (list.length === 1 ? ((rows - 1) * ROW) / 2 : (i * (rows - 1) * ROW) / Math.max(list.length - 1, 1)) }));
  return { placed: [...column(left, PROC_X), ...column(sems, SEM_X), ...column(right, W - PROC_X)], height: Math.max(height, PAD * 2) };
}

/** Point where the segment from (x, y) toward (tx, ty) leaves a node box of half-size (hw, hh). */
function exitPoint(x: number, y: number, tx: number, ty: number, hw: number, hh: number) {
  const dx = tx - x;
  const dy = ty - y;
  if (dx === 0 && dy === 0) return { x, y };
  const scale = 1 / Math.max(Math.abs(dx) / hw, Math.abs(dy) / hh);
  return { x: x + dx * scale, y: y + dy * scale };
}

interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
const grow = (b: Box, by: number, byY = by): Box => ({ x0: b.x0 - by, y0: b.y0 - byY, x1: b.x1 + by, y1: b.y1 + byY });

interface DrawnEdge {
  edge: WaitForEdge;
  key: string;
  p: { x: number; y: number };
  q: { x: number; y: number };
  cyc: boolean;
  tone: "waits" | "held" | "cycle";
  text: string;
  /** Label centre. */
  lx: number;
  ly: number;
}

/**
 * Edge geometry and label places. A pair of opposite edges is drawn 7 units to
 * each side of the line between its nodes. Each label sits beside its own line:
 * on its own side for such a pair, else on the side away from the middle of the
 * drawing, as close to the line as it can be without touching a node, another
 * label or the edge of the box. The label width is estimated from its letters
 * (the drawing is the same on the server and in the browser).
 */
function drawEdges(graph: WaitForGraphData, placed: Placed[], height: number, onCycle: Set<string>): DrawnEdge[] {
  const at = (id: string) => placed.find((n) => n.id === id);
  // A label keeps 6 units from a node's side and 3 from its top and bottom, so it never sits squeezed into the gap between two nodes.
  const nodeBoxes = placed.map((n) => grow({ x0: n.x - NODE_W / 2, y0: n.y - NODE_H / 2, x1: n.x + NODE_W / 2, y1: n.y + NODE_H / 2 }, 6, 3));
  const labels: Box[] = [];
  const out: DrawnEdge[] = [];
  graph.edges.forEach((e) => {
    const a = at(e.from);
    const b = at(e.to);
    if (!a || !b) return;
    const reverse = graph.edges.some((o) => o.from === e.to && o.to === e.from);
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ux = (b.x - a.x) / len;
    const uy = (b.y - a.y) / len;
    const off = reverse ? 7 : 0;
    const nx = -uy;
    const ny = ux;
    const p = exitPoint(a.x + nx * off, a.y + ny * off, b.x + nx * off, b.y + ny * off, NODE_W / 2 + 2, NODE_H / 2 + 2);
    const q = exitPoint(b.x + nx * off, b.y + ny * off, a.x + nx * off, a.y + ny * off, NODE_W / 2 + 4, NODE_H / 2 + 4);
    const cyc = onCycle.has(edgeKey(e));
    const text = e.kind === "waits" ? "waits for" : "held by*";
    const mx = (p.x + q.x) / 2;
    const my = (p.y + q.y) / 2;
    const away = nx * (mx - W / 2) + ny * (my - height / 2);
    // Which side of the line: a pair keeps to its own side; a lone edge goes away from the middle (up when level with it).
    const side = reverse ? 1 : Math.abs(away) > 1 ? Math.sign(away) : ny > 0 ? -1 : ny < 0 ? 1 : -1;
    const w = text.length * 0.45 * LABEL_TEXT + 2;
    const h = LABEL_TEXT;
    const reach = (w / 2) * Math.abs(nx) + (h / 2) * Math.abs(ny);
    const boxAt = (cx: number, cy: number): Box => ({ x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 });
    let best: { x: number; y: number } | null = null;
    for (let d = reach + 3; d <= reach + 41 && !best; d += 2) {
      for (const t of [0, -4, 4, -8, 8, -12, 12, -16, 16]) {
        const cx = mx + side * nx * d + ux * t;
        const cy = my + side * ny * d + uy * t;
        const box = boxAt(cx, cy);
        if (box.x0 < 1 || box.y0 < 1 || box.x1 > W - 1 || box.y1 > height - 1) continue;
        if (nodeBoxes.some((n) => overlaps(n, box)) || labels.some((l) => overlaps(grow(l, 1), box))) continue;
        best = { x: cx, y: cy };
        break;
      }
    }
    // No free spot found: the nearest spot on the label's side, kept inside the box on both axes.
    const spot = best ?? {
      x: Math.min(Math.max(mx + side * nx * (reach + 3), w / 2 + 1), W - w / 2 - 1),
      y: Math.min(Math.max(my + side * ny * (reach + 3), h / 2 + 1), height - h / 2 - 1),
    };
    labels.push(boxAt(spot.x, spot.y));
    out.push({ edge: e, key: edgeKey(e), p, q, cyc, tone: cyc ? "cycle" : e.kind, text, lx: spot.x, ly: spot.y });
  });
  return out;
}

/** Edge ink: a wait is the primary ink, a holder edge (bookkeeping) the secondary neutral, an edge on a closed cycle rose (error). */
const edgeStroke = { waits: "stroke-foreground/75", held: "stroke-fig-generic", cycle: "stroke-fig-rose" } as const;
const headFill = { waits: "fill-foreground/75", held: "fill-fig-generic", cycle: "fill-fig-rose" } as const;

/**
 * Wait-for graph for semaphores: process -> the semaphore it waits on;
 * semaphore -> the process its key was taken by. The holder edges are model
 * bookkeeping (a semaphore does not track owners, IEEE 1800-2023 §15.3), so
 * they are dashed and say so. Edges on a closed cycle are drawn in rose.
 *
 * Figure look (DESIGN.md section 14): the graph sits in a recessed well on an
 * opaque card, so the surface under the drawing is neutral whatever panel
 * holds it (the amber prediction card in IpcSmellClinic, in light mode).
 * Processes and semaphores have no protected role, so they are neutral glass
 * objects told apart by shape (plate or pill), the ⚿ glyph and their column.
 * A closed cycle is the one point the graph makes, so it is the one part in
 * colour: its edges are rose lit traces with a soft glow, its nodes take a
 * rose outline over a rose body at rest and sit higher. With no cycle the
 * waits-for lines lead.
 */
export function WaitForGraph({ graph, label, className }: WaitForGraphProps) {
  const baseId = useId().replace(/:/g, "");
  const { placed, height } = useMemo(() => layout(graph.nodes), [graph.nodes]);
  const onCycle = useMemo(() => cycleEdgeKeys(graph), [graph]);
  const edges = useMemo(() => drawEdges(graph, placed, height, onCycle), [graph, placed, height, onCycle]);
  const hasCycle = graph.cycles.length > 0;
  const summary = graph.edges.length
    ? graph.edges.map((e) => `${e.from.replace(/^\w+:/, "")} to ${e.to.replace(/^\w+:/, "")}: ${e.label}${onCycle.has(edgeKey(e)) ? ", on the cycle" : ""}`).join("; ")
    : "no process waits and no key is taken";
  const markers = { waits: `${baseId}-waits`, held: `${baseId}-held`, cycle: `${baseId}-cycle` };
  const fx = `${baseId}-fx`;
  const involved = (n: WaitForNode) => graph.cycles.some((cy) => cy.includes(n.id));
  const cycleEdges = edges.filter((d) => d.cyc);

  return (
    <figure
      data-figure-part="WaitForGraph"
      className={cn(
        "fig-stage !p-2 rounded-xl border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_1px_3px_hsl(var(--fig-obj-shadow))]",
        hasCycle ? "border-fig-rose" : "border-fig-generic",
        className,
      )}
    >
      <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={`${label}: ${summary}.${hasCycle ? " The graph has a closed cycle." : ""}`} className="mx-auto w-full max-w-[420px] overflow-visible text-foreground">
        <defs>
          {(
            [
              ["waits", headFill.waits],
              ["held", headFill.held],
              ["cycle", headFill.cycle],
            ] as const
          ).map(([kind, cls]) => (
            <marker key={kind} id={markers[kind]} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className={cn("fig-solid", cls)} />
            </marker>
          ))}
          <FigureDepthDefs id={fx} hues={["tier", "rose"]} width={W} height={height} />
        </defs>
        {/* Depth, all decoration (fig-fx): the cycle's glow, the shadows under the nodes, and the cycle's lit trace band. */}
        {cycleEdges.length ? (
          <g className="fig-fx fig-fx-blur" filter={glowFilter(fx)}>
            {cycleEdges.map((d) => (
              <line key={d.key} x1={d.p.x} y1={d.p.y} x2={d.q.x} y2={d.q.y} strokeWidth={7} strokeLinecap="round" className="fig-glow-soft stroke-fig-rose" />
            ))}
          </g>
        ) : null}
        <g className="fig-fx fig-fx-blur" filter={shadowFilter(fx)}>
          {placed.map((n) => (
            <rect key={n.id} x={n.x - NODE_W / 2 + 1} y={n.y - NODE_H / 2 + (involved(n) ? 7 : 3)} width={NODE_W - 2} height={NODE_H} rx={radius(n)} className="fig-shadow" stroke="none" />
          ))}
        </g>
        {cycleEdges.length ? (
          <g className="fig-fx">
            {cycleEdges.map((d) => (
              <line key={d.key} x1={d.p.x} y1={d.p.y} x2={d.q.x} y2={d.q.y} strokeWidth={7} className="fig-trace stroke-fig-rose" />
            ))}
          </g>
        ) : null}
        {edges.map((d) => (
          <g key={d.key}>
            <title>{d.edge.label}</title>
            <line
              x1={d.p.x}
              y1={d.p.y}
              x2={d.q.x}
              y2={d.q.y}
              markerEnd={`url(#${markers[d.tone]})`}
              strokeWidth={d.cyc ? 2.5 : 1.5}
              strokeDasharray={d.edge.kind === "held" ? "5 4" : undefined}
              className={cn("transition-colors duration-300 motion-reduce:transition-none", edgeStroke[d.tone])}
            />
            <text
              x={d.lx}
              y={d.ly + LABEL_TEXT * 0.35}
              fontSize={LABEL_TEXT}
              textAnchor="middle"
              className={cn(d.cyc ? "fill-fig-rose-text" : "fill-muted-foreground")}
              paintOrder="stroke"
              stroke="hsl(var(--background))"
              strokeWidth={3}
            >
              {d.edge.kind === "waits" ? "waits for" : "held by*"}
            </text>
          </g>
        ))}
        {placed.map((n) => {
          const on = involved(n);
          const x = n.x - NODE_W / 2;
          const y = n.y - NODE_H / 2;
          const rx = radius(n);
          return (
            <g key={n.id}>
              <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={rx} className="fig-fx fill-card" stroke="none" />
              <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={rx} fill={depthFill(fx, on ? "rose" : "tier", on ? "rest" : "full")} stroke="none" className="fig-fx" />
              <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={rx} fill="none" strokeWidth={on ? 2 : 1.5} className={on ? "stroke-fig-rose" : "stroke-fig-generic"} />
              <rect x={x + 1.25} y={y + 1.25} width={NODE_W - 2.5} height={NODE_H - 2.5} rx={Math.max(0, rx - 1.25)} fill="none" stroke={rimStroke(fx)} strokeWidth={1} className="fig-fx pointer-events-none" />
              <text x={n.x} y={n.y + NODE_TEXT * 0.36} fontSize={NODE_TEXT} textAnchor="middle" fill="currentColor" className="font-mono [font-variant-ligatures:none]">
                {n.kind === "semaphore" ? `⚿ ${n.label}` : n.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="space-y-1 px-1 pt-1 text-xs text-muted-foreground">
        <span className="block">
          <span aria-hidden className="text-foreground/75">→</span> process waits for a semaphore (queued in get(), §15.3.3);{" "}
          <span aria-hidden>⇢</span> held by*: the key was taken by that process. *{HOLDER_EDGE_NOTE} (§15.3: put() takes only a count).{" "}
          <span className="text-fig-rose-text">Rose</span>: a closed cycle.
        </span>
        <span className="sr-only">Edges: {summary}.</span>
      </figcaption>
    </figure>
  );
}

export default WaitForGraph;
