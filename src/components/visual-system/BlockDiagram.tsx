"use client";

import React, { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { EDGE_STYLES, edgeLabelBox, KIT_TEXT, nodeKindTags, nodeTextLayout, PHONE_FIT_WIDTH, phoneMinWidth, placeEdgeLabels, pointAlong, portPosition, routeEdges, smallestBlockText, type NodeTextLayout, type Point } from "./diagram-layout";
import { assignedRoleWords, edgeToneOf, edgeTones, effectiveRole, roleHue, roleStyles, stateHue, stateStyles, tagChipWidth, type AssignedRole, type EdgeTone, type FigureRole } from "./figure-colours";
import { FigureDepthDefs, FigureTitleBar, glowFilter, ObjectBody, ObjectGlow, ObjectRim, ObjectShadow, shadowFilter, type DepthHue } from "./figure-depth";

export { nodeKindTags, pointAlong };

export type DiagramNodeKind =
  | "test"
  | "env"
  | "agent"
  | "sequencer"
  | "driver"
  | "monitor"
  | "scoreboard"
  | "subscriber"
  | "predictor"
  | "model"
  | "fifo"
  | "sequence"
  | "dut"
  | "interface"
  | "reg"
  | "generic";

export type NodeState = "normal" | "active" | "dim" | "error" | "ok";

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: DiagramNodeKind;
  /**
   * A text-free colour role for a node of kind "generic" (design or
   * testbench): the role's fill, stroke and corner shape, with no tag chip and
   * no change to the text or geometry; the legend lists the role's term. On a
   * node whose kind has a role it must agree with that role, except on a
   * side-overridable kind (SIDE_OVERRIDABLE_KINDS: fifo, reg), where it may
   * set the side and the node keeps its tag.
   */
  role?: AssignedRole;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Containers (env, agent) are drawn dashed with the label in the corner. */
  container?: boolean;
  state?: NodeState;
  /** Small status text in the top-right corner (e.g. "passive"). */
  badge?: string;
}

export type PortKind = "port" | "export" | "imp" | "analysis_port" | "analysis_imp";

export interface DiagramPort {
  id: string;
  nodeId: string;
  side: "left" | "right" | "top" | "bottom";
  /** Position along the side, 0..1. */
  offset: number;
  kind: PortKind;
  label?: string;
  state?: "normal" | "error" | "active";
}

export type EdgeStyle = "structural" | "data" | "causal" | "control";

export interface DiagramEdge {
  id: string;
  /** Node id or port id. */
  from: string;
  to: string;
  style: EdgeStyle;
  label?: string;
  /** Intermediate waypoints for orthogonal routing. */
  points?: [number, number][];
  state?: "normal" | "active" | "error" | "dim";
}

export interface DiagramToken {
  edgeId: string;
  /** Position along the edge, 0..1. */
  t: number;
  label: string;
  tone?: "data" | "control" | "error";
}

interface BlockDiagramProps {
  title: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  ports?: DiagramPort[];
  edges?: DiagramEdge[];
  tokens?: DiagramToken[];
  selectedId?: string;
  onSelect?: (nodeId: string) => void;
  /** Minimum rendered width before the diagram scrolls horizontally (px). */
  minWidth?: number;
  /**
   * Text floor (the MDX kit sets it): in a frame narrower than
   * KIT_FLOOR_FRAME_WIDTH (606 px: every phone, and a recap card's picture
   * cell at any viewport) the drawing keeps its smallest text at
   * PHONE_TEXT_FLOOR (11 px) and scrolls sideways instead,
   * with a thin visible scrollbar, a soft fade at the edge that has more to
   * show, and a "Scroll for the rest →" hint while it overflows (CSS decides,
   * from the first paint; see DiagramScrollFrame). In a wider frame only the
   * fade shows, while the drawing overflows.
   */
  phoneFloor?: boolean;
  /**
   * Fit each part's text to the part (the MDX kit sets it; see nodeTextLayout):
   * a label or sublabel wider than its part wraps after a space or "::", and a
   * label that meets the tag chip moves below it. Every <text> keeps its words.
   * Parts whose text fits draw exactly as without it. Off, the drawing is what
   * interactives have always drawn.
   */
  fitText?: boolean;
  /**
   * Place each edge label where its pill is clear of container borders, parts,
   * ports, other pills and other lines (the MDX kit sets it; see
   * placeEdgeLabels). Off, every label sits at the middle of its line, as
   * interactives have always drawn it.
   */
  placeLabels?: boolean;
  showLegend?: boolean;
  /**
   * With no full legend, still draw the role terms alone when some part takes
   * its colour from a `role` (no tag says it), so every colour drawn can be
   * looked up (roleKeyEntries). The MDX kit sets it; visualizers leave it off.
   */
  showRoleKey?: boolean;
  /**
   * Show the title in a strip at the top of the panel (DESIGN.md section 14).
   * The MDX kit sets it; visualizers, which sit under their own heading, leave
   * it off. The strip is hidden from assistive technology, because the drawing
   * already carries the title as its name.
   */
  showTitle?: boolean;
  /**
   * The focal part (DESIGN.md section 14): the id of the one part the figure
   * is about, named by its author. It takes its hue at full strength, a
   * heavier outline, a deeper shadow and a glow; it keeps its own colour and
   * never takes a state colour. With none, a part in a state (or the selected
   * part) is the focus, and failing that the data lines lead. The kit does not
   * guess: a rule such as "where the most lines arrive" picks hubs, not the
   * part the caption is about. An id that names no leaf part is ignored here
   * (the grid layout reports it).
   */
  focusId?: string | null;
  /**
   * Accessible role of the SVG. "img" (static pictures: the MDX kit) names it
   * with <title> and describes it with <desc>; "group" (the default, for
   * visualizers with live state or selectable nodes) uses aria-label and keeps
   * its children in the accessibility tree.
   */
  role?: "img" | "group";
  /** Text equivalent rendered as <desc> when role is "img". */
  description?: string;
  /** Spread edge ends that share a node side along that side (see routeEdges). */
  spreadAnchors?: boolean;
  className?: string;
}

/** Legend entries in display order: node roles, TLM endpoint symbols, then line styles. */
const PORT_LEGEND: { kinds: PortKind[]; glyph: PortKind; text: string }[] = [
  { kinds: ["port"], glyph: "port", text: "port" },
  { kinds: ["export"], glyph: "export", text: "export" },
  { kinds: ["imp", "analysis_imp"], glyph: "imp", text: "imp" },
  { kinds: ["analysis_port"], glyph: "analysis_port", text: "analysis port" },
];
const EDGE_LEGEND: { style: EdgeStyle; text: string }[] = [
  { style: "data", text: "data flow" },
  { style: "control", text: "control" },
  { style: "causal", text: "causal / call order" },
  { style: "structural", text: "connection (no direction)" },
];
const ROLE_ORDER: FigureRole[] = ["design", "testbench", "interface", "register"];

export type LegendEntry =
  | { type: "role"; role: FigureRole; text: string }
  | { type: "port"; kind: PortKind; text: string }
  /** `tones`: the colours this line style takes in the figure (control can be amber, neutral or both). */
  | { type: "edge"; style: EdgeStyle; text: string; tones: EdgeTone[] };

type LegendNode = Pick<DiagramNode, "kind"> & Partial<Pick<DiagramNode, "id" | "role" | "state">>;
type LegendPort = Pick<DiagramPort, "kind"> & Partial<Pick<DiagramPort, "id" | "nodeId">>;
type LegendEdge = Pick<DiagramEdge, "style"> & Partial<Pick<DiagramEdge, "from" | "to">>;

/**
 * Whether an edge touches a testbench node at either end (an end is a node id
 * or a port id). An edge whose ends are unknown counts as touching one, so
 * control keeps its testbench amber when nothing says otherwise.
 */
export function edgeTouchesTestbench(edge: Partial<Pick<DiagramEdge, "from" | "to">>, nodes: LegendNode[], ports: LegendPort[]): boolean {
  if (edge.from === undefined || edge.to === undefined) return true;
  const nodeOf = (ref: string) => {
    const node = nodes.find((n) => n.id === ref);
    if (node) return node;
    const port = ports.find((p) => p.id === ref);
    return port ? nodes.find((n) => n.id === port.nodeId) : undefined;
  };
  return [edge.from, edge.to].some((ref) => {
    const node = nodeOf(ref);
    return effectiveRole(node?.kind, node?.role) === "testbench";
  });
}

/**
 * The legend lists only the roles, port symbols and line styles the diagram
 * actually draws; each entry is drawn with its colour and shape beside it.
 */
export function legendEntries(ports: LegendPort[], edges: LegendEdge[], nodes: LegendNode[] = []): LegendEntry[] {
  // Every colour in use has its term: a role term is listed when any part is
  // drawn in that role, whether from its kind or from a `role`. A part whose
  // side was overridden counts under the role it is drawn in only. The terms
  // are plain words true of every part they cover ("design", not "design
  // (DUT)": a dut node already says DUT on its tag). DESIGN.md section 13.
  // A node in a state (active, error, ok, dim) is drawn in the state's look,
  // not its role's, so it adds no role term.
  const roles = new Set(nodes.filter(drawnInRole).map((n) => effectiveRole(n.kind, n.role)));
  const kinds = new Set(ports.map((p) => p.kind));
  const tonesOf = (style: EdgeStyle): EdgeTone[] => {
    const tones = edges.filter((e) => e.style === style).map((e) => edgeToneOf(style, "normal", edgeTouchesTestbench(e, nodes, ports)));
    return [...new Set(tones)];
  };
  return [
    ...ROLE_ORDER.filter((role) => roles.has(role)).map((role) => ({ type: "role" as const, role, text: roleStyles[role].legend ?? role })),
    ...PORT_LEGEND.filter((item) => item.kinds.some((k) => kinds.has(k))).map((item) => ({ type: "port" as const, kind: item.glyph, text: item.text })),
    ...EDGE_LEGEND.map((item) => ({ type: "edge" as const, style: item.style, text: item.text, tones: tonesOf(item.style) })).filter((item) => item.tones.length > 0),
  ];
}

/** Whether a node is drawn in its role's colour: a state (active, error, ok, dim) wins over the role. */
function drawnInRole(node: LegendNode): boolean {
  return (node.state ?? "normal") === "normal";
}

/**
 * The role terms alone, for a figure that shows no full legend (legend off, or
 * no lines or ports): listed only when some part drawn in its role takes that
 * colour from a `role` rather than from a tag (a generic part with a role, or
 * a side-overridable kind moved to the other side), so that colour can still
 * be looked up. Tagged parts alone need no key: their tag names them. When
 * the key shows, it lists every role colour drawn, as the full legend does.
 */
export function roleKeyEntries(nodes: LegendNode[]): LegendEntry[] {
  const roleColoured = nodes.some((n) => drawnInRole(n) && assignedRoleWords(n.kind, n.role) !== null);
  return roleColoured ? legendEntries([], [], nodes) : [];
}

/** A row of legend entries, each term with its colour and shape drawn beside it. */
export function DiagramLegend({ entries, as: Tag = "figcaption", className }: { entries: LegendEntry[]; as?: "figcaption" | "div"; className?: string }) {
  if (!entries.length) return null;
  return (
    <Tag className={cn("flex flex-wrap gap-x-2 gap-y-1.5 text-xs leading-5 text-muted-foreground", className)} data-testid="diagram-legend">
      {entries.map((entry) => (
        <span key={`${entry.type}-${entry.text}`} className="fig-chip">
          <LegendSwatch entry={entry} />
          <span>{entry.text}</span>
        </span>
      ))}
    </Tag>
  );
}

/** The legend's terms, in order. */
export function legendItems(ports: LegendPort[], edges: LegendEdge[], nodes: LegendNode[] = []): string[] {
  return legendEntries(ports, edges, nodes).map((entry) => entry.text);
}

/** The step number of a label that starts "N. " (a numbered step), or null. */
export function stepNumberOf(label: string): string | null {
  return /^(\d+)\.\s/.exec(label)?.[1] ?? null;
}

/**
 * A numbered label ("1. drive") drawn with its number on a filled badge. The
 * text stays exactly as written, so its width and the layout tests do not
 * change: the digits take the badge's contrast colour and the "." is
 * transparent. The badge is placed from the 0.6 em mono advance of the label's
 * font (`charW`), for text anchored at its middle (`cx`).
 */
export function StepLabelBadge({ label, cx, baseline, charW, height, className }: { label: string; cx: number; baseline: number; charW: number; height: number; className: string }) {
  const step = stepNumberOf(label);
  if (!step) return null;
  const startX = cx - (label.length * charW) / 2;
  const w = Math.max(height, step.length * charW + 7);
  const centre = startX + (step.length * charW) / 2;
  return <rect data-step-badge={step} x={centre - w / 2} y={baseline - height + 3.5} width={w} height={height} rx={height / 2} className={className} />;
}

function StepLabelText({ label, digitsClass }: { label: string; digitsClass: string }) {
  const step = stepNumberOf(label);
  if (!step) return <>{label}</>;
  return (
    <>
      <tspan className={digitsClass}>{step}</tspan>
      <tspan fillOpacity={0}>.</tspan>
      {label.slice(step.length + 1)}
    </>
  );
}

/**
 * The lines of a re-placed label or sublabel (nodeTextLayout), one positioned
 * tspan each, at the line's own x (lines.xs). The lines keep their own
 * characters (a break's space stays at the end of the earlier line), so the
 * <text> reads exactly as the one-line text.
 */
function FittedLines({ lines, first }: { lines: { lines: string[]; baselines: number[]; xs: number[] }; first?: (line: string) => React.ReactNode }) {
  return (
    <>
      {lines.lines.map((line, i) => (
        <tspan key={i} x={lines.xs[i]} y={lines.baselines[i]}>
          {i === 0 && first ? first(line) : line}
        </tspan>
      ))}
    </>
  );
}

/** The colour and shape drawn beside a legend term (decorative: the term is the text). */
function LegendSwatch({ entry }: { entry: LegendEntry }) {
  if (entry.type === "role") {
    return <span aria-hidden className={cn("inline-block h-3 w-4 shrink-0 border-[1.5px]", roleStyles[entry.role].swatch)} />;
  }
  if (entry.type === "port") {
    return (
      <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="shrink-0">
        <PortGlyph port={{ id: "legend", nodeId: "legend", side: "left", offset: 0, kind: entry.kind }} at={[7, 7]} />
      </svg>
    );
  }
  const style = EDGE_STYLES[entry.style];
  return (
    <>
      {entry.tones.map((key) => {
        const tone = edgeTones[key];
        return (
          <svg key={key} aria-hidden width="30" height="10" viewBox="0 0 30 10" className="shrink-0" fill="none" data-legend-tone={key}>
            <path d="M1,5 H26" className={tone.stroke} strokeWidth={Math.max(1.5, style.width)} strokeDasharray={style.dash} />
            {style.marker === "filled" ? <path d="M22,1.5 L29,5 L22,8.5 Z" className={cn("fig-solid", tone.marker)} /> : null}
            {style.marker === "open" ? <path d="M23,1.5 L28.5,5 L23,8.5" className={tone.markerStroke} strokeWidth={1.5} /> : null}
          </svg>
        );
      })}
    </>
  );
}

/** The words under a kit drawing that scrolls sideways (DESIGN.md section 14). */
export const SCROLL_HINT_TEXT = "Scroll for the rest →";

/**
 * How far (px, as a CSS length) the drawing overflows its phone-floor frame,
 * minus the 1 px the measurement forgives. Inside the frame's wrapper, `100%`
 * (a padding or a width) is the frame's width, the drawing is
 * --kit-phone-min-w wide while the frame is narrower than
 * KIT_FLOOR_FRAME_WIDTH, and the stage adds its side padding
 * (--kit-stage-px), so this is above zero exactly when the frame scrolls.
 */
const PHONE_OVERFLOW = "(var(--kit-phone-min-w) + var(--kit-stage-px) - 100% - 1px)";
/** A length that is 0 while the drawing fits and `max` once it overflows by more than 1 px. */
export const whenPhoneOverflows = (max: string) => `clamp(0px, calc(${PHONE_OVERFLOW} * 1000), ${max})`;

/** Where the reader is in a frame that scrolls: at its start, at its end, or between. */
export function scrollEdges(el: { scrollLeft: number; scrollWidth: number; clientWidth: number }): { atStart: boolean; atEnd: boolean } {
  const max = el.scrollWidth - el.clientWidth;
  return { atStart: el.scrollLeft <= 1, atEnd: max > 1 && el.scrollLeft >= max - 1 };
}

/**
 * Horizontal scroll frame for a diagram that may be wider than the screen.
 * While its content overflows it is a named, focusable region, so keyboard
 * users can scroll it with the arrow keys. Before the first measurement (and
 * without ResizeObserver) it trusts `initiallyScrolls`.
 *
 * `phoneFloor` (the MDX kit; give it `phoneMinWidth`, the drawing's width in
 * a frame narrower than KIT_FLOOR_FRAME_WIDTH, 606 px): the frame is marked
 * `data-phone-floor`, shows a thin scrollbar in the theme's colours, and sits
 * in a wrapper that is the size container `kit-frame`. The Tailwind variants
 * `kit-narrow` and `kit-wide` read the wrapper's width, so the floor goes by
 * the room the drawing has and not by the viewport. An inline-size container
 * gives no width to its parent, so the wrapper must be a block child of a
 * block that has a width of its own, never of a shrink-to-fit box. In a narrow
 * frame, and only while the drawing overflows, the wrapper adds two cues:
 * - a soft fade at the right edge while more of the drawing lies to the right
 *   (and one at the left edge once the reader has scrolled away from the
 *   start), so the first screen of a tall figure says it goes on;
 * - a one-line hint under the drawing.
 * CSS decides whether they show (the frame's width against
 * --kit-phone-min-w), so the server render already holds the hint's line and
 * nothing below the figure moves after load. At the scrolled end the hint and
 * the right fade turn transparent; the hint keeps its height. The cues are
 * hidden from assistive technology (the region's name already says
 * "Scrollable diagram") and from print, and take no pointer events. In a
 * frame of 606 px or more the hint is never shown, and the fades show once it
 * has been measured and overflows: a wide drawing scrolls there too, and a system
 * that hides its scrollbars gives no other sign of it. Without `phoneFloor`
 * the frame is the bare scroll div.
 */
export function DiagramScrollFrame({
  label,
  initiallyScrolls,
  phoneFloor = false,
  phoneMinWidth,
  className,
  children,
}: {
  label: string;
  initiallyScrolls: boolean;
  phoneFloor?: boolean;
  phoneMinWidth?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(initiallyScrolls);
  // Known only after a measurement: `initiallyScrolls` is a guess for phones and would flash a fade on a wide screen.
  const [overflows, setOverflows] = useState(false);
  // The server and the first client render assume the start: nothing to the left, more to the right.
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const updateEdges = () => {
      if (!phoneFloor) return;
      const next = scrollEdges(el);
      setEdges((prev) => (prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next));
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateEdges();
      });
    };
    if (phoneFloor) el.addEventListener("scroll", onScroll, { passive: true });
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      const update = () => {
        const over = el.scrollWidth > el.clientWidth + 1;
        setScrolls(over);
        setOverflows(over);
        updateEdges();
      };
      update();
      observer = new ResizeObserver(update);
      observer.observe(el);
    }
    return () => {
      observer?.disconnect();
      if (phoneFloor) el.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [phoneFloor]);
  const scroller = (
    <div
      ref={ref}
      className={cn(
        "overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        phoneFloor && "[scrollbar-width:thin] [scrollbar-color:hsl(var(--muted-foreground))_hsl(var(--border))]",
        className,
      )}
      data-diagram-scroll={scrolls ? "true" : undefined}
      data-phone-floor={phoneFloor ? "" : undefined}
      {...(scrolls ? { role: "region", tabIndex: 0, "aria-label": `Scrollable diagram: ${label}` } : {})}
    >
      {children}
    </div>
  );
  if (!phoneFloor) return scroller;
  const fade = cn("pointer-events-none absolute inset-y-0.5 from-card to-card/0 print:hidden motion-safe:transition-opacity motion-safe:duration-200", !overflows && "kit-wide:hidden");
  return (
    // --kit-stage-px is the stage's side padding under a title strip (.fig-stage in globals.css): 0.5rem a side, 0.25rem in a viewport below 480 px. Both go by the viewport.
    <div
      className="relative [container-name:kit-frame] [container-type:inline-size] [--kit-stage-px:1rem] max-[479px]:[--kit-stage-px:0.5rem]"
      style={phoneMinWidth ? ({ "--kit-phone-min-w": `${phoneMinWidth}px` } as React.CSSProperties) : undefined}
      data-scroll-cue=""
      data-scroll-start={edges.atStart ? "" : undefined}
      data-scroll-end={edges.atEnd ? "" : undefined}
    >
      <div className="relative">
        {scroller}
        {/* 2 px in from the frame's edge, so the focus ring (an outline 2 px inside the frame) stays whole. */}
        <span aria-hidden className={cn(fade, "left-0.5 w-6 bg-gradient-to-r", edges.atStart ? "opacity-0" : "opacity-100")} style={{ maxWidth: whenPhoneOverflows("1.5rem") }} data-scroll-fade="left" />
        <span aria-hidden className={cn(fade, "right-0.5 w-6 bg-gradient-to-l", edges.atEnd ? "opacity-0" : "opacity-100")} style={{ maxWidth: whenPhoneOverflows("1.5rem") }} data-scroll-fade="right" />
      </div>
      {/* The line's height is reserved from the first paint when the drawing overflows (a padding, so 100% is the frame's width) and is 0 when it fits. */}
      <div aria-hidden className="relative h-0 overflow-hidden kit-wide:hidden print:hidden" style={{ paddingTop: whenPhoneOverflows("1.75rem") }} data-scroll-hint="">
        <p className={cn("absolute inset-x-0 top-0 px-3.5 pb-2 text-xs max-[479px]:px-2.5 leading-5 text-muted-foreground motion-safe:transition-opacity motion-safe:duration-200", edges.atEnd ? "opacity-0" : "opacity-100")}>
          {SCROLL_HINT_TEXT}
        </p>
      </div>
    </div>
  );
}

/**
 * Baseline of a port's label; every label is written inside the port's own box.
 * On a container's left or right side a line usually reaches the port from
 * inside (mon.ap to agt.ap), along the label's row, so the label is lifted
 * above that wire (baseline 6 above the port). A part's lines arrive from
 * outside, so its side labels stay level with the port, clear of the part's
 * own label and sublabel. Top and bottom labels sit below or above the glyph.
 */
export function portLabelBaseline(side: DiagramPort["side"], at: Point, onContainer = false): number {
  if (side === "top") return at[1] + 16;
  if (side === "bottom") return at[1] - 9;
  return onContainer ? at[1] - 6 : at[1] + 3;
}

function PortGlyph({ port, at }: { port: DiagramPort; at: Point }) {
  const [x, y] = at;
  const cls = cn(
    "stroke-[1.5]",
    port.state === "error" ? "stroke-fig-rose" : port.state === "active" ? "stroke-fig-cyan" : "stroke-foreground/80",
  );
  const solid = port.state === "error" ? "fill-fig-rose" : port.state === "active" ? "fill-fig-cyan" : "fill-foreground/80";
  switch (port.kind) {
    case "port":
      return <rect x={x - 5} y={y - 5} width={10} height={10} rx={1.5} className={cn(cls, "fill-card")} />;
    case "export":
      return <circle cx={x} cy={y} r={5.5} className={cn(cls, "fill-card")} />;
    case "imp":
    case "analysis_imp":
      return <circle cx={x} cy={y} r={5.5} className={cn(cls, solid, "fig-solid")} />;
    case "analysis_port":
      return <path d={`M${x},${y - 6} L${x + 6},${y} L${x},${y + 6} L${x - 6},${y} Z`} className={cn(cls, "fill-card")} />;
  }
}

const MARKER_TONES = Object.keys(edgeTones) as EdgeTone[];

/** Advance of one character of a node label (11.5 px JetBrains Mono, 0.6 em) and of an edge label (10 px). */
const NODE_CHAR_W = KIT_TEXT.block.label * 0.6;
const EDGE_CHAR_W = KIT_TEXT.block.edge * 0.6;

/**
 * A ✓ or ✕ on a small disc at the node's top-right corner, so ok and error
 * differ by shape as well as colour (emerald and rose are close under
 * deuteranopia). Kept inside the drawing.
 */
function StateMark({ node, state, width, height }: { node: DiagramNode; state: "ok" | "error"; width: number; height: number }) {
  const r = 6.5;
  const cx = Math.min(node.x + node.w, width - r - 1);
  const cy = Math.max(node.y, r + 1);
  const glyph = state === "ok" ? `M${cx - 3},${cy + 0.2} L${cx - 0.8},${cy + 2.6} L${cx + 3.2},${cy - 2.6}` : `M${cx - 2.4},${cy - 2.4} L${cx + 2.4},${cy + 2.4} M${cx + 2.4},${cy - 2.4} L${cx - 2.4},${cy + 2.4}`;
  return (
    <g aria-hidden data-state-mark={state}>
      <circle cx={cx} cy={cy} r={r} className={cn("fig-solid", state === "ok" ? "fill-fig-emerald" : "fill-fig-rose")} />
      <path d={glyph} fill="none" className="stroke-card" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** One filled and one open arrowhead per edge colour, so each arrowhead takes its line's colour. */
export function EdgeMarkers({ id }: { id: string }) {
  return (
    <>
      {MARKER_TONES.map((tone) => (
        <React.Fragment key={tone}>
          <marker id={`${id}-filled-${tone}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" className={cn("fig-solid", edgeTones[tone].marker)} />
          </marker>
          <marker id={`${id}-open-${tone}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1,1 L9,5 L1,9" fill="none" className={edgeTones[tone].markerStroke} strokeWidth="1.6" />
          </marker>
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * Component/transaction diagram used by UVM and architecture visuals. Node
 * roles carry text tags (DRV, MON…) on a chip in the role colour (DESIGN.md
 * section 13): design violet and square, testbench amber and rounded, interface
 * indigo, register model teal, and nodes with no role a neutral tint of the
 * lesson's tier. States (active, error, ok, dim) win over the role colour. TLM
 * endpoints use the conventional UVM symbols (port ■, export ○, imp ●,
 * analysis port ◆), and each edge style has its own colour and dash.
 */
export function BlockDiagram({
  title,
  width,
  height,
  nodes,
  ports = [],
  edges = [],
  tokens = [],
  selectedId,
  onSelect,
  minWidth = 320,
  phoneFloor = false,
  fitText = false,
  placeLabels = false,
  showLegend = false,
  showRoleKey = false,
  showTitle = false,
  focusId = null,
  role = "group",
  description,
  spreadAnchors = false,
  className,
}: BlockDiagramProps) {
  const id = useId();
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const routes = routeEdges(nodes, ports, edges, { spreadAnchors });
  const labelAt = placeLabels ? placeEdgeLabels(nodes, ports, edges, routes) : null;
  const legend = showLegend ? legendEntries(ports, edges, nodes) : showRoleKey ? roleKeyEntries(nodes) : [];

  // A container inside another container draws no fill, so nested tints (TEST, ENV, AGT) do not stack.
  const nestedContainers = new Set(
    nodes
      .filter((c) => c.container && nodes.some((d) => d !== c && d.container && d.x <= c.x && d.y <= c.y && d.x + d.w >= c.x + c.w && d.y + d.h >= c.y + c.h))
      .map((c) => c.id),
  );
  const ordered = [...nodes].sort((a, b) => Number(Boolean(b.container)) - Number(Boolean(a.container)));
  // Depth (DESIGN.md section 14): which hue each part is lit in, which part is the focus, which parts rise.
  const focalId = nodes.some((n) => n.id === focusId && !n.container && (n.state ?? "normal") === "normal") ? focusId : null;
  const hueOf = (node: DiagramNode): DepthHue | null => {
    const state = node.state ?? "normal";
    if (state === "dim") return null;
    return state === "normal" ? roleHue[effectiveRole(node.kind, node.role)] : stateHue[state];
  };
  const radiusOf = (node: DiagramNode) => {
    const look = roleStyles[effectiveRole(node.kind, node.role)];
    return node.container ? look.containerRadius : look.radius;
  };
  const raised = (node: DiagramNode) => node.id === focalId || node.id === selectedId || node.state === "active" || node.state === "error";
  const leaves = ordered.filter((n) => !n.container);
  const lit = leaves.filter((n) => hueOf(n) !== null);
  const glowing = lit.filter((n) => n.id === focalId || (n.state !== undefined && n.state !== "normal"));
  // Strength follows hierarchy: the focal part, a part in a state and the selected part take their hue whole; the rest keep 40% of it.
  const levelOf = (node: DiagramNode) => (node.id === focalId || node.id === selectedId || (node.state !== undefined && node.state !== "normal") ? "full" : "rest");
  // A line that carries data, and any line in a state, is a lit trace: a soft band in its colour under it.
  const litEdge = (edge: DiagramEdge) => edge.state !== "dim" && (edge.style === "data" || edge.state === "active" || edge.state === "error");
  const a11y =
    role === "img"
      ? { role: "img", "aria-labelledby": `${id}-title`, "aria-describedby": description ? `${id}-desc` : undefined }
      : { role: "group", "aria-label": title };

  const phoneMinW = phoneFloor ? phoneMinWidth(width, smallestBlockText(nodes, ports, edges, tokens), minWidth) : undefined;

  return (
    <figure className={cn("glass-liquid fig-panel", className)} data-figure-kit="block">
      {showTitle ? <FigureTitleBar title={title} /> : null}
      <DiagramScrollFrame label={title} initiallyScrolls={minWidth > PHONE_FIT_WIDTH} phoneFloor={phoneFloor} phoneMinWidth={phoneMinW} className="fig-stage">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={phoneMinW !== undefined ? ({ minWidth, "--kit-phone-min-w": `${phoneMinW}px` } as React.CSSProperties) : { minWidth }}
          className={cn("block h-auto w-full", phoneFloor && "kit-narrow:!min-w-[var(--kit-phone-min-w)]")}
          {...a11y}
        >
          {role === "img" ? <title id={`${id}-title`}>{title}</title> : null}
          {role === "img" && description ? <desc id={`${id}-desc`}>{description}</desc> : null}
          <defs>
            <EdgeMarkers id={id} />
            <FigureDepthDefs id={id} hues={lit.map((n) => hueOf(n) as DepthHue)} width={width} height={height} />
          </defs>

          {/* Containers sit lower than what they hold: a well under each one. */}
          <g aria-hidden className="fig-fx">
            {ordered
              .filter((n) => n.container && n.state !== "dim")
              .map((n) => (
                <rect key={n.id} x={n.x} y={n.y} width={n.w} height={n.h} rx={radiusOf(n)} className="fig-well" stroke="none" />
              ))}
          </g>
          {/* One blurred pass for every shadow, one for every glow. */}
          <g aria-hidden className="fig-fx fig-fx-blur" filter={shadowFilter(id)}>
            {lit.map((n) => (
              <ObjectShadow key={n.id} x={n.x} y={n.y} w={n.w} h={n.h} rx={radiusOf(n)} rise={raised(n) ? 7 : 3} />
            ))}
          </g>
          <g aria-hidden className="fig-fx fig-fx-blur" filter={glowFilter(id)}>
            {glowing.map((n) => (
              <ObjectGlow key={n.id} hue={hueOf(n) as DepthHue} x={n.x} y={n.y} w={n.w} h={n.h} rx={radiusOf(n)} soft={n.state === "ok"} />
            ))}
          </g>
          {/* The bands of the lit traces lie under the parts, so a band ends at a part's edge and never shows on its outline or fill. */}
          <g aria-hidden className="fig-fx">
            {edges.map((edge, i) =>
              litEdge(edge) ? (
                <path
                  key={edge.id}
                  d={`M${routes[i].map((p) => p.join(",")).join(" L")}`}
                  className={cn("fig-trace", edgeTones[edgeToneOf(edge.style, edge.state, edgeTouchesTestbench(edge, nodes, ports))].stroke)}
                  strokeWidth={7}
                />
              ) : null,
            )}
          </g>

          {ordered.map((node) => {
            const state = node.state ?? "normal";
            const selectable = Boolean(onSelect) && !node.container;
            const tag = nodeKindTags[node.kind];
            const nodeRole = effectiveRole(node.kind, node.role);
            const look = roleStyles[nodeRole];
            // A role given without a tag is said in words, so it is never carried by colour alone.
            const roleSaid = assignedRoleWords(node.kind, node.role);
            const stateLook = state === "normal" ? null : stateStyles[state];
            const radius = node.container ? look.containerRadius : look.radius;
            const selected = selectedId === node.id;
            const strong = state === "active" || state === "error";
            const hue = node.container ? null : hueOf(node);
            // Re-placed text only (a part whose text fits keeps its old single <text>).
            const fitted: NodeTextLayout | null = fitText && !node.container ? nodeTextLayout(node) : null;
            const fit = fitted?.moved ? fitted : null;
            const body = (
              <>
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx={radius}
                  className={stateLook ? stateLook.box : node.container ? (nestedContainers.has(node.id) ? look.containerNested : look.container) : look.box}
                  strokeWidth={strong ? 2.2 : node.id === focalId ? 2.5 : 1.5}
                  strokeDasharray={node.container ? "6 4" : undefined}
                />
                {node.container ? (
                  <>
                    {tag ? <rect x={node.x + 6} y={node.y + 5} width={tagChipWidth(tag, KIT_TEXT.block.containerTag)} height={14} rx={3} className={stateLook?.chip ?? look.chip} /> : null}
                    <text x={node.x + 10} y={node.y + 16} className="fill-muted-foreground text-[11px] font-semibold">
                      {tag ? (
                        <>
                          <tspan className={cn("font-mono text-[9.5px] [font-variant-ligatures:none]", stateLook?.tagText ?? look.tagText)}>{tag}</tspan>
                          <tspan dx={4}>{" · "}</tspan>
                        </>
                      ) : null}
                      {node.label}
                    </text>
                  </>
                ) : (
                  <>
                    {tag ? (
                      <>
                        <rect x={node.x + 4} y={node.y + 5} width={tagChipWidth(tag)} height={12} rx={3} className={stateLook?.chip ?? look.chip} />
                        <text x={node.x + 8} y={node.y + 14} className={cn("font-mono text-[9px] font-semibold [font-variant-ligatures:none]", stateLook?.tagText ?? look.tagText)}>
                          {tag}
                        </text>
                      </>
                    ) : null}
                    <StepLabelBadge
                      label={fit ? fit.label.lines[0] : node.label}
                      cx={fit ? fit.label.xs[0] : node.x + node.w / 2}
                      baseline={fit ? fit.label.baselines[0] : node.y + node.h / 2 + (node.sublabel ? -2 : 4)}
                      charW={NODE_CHAR_W}
                      height={15}
                      className="fill-foreground/80"
                    />
                    <text
                      x={node.x + node.w / 2}
                      y={fit ? fit.label.baselines[0] : node.y + node.h / 2 + (node.sublabel ? -2 : 4)}
                      textAnchor="middle"
                      className="fill-foreground font-mono text-[11.5px] font-semibold [font-variant-ligatures:none]"
                    >
                      {fit ? <FittedLines lines={fit.label} first={(line) => <StepLabelText label={line} digitsClass="fill-background" />} /> : <StepLabelText label={node.label} digitsClass="fill-background" />}
                    </text>
                    {node.sublabel ? (
                      <text x={node.x + node.w / 2} y={fit?.sublabel ? fit.sublabel.baselines[0] : node.y + node.h / 2 + 13} textAnchor="middle" className="fill-foreground/80 text-[9.5px]">
                        {fit?.sublabel ? <FittedLines lines={fit.sublabel} /> : node.sublabel}
                      </text>
                    ) : null}
                  </>
                )}
                {node.badge ? (
                  <text x={node.x + node.w - 8} y={node.y + 14} textAnchor="end" className="fill-fig-amber-text text-[9px] font-bold">
                    {node.badge}
                  </text>
                ) : null}
                {hue ? <ObjectRim id={id} x={node.x} y={node.y} w={node.w} h={node.h} rx={radius} /> : null}
                {state === "ok" || state === "error" ? <StateMark node={node} state={state} width={width} height={height} /> : null}
                {selectable || selected ? (
                  <>
                    {/* A neutral ring with a card-coloured gap inside it, so it never reads as a state colour. */}
                    <rect
                      x={node.x - 2}
                      y={node.y - 2}
                      width={node.w + 4}
                      height={node.h + 4}
                      rx={radius + 2}
                      className={cn("fig-ring fig-ring-gap pointer-events-none fill-none stroke-card", selected ? "opacity-100" : "opacity-0")}
                      strokeWidth={2}
                    />
                    <rect
                      x={node.x - 4}
                      y={node.y - 4}
                      width={node.w + 8}
                      height={node.h + 8}
                      rx={radius + 4}
                      className={cn("fig-ring pointer-events-none fill-none stroke-foreground", selected ? "opacity-100" : "opacity-0")}
                      strokeWidth={2}
                    />
                  </>
                ) : null}
              </>
            );
            const under = hue ? <ObjectBody id={id} hue={hue} x={node.x} y={node.y} w={node.w} h={node.h} rx={radius} level={levelOf(node)} /> : null;
            const focus = node.id === focalId ? "" : undefined;
            if (!selectable)
              return (
                <React.Fragment key={node.id}>
                  {under}
                  <g data-fig-role={nodeRole} data-fig-focus={focus}>{body}</g>
                </React.Fragment>
              );
            return (
              <React.Fragment key={node.id}>
              {under}
              <g
                data-fig-role={nodeRole}
                data-fig-focus={focus}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`${tag ? `${tag} ` : ""}${node.label}${roleSaid ? `, ${roleSaid}` : ""}${node.sublabel ? `, ${node.sublabel}` : ""}${node.badge ? `, ${node.badge}` : ""}${state !== "normal" ? `, ${state}` : ""}`}
                onClick={() => onSelect?.(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect?.(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none [&:focus-visible>.fig-ring]:opacity-100"
              >
                {body}
              </g>
              </React.Fragment>
            );
          })}

          {edges.map((edge, i) => {
            const pts = routes[i];
            const style = EDGE_STYLES[edge.style];
            const mid = labelAt?.[i] ?? pointAlong(pts, 0.5);
            const labelBox = edge.label ? edgeLabelBox(edge.label, mid) : null;
            const toneKey = edgeToneOf(edge.style, edge.state, edgeTouchesTestbench(edge, nodes, ports));
            const tone = edgeTones[toneKey];
            // Plain connections are drawn at 1.5 px; styles with an arrowhead keep the width the geometry measures.
            const baseWidth = style.marker ? style.width : Math.max(1.5, style.width);
            return (
              <g key={edge.id}>
                <polyline
                  points={pts.map((p) => p.join(",")).join(" ")}
                  fill="none"
                  className={tone.stroke}
                  strokeWidth={edge.state === "active" ? baseWidth + 0.8 : baseWidth}
                  strokeDasharray={style.dash}
                  strokeLinejoin="round"
                  markerEnd={style.marker ? `url(#${id}-${style.marker}-${toneKey})` : undefined}
                />
                {labelBox ? (
                  <g>
                    <rect x={labelBox.x} y={labelBox.y} width={labelBox.w} height={labelBox.h} rx={5} className="fill-card" />
                    <rect x={labelBox.x} y={labelBox.y} width={labelBox.w} height={labelBox.h} rx={5} className={cn(tone.chip, tone.chipEdge)} strokeWidth={1} />
                    <StepLabelBadge label={edge.label ?? ""} cx={mid[0]} baseline={mid[1] + 3} charW={EDGE_CHAR_W} height={12} className={tone.text} />
                    <text x={mid[0]} y={mid[1] + 3} textAnchor="middle" className={cn("font-mono text-[10px] [font-variant-ligatures:none]", tone.text)}>
                      <StepLabelText label={edge.label ?? ""} digitsClass="fill-card font-semibold" />
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}

          {ports.map((port) => {
            const node = nodeById.get(port.nodeId);
            if (!node) return null;
            const at = portPosition(port, node);
            const labelX = port.side === "left" ? at[0] + 9 : port.side === "right" ? at[0] - 9 : at[0];
            const labelY = portLabelBaseline(port.side, at, Boolean(node.container));
            const anchor = port.side === "left" ? "start" : port.side === "right" ? "end" : "middle";
            return (
              <g key={port.id}>
                <PortGlyph port={port} at={at} />
                {/* The primary colour at 80%, as the sublabel is: a port label often lies on a lit part, where the secondary colour falls under 4.5:1. */}
                {port.label ? (
                  <text x={labelX} y={labelY} textAnchor={anchor} className="fill-foreground/80 font-mono text-[9px]">
                    {port.label}
                  </text>
                ) : null}
              </g>
            );
          })}

          {tokens.map((token, i) => {
            const index = edges.findIndex((e) => e.id === token.edgeId);
            if (index < 0) return null;
            const edge = edges[index];
            const [x, y] = pointAlong(routes[index], token.t);
            const tone = token.tone ?? "data";
            return (
              <g key={`tok-${i}`} aria-label={`${token.label} on ${edge.label ?? edge.id}`}>
                <rect
                  x={x - token.label.length * 3.2 - 6}
                  y={y - 10}
                  width={token.label.length * 6.4 + 12}
                  height={20}
                  rx={10}
                  className={cn(
                    tone === "error" ? "fill-rose-500 stroke-rose-300" : tone === "control" ? "fill-amber-400 stroke-amber-200" : "fill-cyan-500 stroke-cyan-200",
                  )}
                  strokeWidth={1}
                />
                <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-950 font-mono text-[10px] font-bold [font-variant-ligatures:none]">
                  {token.label}
                </text>
              </g>
            );
          })}
        </svg>
      </DiagramScrollFrame>
      <DiagramLegend entries={legend} className="fig-legend" />
    </figure>
  );
}
