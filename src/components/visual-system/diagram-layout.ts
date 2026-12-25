/**
 * Pure layout for the MDX diagram kit. Lesson authors describe diagrams as
 * data (grid cells, ordered messages); these functions turn that data into the
 * geometry the SVG primitives draw, and report problems instead of drawing
 * something silently wrong. No React.
 *
 * Two kinds of report:
 * - `problems`: data errors (unknown ids, overlapping cells). Always shown on
 *   the page as a "Diagram data error" notice.
 * - `warnings`: geometry that draws but reads badly (an edge label hiding its
 *   line, labels printing on top of each other or on a node). Shown on the page
 *   outside production builds and checked for every lesson by
 *   tests/lib/diagram-kit-content.test.ts.
 *
 * Node text (nodeTextLayout): a label or sublabel wider than its part wraps
 * after a space or "::", and a label that meets the part's tag chip moves below
 * it; every <text> keeps its exact words. BlockDiagram applies it when asked
 * (`fitText`, which the MDX kit sets), so interactives draw as they always did.
 *
 * The edge geometry (anchors, polylines, label boxes) lives here so the
 * drawing (BlockDiagram) and the checks measure exactly the same thing.
 */
import type { DiagramEdge, DiagramNode, DiagramNodeKind, DiagramPort, EdgeStyle, NodeState, PortKind } from "./BlockDiagram";
import { roleProblem, tagChipWidth, type AssignedRole } from "./figure-colours";
import { textWidth, type KitFont } from "./text-metrics";

// ---------------------------------------------------------------------------
// Shared edge geometry
// ---------------------------------------------------------------------------

/** Short text tags: the non-colour cue for component role. */
export const nodeKindTags: Record<DiagramNodeKind, string> = {
  test: "TEST",
  env: "ENV",
  agent: "AGT",
  sequencer: "SQR",
  driver: "DRV",
  monitor: "MON",
  scoreboard: "SCB",
  subscriber: "SUB",
  predictor: "PRD",
  model: "REF",
  fifo: "FIFO",
  sequence: "SEQ",
  dut: "DUT",
  interface: "IF",
  reg: "REG",
  generic: "",
};

export type Point = [number, number];
export type Side = "left" | "right" | "top" | "bottom";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Line conventions: stroke width, dash pattern and arrowhead per edge style. */
export const EDGE_STYLES: Record<EdgeStyle, { dash?: string; marker?: "filled" | "open"; width: number }> = {
  structural: { width: 1.2 },
  data: { marker: "filled", width: 1.8 },
  causal: { dash: "6 4", marker: "open", width: 1.5 },
  control: { dash: "2 3", marker: "open", width: 1.5 },
};

/**
 * Length of an edge's arrowhead along the line (px). The marker is 7 stroke
 * widths long (markerWidth 7, viewBox 10) and its refX of 9 puts 90% of it
 * behind the end point.
 */
export function arrowheadLength(style: EdgeStyle): number {
  const s = EDGE_STYLES[style];
  return s.marker ? 7 * s.width * 0.9 : 0;
}

/**
 * The background chip BlockDiagram draws behind an edge label: 6.2 px per
 * character (10 px monospace) plus 4 px padding on each side, 16 px tall,
 * centred on the midpoint of the edge's polyline.
 */
export function edgeLabelBox(label: string, mid: Point): Box {
  return { x: mid[0] - label.length * 3.1 - 4, y: mid[1] - 9, w: label.length * 6.2 + 8, h: 16 };
}

export function portPosition(port: Pick<DiagramPort, "side" | "offset">, node: Box): Point {
  switch (port.side) {
    case "left":
      return [node.x, node.y + node.h * port.offset];
    case "right":
      return [node.x + node.w, node.y + node.h * port.offset];
    case "top":
      return [node.x + node.w * port.offset, node.y];
    case "bottom":
      return [node.x + node.w * port.offset, node.y + node.h];
  }
}

/** The side of `node` that faces `toward`. */
export function nodeAnchorSide(node: Box, toward: Point): Side {
  const dx = toward[0] - (node.x + node.w / 2);
  const dy = toward[1] - (node.y + node.h / 2);
  if (Math.abs(dx) * node.h > Math.abs(dy) * node.w) return dx > 0 ? "right" : "left";
  return dy > 0 ? "bottom" : "top";
}

/** Where an edge attached to a node (not a port) meets it: the centre of the side facing `toward`. */
export function nodeAnchor(node: Box, toward: Point): Point {
  return portPosition({ side: nodeAnchorSide(node, toward), offset: 0.5 }, node);
}

/** Interpolates a point at fraction t along a polyline. */
export function pointAlong(points: Point[], t: number): Point {
  const segments = points.slice(1).map((p, i) => {
    const a = points[i];
    return { a, b: p, len: Math.hypot(p[0] - a[0], p[1] - a[1]) };
  });
  const total = segments.reduce((s, seg) => s + seg.len, 0);
  if (total === 0) return points[0];
  let remaining = Math.min(Math.max(t, 0), 1) * total;
  for (const seg of segments) {
    if (remaining <= seg.len) {
      const f = seg.len === 0 ? 0 : remaining / seg.len;
      return [seg.a[0] + (seg.b[0] - seg.a[0]) * f, seg.a[1] + (seg.b[1] - seg.a[1]) * f];
    }
    remaining -= seg.len;
  }
  return points[points.length - 1];
}

export function polylineLength(points: Point[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return total;
}

/** Length of the part of a polyline that lies inside a box (Liang-Barsky clipping per segment). */
export function lengthInside(points: Point[], box: Box): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const dx = x1 - x0;
    const dy = y1 - y0;
    const p = [-dx, dx, -dy, dy];
    const q = [x0 - box.x, box.x + box.w - x0, y0 - box.y, box.y + box.h - y0];
    let t0 = 0;
    let t1 = 1;
    let inside = true;
    for (let k = 0; k < 4 && inside; k += 1) {
      if (p[k] === 0) {
        if (q[k] < 0) inside = false;
      } else {
        const r = q[k] / p[k];
        if (p[k] < 0) {
          if (r > t1) inside = false;
          else t0 = Math.max(t0, r);
        } else if (r < t0) inside = false;
        else t1 = Math.min(t1, r);
      }
    }
    if (inside && t1 > t0) total += (t1 - t0) * Math.hypot(dx, dy);
  }
  return total;
}

export interface RouteOptions {
  /**
   * Spread the ends of edges that meet the same side of a node (without a port)
   * evenly along that side, ordered by where each edge goes, instead of
   * attaching them all at the side's centre.
   */
  spreadAnchors?: boolean;
}

/**
 * The polyline BlockDiagram draws for each edge, in `edges` order. A port end
 * starts on its port; a node end starts at the centre of the side facing the
 * edge's first (or last) bend point, or the other end's centre.
 */
export function routeEdges(nodes: DiagramNode[], ports: DiagramPort[], edges: DiagramEdge[], options: RouteOptions = {}): Point[][] {
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const portById = new Map(ports.map((p) => [p.id, p]));
  const centerOf = (ref: string): Point => {
    const port = portById.get(ref);
    if (port) {
      const node = nodeById.get(port.nodeId);
      return node ? portPosition(port, node) : [0, 0];
    }
    const node = nodeById.get(ref);
    return node ? [node.x + node.w / 2, node.y + node.h / 2] : [0, 0];
  };
  // Node-anchored ends, recorded so they can be spread along their side.
  const anchored: { edge: number; end: 0 | 1; node: DiagramNode; side: Side; toward: Point }[] = [];
  const resolve = (ref: string, toward: Point, edge: number, end: 0 | 1): Point => {
    const port = portById.get(ref);
    if (port) {
      const node = nodeById.get(port.nodeId);
      return node ? portPosition(port, node) : toward;
    }
    const node = nodeById.get(ref);
    if (!node) return toward;
    const side = nodeAnchorSide(node, toward);
    anchored.push({ edge, end, node, side, toward });
    return portPosition({ side, offset: 0.5 }, node);
  };

  const routes = edges.map((edge, i): Point[] => {
    const via = edge.points ?? [];
    const start = resolve(edge.from, via[0] ?? centerOf(edge.to), i, 0);
    const end = resolve(edge.to, via[via.length - 1] ?? centerOf(edge.from), i, 1);
    return [start, ...via, end];
  });

  if (options.spreadAnchors) {
    const groups = new Map<string, typeof anchored>();
    for (const a of anchored) {
      const key = `${a.node.id}\u0000${a.side}`;
      groups.set(key, [...(groups.get(key) ?? []), a]);
    }
    for (const group of groups.values()) {
      if (group.length < 2) continue;
      const along = (a: (typeof anchored)[number]) => (a.side === "top" || a.side === "bottom" ? a.toward[0] : a.toward[1]);
      group.sort((a, b) => along(a) - along(b) || a.edge - b.edge);
      group.forEach((a, k) => {
        const p = portPosition({ side: a.side, offset: (k + 1) / (group.length + 1) }, a.node);
        const route = routes[a.edge];
        route[a.end === 0 ? 0 : route.length - 1] = p;
      });
    }
  }
  return routes;
}

// ---------------------------------------------------------------------------
// Phone width
// ---------------------------------------------------------------------------

/** Diagrams up to this width shrink to fit a phone, exactly as they always have. */
export const PHONE_FIT_WIDTH = 360;
/**
 * Wider diagrams never draw below this scale; they scroll sideways inside their
 * own frame instead. At 0.9, 11.5 px node labels stay at 10.4 px and 10 px edge
 * labels at 9 px.
 */
export const MIN_RENDER_SCALE = 0.9;

/**
 * CSS min-width of a drawing that fits its frame down to `fitWidth` px and
 * scrolls below it. Where it fits it stays whole; where it has to scroll it is
 * drawn `scrollWidth` px wide, because a drawing that scrolls gains nothing by
 * shrinking its text first. 100% is the frame's own width, so the switch
 * follows the column and not the window.
 */
export function scrollMinWidth(fitWidth: number, scrollWidth: number): number | string {
  if (scrollWidth <= fitWidth) return fitWidth;
  return `max(${fitWidth}px, min(${scrollWidth}px, (${fitWidth}px - 100%) * 1000))`;
}

/**
 * Minimum rendered width (px) of a diagram whose viewBox is `width` units wide.
 * Up to PHONE_FIT_WIDTH / MIN_RENDER_SCALE (400) units this is the old
 * min(width, 360); beyond it the diagram keeps MIN_RENDER_SCALE and scrolls.
 */
export function readableMinWidth(width: number): number {
  return Math.max(Math.min(width, PHONE_FIT_WIDTH), Math.ceil(width * MIN_RENDER_SCALE));
}

/**
 * The text sizes the kit draws, in viewBox units (1 unit = 1 px at scale 1).
 * BlockDiagram.tsx and SequenceDiagram.tsx write them as Tailwind literals
 * (`text-[9.5px]`), which must be static strings; tests/lib/diagram-layout.test.ts
 * checks that every literal in those files equals the constant here, in source
 * order, so a size change there must change the phone floor's input too.
 */
export const KIT_TEXT = {
  block: {
    /** Container name ("ENV · env"). */
    containerLabel: 11,
    /** The role tag inside a container name ("ENV"). */
    containerTag: 9.5,
    /** The role tag chip on a part ("DRV"). */
    tag: 9,
    /** Part label. */
    label: 11.5,
    sublabel: 9.5,
    /** Status text at a part's top-right corner ("passive"). */
    badge: 9,
    edge: 10,
    port: 9,
    token: 10,
  },
  sequence: {
    /** The role tag chip on a participant header. */
    tag: 8.5,
    /** Participant name. */
    header: 11,
    sublabel: 9,
    divider: 10,
    note: 10.5,
    message: 10.5,
  },
} as const;

/** Smallest kit text (px) in a frame narrower than KIT_FLOOR_FRAME_WIDTH: DESIGN.md sections 13 and 14, gate G6. */
export const PHONE_TEXT_FLOOR = 11;

/**
 * The text floor applies while the frame a kit drawing sits in is narrower
 * than this (px). It goes by the frame and not by the viewport, because a
 * recap card's picture cell is 277 to 443 px wide on a desktop too (up to
 * 591 px when the card has one column).
 *
 * Why 606: in the lesson column the frame is the viewport less 34 px below
 * 640 px, so 605 px is the widest frame a phone-width viewport gives, and every
 * one of them keeps the floor. From a viewport of about 656 px up the column's
 * frame is 606 px or more (638 px at 1280, 862 px at most), so figures in the
 * column are drawn whole there. Every recap picture is under it.
 *
 * tailwind.config.ts writes it out in the `kit-narrow` and `kit-wide` variants
 * (Tailwind needs literal strings); tests/lib/diagram-layout.test.ts checks
 * that they agree.
 */
export const KIT_FLOOR_FRAME_WIDTH = 606;

/**
 * Minimum rendered width (px), in a frame narrower than KIT_FLOOR_FRAME_WIDTH, of a
 * diagram `width` units wide whose smallest text is `smallestTextUnit` units:
 * at that width the smallest text draws at PHONE_TEXT_FLOOR px. It is never
 * below `base` (the diagram's own minimum width; readableMinWidth by default),
 * so a narrow frame never draws a diagram smaller than that. Wider than the
 * frame, the diagram scrolls sideways inside it.
 */
export function phoneMinWidth(width: number, smallestTextUnit: number, base: number = readableMinWidth(width)): number {
  return Math.max(base, Math.ceil((width * PHONE_TEXT_FLOOR) / smallestTextUnit));
}

type TextNode = { kind: DiagramNodeKind; container?: boolean; sublabel?: string; badge?: string };

/** The smallest text unit a BlockDiagram actually draws for these parts, ports, lines and tokens. */
export function smallestBlockText(nodes: TextNode[], ports: { label?: string }[] = [], edges: { label?: string }[] = [], tokens: unknown[] = []): number {
  const t = KIT_TEXT.block;
  const sizes: number[] = [];
  for (const n of nodes) {
    const tagged = Boolean(nodeKindTags[n.kind]);
    if (n.container) {
      sizes.push(t.containerLabel);
      if (tagged) sizes.push(t.containerTag);
    } else {
      sizes.push(t.label);
      if (tagged) sizes.push(t.tag);
      if (n.sublabel) sizes.push(t.sublabel);
    }
    if (n.badge) sizes.push(t.badge);
  }
  if (ports.some((p) => p.label)) sizes.push(t.port);
  if (edges.some((e) => e.label)) sizes.push(t.edge);
  if (tokens.length) sizes.push(t.token);
  return sizes.length ? Math.min(...sizes) : t.label;
}

/** The smallest text unit a SequenceDiagram actually draws for these participants and messages. */
export function smallestSequenceText(participants: Partial<SequenceParticipant>[], messages: Partial<SequenceMessage>[] = []): number {
  const t = KIT_TEXT.sequence;
  const sizes: number[] = [t.header];
  if (participants.some((p) => p.kind && nodeKindTags[p.kind])) sizes.push(t.tag);
  if (participants.some((p) => p.sublabel)) sizes.push(t.sublabel);
  for (const m of messages) sizes.push(m.kind === "divider" ? t.divider : m.kind === "note" ? t.note : t.message);
  return Math.min(...sizes);
}

// ---------------------------------------------------------------------------
// Node text that fits its node
// ---------------------------------------------------------------------------

/** The fonts BlockDiagram draws a part's label and sublabel in. */
export const NODE_LABEL_FONT: KitFont = { family: "mono", size: KIT_TEXT.block.label };
export const NODE_SUBLABEL_FONT: KitFont = { family: "sans", size: KIT_TEXT.block.sublabel, weight: 400 };
/** Wrapped node text keeps this far inside each side of its node (clear of the outline and the corner). */
export const NODE_TEXT_INSET = 6;
/** A line reaches the outline band (and the part's text is re-placed) once it comes this close to a side. */
export const NODE_TEXT_OUTLINE = 2;
/** Baseline to baseline of wrapped label lines, and of wrapped sublabel lines. */
export const LABEL_LINE = 13;
export const SUBLABEL_LINE = 11;
/** Space between the label block and the sublabel block when the text is re-placed. */
const LABEL_BLOCK_GAP = 4;
/** Where a baseline sits inside its line box, from the top of the box. */
const LABEL_ASCENT = 10;
const SUBLABEL_ASCENT = 8;
/** The tag chip BlockDiagram draws at a part's top left ("DRV"): x + 4, y + 5, 12 tall. */
const TAG_CHIP = { dx: 4, dy: 5, h: 12 };
/** Below the chip: where re-placed text starts when its first line would meet the chip. */
const TAG_BAND_BOTTOM = 19;
/** The step badge StepLabelBadge draws on a node label ("1. drive"): 15 tall, from baseline - 11.5. */
const STEP_BADGE_H = 15;
/** Ink of a line of text around its baseline (em): the same estimate the kit-fix measurements use. */
const INK_ASCENT = 0.74;
const INK_DESCENT = 0.2;

/**
 * Splits `text` into at most `maxLines` lines no wider than `maxWidth`, after a
 * space or after "::" only. Every line keeps its own characters, so the lines
 * run together into exactly `text` (the space at a break stays at the end of
 * the earlier line). Of the fewest lines that fit, it takes the most balanced
 * break (the shortest longest line). When nothing fits it returns the break
 * with the shortest longest line, which the caller reports.
 */
export function fitLines(text: string, maxWidth: number, measure: (line: string) => number, maxLines = 3): string[] {
  const width = (line: string) => measure(line.trimEnd());
  if (width(text) <= maxWidth || maxLines <= 1) return [text];
  // Pieces that each end at a break opportunity. A leading step number ("1. ") never stands on a line
  // of its own: it stays with the word after it, so its badge has digits to sit on.
  const pieces = text.split(/(?<= )(?=\S)|(?<=::)(?=[^:])/).filter(Boolean);
  if (pieces.length > 1 && /^\d+\.\s+$/.test(pieces[0])) pieces.splice(0, 2, pieces[0] + pieces[1]);
  if (pieces.length < 2) return [text];
  let best: { lines: string[]; longest: number } | null = null;
  const consider = (lines: string[]) => {
    const longest = Math.max(...lines.map(width));
    if (!best || longest < best.longest - 1e-9 || (Math.abs(longest - best.longest) <= 1e-9 && lines.length < best.lines.length)) best = { lines, longest };
  };
  // Every split of the pieces into n consecutive runs.
  const splits = (from: number, n: number): string[][] => {
    if (n === 1) return [[pieces.slice(from).join("")]];
    const out: string[][] = [];
    for (let k = from + 1; k <= pieces.length - n + 1; k += 1) {
      for (const rest of splits(k, n - 1)) out.push([pieces.slice(from, k).join(""), ...rest]);
    }
    return out;
  };
  for (let n = 2; n <= Math.min(maxLines, pieces.length); n += 1) {
    const fitting = splits(0, n).filter((lines) => lines.every((line) => width(line) <= maxWidth));
    if (fitting.length) {
      best = null;
      fitting.forEach(consider);
      return (best as unknown as { lines: string[] }).lines;
    }
  }
  best = null;
  for (let n = 1; n <= Math.min(maxLines, pieces.length); n += 1) splits(0, n).forEach(consider);
  return (best as unknown as { lines: string[] }).lines;
}

export interface NodeTextLines {
  lines: string[];
  /** Baseline (y) of each line. */
  baselines: number[];
  /**
   * The x each line is anchored at (middle). It is cx, moved right by half the
   * space a line ends with: a wrapped line keeps the space at its break, the
   * browser counts that space in a middle-anchored line, and the visible words
   * would otherwise sit half a space left of the part's centre.
   */
  xs: number[];
}

export interface NodeTextLayout {
  /** Centre x of every line. */
  cx: number;
  label: NodeTextLines;
  sublabel: NodeTextLines | null;
  /**
   * False when the text is drawn exactly where BlockDiagram always drew it (one
   * line each, label at h/2 - 2 or h/2 + 4, sublabel at h/2 + 13).
   */
  moved: boolean;
  /** The text still does not fit: a word wider than the node, or more lines than its height holds. */
  overflow: boolean;
  /** Why it does not fit: a line too wide, too many lines for the height, or no room under the tag chip. */
  reason: "width" | "height" | "chip" | null;
}

type TextBox = Pick<DiagramNode, "x" | "y" | "w" | "h" | "label" | "sublabel" | "kind"> & Partial<Pick<DiagramNode, "badge">>;

/** Ink box of the first label line (with its step badge) centred at `cx`, on `baseline`. */
function labelInk(line: string, cx: number, baseline: number): Box {
  const size = NODE_LABEL_FONT.size;
  const w = textWidth(line.trimEnd(), NODE_LABEL_FONT);
  const top = /^\d+\.\s/.test(line) ? Math.min(baseline - INK_ASCENT * size, baseline - STEP_BADGE_H + 3.5) : baseline - INK_ASCENT * size;
  return { x: cx - w / 2, y: top, w, h: baseline + INK_DESCENT * size - top };
}

/**
 * Where a part's label and sublabel go so that they fit inside it and clear its
 * tag chip. A part whose text fits on one line each and does not meet the chip
 * keeps exactly the positions it always had. Otherwise a line wider than the
 * part wraps (after a space or "::"; see fitLines), and the text block is
 * centred in the part below the chip band (when its first line would meet the
 * chip) or in the whole part. Pure: the drawing and the layout checks call it
 * with the same part and get the same answer.
 */
export function nodeTextLayout(node: TextBox): NodeTextLayout {
  const cx = node.x + node.w / 2;
  // Lines are wrapped to NODE_TEXT_INSET inside each side; a line counts as too wide (and the part's
  // text is re-placed) only once it reaches the outline band, so text that sits inside today stays put.
  const maxWidth = node.w - 2 * NODE_TEXT_INSET;
  const outlineWidth = node.w - 2 * NODE_TEXT_OUTLINE;
  const tag = nodeKindTags[node.kind];
  const chip: Box | null = tag ? { x: node.x + TAG_CHIP.dx, y: node.y + TAG_CHIP.dy, w: tagChipWidth(tag, KIT_TEXT.block.tag), h: TAG_CHIP.h } : null;
  const labelW = (s: string) => textWidth(s.trimEnd(), NODE_LABEL_FONT);
  const subW = (s: string) => textWidth(s.trimEnd(), NODE_SUBLABEL_FONT);

  const labelBase = node.y + node.h / 2 + (node.sublabel ? -2 : 4);
  const asBefore = (overflow: boolean, reason: NodeTextLayout["reason"]): NodeTextLayout => ({
    cx,
    label: { lines: [node.label], baselines: [labelBase], xs: [cx] },
    sublabel: node.sublabel ? { lines: [node.sublabel], baselines: [node.y + node.h / 2 + 13], xs: [cx] } : null,
    moved: false,
    overflow,
    reason,
  });
  const fitsLabel = labelW(node.label) <= outlineWidth;
  const fitsSub = !node.sublabel || subW(node.sublabel) <= outlineWidth;
  const meetsChip = Boolean(chip && overlaps(labelInk(node.label, cx, labelBase), chip));
  if (fitsLabel && fitsSub && !meetsChip) return asBefore(false, null);

  const labelLines = fitsLabel ? [node.label] : fitLines(node.label, maxWidth, labelW);
  const subLines = !node.sublabel ? [] : fitsSub ? [node.sublabel] : fitLines(node.sublabel, maxWidth, subW);
  const blockH = labelLines.length * LABEL_LINE + (subLines.length ? LABEL_BLOCK_GAP + subLines.length * SUBLABEL_LINE : 0);
  const bottom = node.y + node.h - 4;
  // Below the chip band when the first line, wherever it is centred, would reach across the tag chip
  // (top left) or the status badge (top right, "passive": bold 9 px text ending 8 in from the right side).
  const first = labelInk(labelLines[0], cx, 0);
  const across = (b: Box | null) => Boolean(b && first.x < b.x + b.w - OVERLAP_EPSILON && first.x + first.w > b.x + OVERLAP_EPSILON);
  const badgeW = node.badge ? textWidth(node.badge, { family: "sans", size: KIT_TEXT.block.badge, weight: 600 }) : 0;
  const badge: Box | null = node.badge ? { x: node.x + node.w - 8 - badgeW, y: node.y + TAG_CHIP.dy, w: badgeW, h: TAG_CHIP.h } : null;
  const underChip = across(chip) || across(badge);
  const areaTop = node.y + (underChip ? TAG_BAND_BOTTOM : 4);
  const room = bottom - areaTop;
  // Centred in its area. The 13 / 11 line boxes hold some space above and below the ink, so a block
  // taller than its area may still keep its ink clear of the band and inside the outline.
  const top = areaTop + (room - blockH) / 2;
  const labelBaselines = labelLines.map((_, i) => top + LABEL_ASCENT + i * LABEL_LINE);
  const subTop = top + labelLines.length * LABEL_LINE + LABEL_BLOCK_GAP;
  const subBaselines = subLines.map((_, i) => subTop + SUBLABEL_ASCENT + i * SUBLABEL_LINE);
  const inkTop = labelBaselines[0] - INK_ASCENT * NODE_LABEL_FONT.size;
  const inkBottom = subBaselines.length ? subBaselines[subBaselines.length - 1] + INK_DESCENT * NODE_SUBLABEL_FONT.size : labelBaselines[labelBaselines.length - 1] + INK_DESCENT * NODE_LABEL_FONT.size;
  const tooTall = inkTop < (underChip ? node.y + TAG_CHIP.dy + TAG_CHIP.h : node.y + NODE_TEXT_OUTLINE) || inkBottom > node.y + node.h - NODE_TEXT_OUTLINE;
  // Only the chip or badge is in the way, and the text has no room under it: leave it where it was and say so.
  if (fitsLabel && fitsSub && tooTall) return asBefore(true, "chip");
  const tooWide = labelLines.some((l) => labelW(l) > outlineWidth) || subLines.some((l) => subW(l) > outlineWidth);
  const overflow = tooWide || tooTall;
  // A line that ends with its break's space is anchored half that space to the right (see NodeTextLines.xs).
  const xsOf = (lines: string[], font: KitFont) => lines.map((l) => cx + (textWidth(l, font) - textWidth(l.trimEnd(), font)) / 2);
  return {
    cx,
    label: { lines: labelLines, baselines: labelBaselines, xs: xsOf(labelLines, NODE_LABEL_FONT) },
    sublabel: subLines.length ? { lines: subLines, baselines: subBaselines, xs: xsOf(subLines, NODE_SUBLABEL_FONT) } : null,
    moved: true,
    overflow,
    reason: tooWide ? "width" : tooTall ? "height" : null,
  };
}

/** Warnings for parts whose text the kit could not fit (see nodeTextLayout). */
export function nodeTextWarnings(nodes: DiagramNode[]): DiagramWarning[] {
  const warnings: DiagramWarning[] = [];
  for (const n of nodes) {
    if (n.container) continue;
    const fit = nodeTextLayout(n);
    if (!fit.overflow) continue;
    warnings.push({
      code: "node-text-overflow",
      subject: `node "${n.id}" ("${n.label}")`,
      message:
        fit.reason === "chip"
          ? `The label of node "${n.id}" ("${n.label}") meets its ${nodeKindTags[n.kind]} tag chip, and the node is too short to move it below the chip. Make it taller (cellHeight), widen the cell (cellWidth), or shorten the label.`
          : `The text of node "${n.id}" ("${n.label}"${n.sublabel ? `, "${n.sublabel}"` : ""}) does not fit inside it, even wrapped. Widen the cell (cellWidth), make it taller (cellHeight), or shorten the words.`,
    });
  }
  return warnings;
}

// ---------------------------------------------------------------------------
// Geometry warnings
// ---------------------------------------------------------------------------

export type DiagramWarningCode =
  | "label-hides-edge"
  | "label-same-point"
  | "label-overlap"
  | "label-on-node"
  | "label-on-border"
  | "label-on-line"
  | "edge-through-node"
  | "container-same-span"
  | "container-label-overflow"
  | "container-overlap"
  | "node-text-overflow";

export interface DiagramWarning {
  code: DiagramWarningCode;
  /** Stable name of what is wrong (edges and nodes by id and label, no pixel values). */
  subject: string;
  message: string;
}

/** Overlaps smaller than this (px, in both directions) are rounding, not a collision. */
const OVERLAP_EPSILON = 0.5;
/** A line with no arrowhead must keep at least this much visible beside its label (px). */
const MIN_VISIBLE_LINE = 6;
/** Label midpoints closer than this (px) count as the same point. */
const SAME_POINT = 2;

/** A pill keeps this far (px) from a container border it is not across, and from another edge's line. */
const BORDER_CLEARANCE = 2;
const LINE_CLEARANCE = 1;
/** Where along its line a label may sit, tried in this order: the middle first, then out to either side. */
export const LABEL_POSITIONS = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74];

function inflate(b: Box, d: number): Box {
  return { x: b.x - d, y: b.y - d, w: b.w + 2 * d, h: b.h + 2 * d };
}

/** Whether `box` lies across a container's border: neither inside it nor outside it, with BORDER_CLEARANCE to spare. */
function straddlesBorder(box: Box, c: Box, m: number = BORDER_CLEARANCE): boolean {
  const inside = box.x >= c.x + m && box.y >= c.y + m && box.x + box.w <= c.x + c.w - m && box.y + box.h <= c.y + c.h - m;
  return !inside && overlaps(box, inflate(c, m));
}

const edgeName = (e: DiagramEdge) => (e.label ? `edge "${e.label}" (${e.from} → ${e.to})` : `edge (${e.from} → ${e.to})`);

/** The part of a polyline between fractions t0 and t1 of its length. */
function subPolyline(points: Point[], t0: number, t1: number): Point[] {
  const total = polylineLength(points);
  const out: Point[] = [pointAlong(points, t0)];
  let run = 0;
  for (let i = 1; i < points.length; i += 1) {
    run += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    if (total && run / total > t0 && run / total < t1) out.push(points[i]);
  }
  out.push(pointAlong(points, t1));
  return out;
}

/** A leaf node is the part an edge end (a node id, or a port id) belongs to. */
function endNodes(edge: DiagramEdge, ports: DiagramPort[]): Set<string> {
  const portNode = new Map(ports.map((p) => [p.id, p.nodeId]));
  return new Set([edge.from, edge.to].map((ref) => portNode.get(ref) ?? ref));
}

/**
 * Where each edge label goes (its pill's centre), in `edges` order; null for
 * an edge with no label. A label stays at the middle of its line unless its
 * pill there lies across a container border or a container's name, or on a
 * part, a port, another pill or another edge's line. Then it takes the first
 * of LABEL_POSITIONS where its pill is clear of all of those, with a margin
 * (BORDER_CLEARANCE, LINE_CLEARANCE), clear of its own arrowhead, and still
 * leaves its own line visible. With no clear place it stays at the middle, and
 * edgeLabelWarnings says why. The
 * drawing (BlockDiagram's `placeLabels`) and the checks use the same answer.
 */
export function placeEdgeLabels(nodes: DiagramNode[], ports: DiagramPort[], edges: DiagramEdge[], routes: Point[][]): (Point | null)[] {
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const portBoxes = ports.flatMap((p) => {
    const node = nodeById.get(p.nodeId);
    if (!node) return [];
    const [x, y] = portPosition(p, node);
    return [{ x: x - 6, y: y - 6, w: 12, h: 12 }];
  });
  const containers = nodes.filter((n) => n.container);
  const leaves = nodes.filter((n) => !n.container);
  // Every pill starts at its middle; a moved pill must clear the others' places too, placed or not.
  const placed: (Box | null)[] = edges.map((e, i) => (e.label && routes[i] ? edgeLabelBox(e.label, pointAlong(routes[i], 0.5)) : null));
  return edges.map((edge, i) => {
    const route = routes[i];
    if (!edge.label || !route) return null;
    const label = edge.label;
    const length = polylineLength(route);
    const arrow = arrowheadLength(edge.style);
    const tail = arrow && length ? subPolyline(route, Math.max(0, 1 - arrow / length), 1) : null;
    // The middle is left only for a real collision; a place it moves to must also keep its margins and the arrowhead.
    const clear = (box: Box, moved: boolean) => {
      if (length - lengthInside(route, box) < Math.max(arrow, MIN_VISIBLE_LINE)) return false;
      if (moved && tail && lengthInside(tail, box) > 0) return false;
      if (containers.some((c) => straddlesBorder(box, c, moved ? BORDER_CLEARANCE : 0) || overlaps(box, containerTitleBox(c)))) return false;
      if (leaves.some((n) => overlaps(box, n))) return false;
      if (portBoxes.some((p) => overlaps(box, p))) return false;
      if (placed.some((p, j) => j !== i && p && overlaps(box, p))) return false;
      return !routes.some((other, j) => j !== i && other && lengthInside(other, moved ? inflate(box, LINE_CLEARANCE) : box) > 0);
    };
    let mid = pointAlong(route, 0.5);
    for (const t of LABEL_POSITIONS) {
      const at = pointAlong(route, t);
      if (clear(edgeLabelBox(label, at), t !== 0.5)) {
        mid = at;
        break;
      }
    }
    placed[i] = edgeLabelBox(label, mid);
    return mid;
  });
}

/** BlockDiagram writes a container's "TAG · label" at (x + 10, y + 16) in 11 px type. */
function containerTitleBox(n: DiagramNode): Box {
  const tag = nodeKindTags[n.kind];
  return { x: n.x + 10, y: n.y + 5, w: ((tag ? tag.length + 3 : 0) + n.label.length) * 6.2, h: 15 };
}

/**
 * A line drawn through a part it does not connect reads as if it connected
 * there. Reports each edge whose route crosses a part other than its own ends.
 */
export function edgeThroughNodeWarnings(nodes: DiagramNode[], ports: DiagramPort[], edges: DiagramEdge[], routes: Point[][]): DiagramWarning[] {
  const warnings: DiagramWarning[] = [];
  edges.forEach((edge, i) => {
    const route = routes[i];
    if (!route) return;
    const ends = endNodes(edge, ports);
    for (const n of nodes) {
      if (n.container || ends.has(n.id)) continue;
      // Inset by a pixel, so a line that only runs along an outline does not count.
      if (lengthInside(route, inflate(n, -1)) > 0) {
        warnings.push({
          code: "edge-through-node",
          subject: `${edgeName(edge)} / node "${n.id}"`,
          message: `The line of ${edgeName(edge)} runs through node "${n.id}", which it does not connect, so it reads as if it did. Add a via point to route it around, or move a node.`,
        });
      }
    }
  });
  return warnings;
}

function overlaps(a: Box, b: Box): boolean {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > OVERLAP_EPSILON && h > OVERLAP_EPSILON;
}

const px = (n: number) => Math.round(n);

/**
 * Checks edge labels against the drawn geometry: a label that hides its own
 * line (and arrowhead), labels centred on the same point, labels that overlap,
 * and labels drawn over a node or a container's name.
 */
export function edgeLabelWarnings(nodes: DiagramNode[], ports: DiagramPort[], edges: DiagramEdge[], routes: Point[][], placements: (Point | null)[] = []): DiagramWarning[] {
  const warnings: DiagramWarning[] = [];
  const portNode = new Map(ports.map((p) => [p.id, p.nodeId]));
  const name = (e: DiagramEdge) => `edge "${e.label}" (${e.from} → ${e.to})`;
  const labelled = edges
    .map((edge, i) => ({ edge, route: routes[i], i }))
    .filter((x): x is { edge: DiagramEdge & { label: string }; route: Point[]; i: number } => Boolean(x.edge.label) && Boolean(x.route))
    .map(({ edge, route, i }) => {
      const mid = placements[i] ?? pointAlong(route, 0.5);
      return { edge, route, i, mid, box: edgeLabelBox(edge.label, mid), hidesLine: false };
    });

  for (const l of labelled) {
    const length = polylineLength(l.route);
    const covered = lengthInside(l.route, l.box);
    const arrow = arrowheadLength(l.edge.style);
    if (length - covered < Math.max(arrow, MIN_VISIBLE_LINE)) {
      l.hidesLine = true;
      warnings.push({
        code: "label-hides-edge",
        subject: name(l.edge),
        message: `Edge label "${l.edge.label}" (${l.edge.from} → ${l.edge.to}) covers ${px(covered)} px of its ${px(length)} px line, hiding the line${arrow ? " and its arrowhead" : ""}. Shorten the label, widen the gap (gapX, gapY, cellWidth), or name it in the caption.`,
      });
    }
  }

  for (let i = 0; i < labelled.length; i += 1) {
    for (let j = i + 1; j < labelled.length; j += 1) {
      const a = labelled[i];
      const b = labelled[j];
      if (Math.hypot(a.mid[0] - b.mid[0], a.mid[1] - b.mid[1]) < SAME_POINT) {
        warnings.push({
          code: "label-same-point",
          subject: `${name(a.edge)} / ${name(b.edge)}`,
          message: `Edge labels "${a.edge.label}" (${a.edge.from} → ${a.edge.to}) and "${b.edge.label}" (${b.edge.from} → ${b.edge.to}) are centred on the same point, so they print on top of each other. Move an edge end, add a via point, or set spreadAnchors.`,
        });
      } else if (overlaps(a.box, b.box)) {
        warnings.push({
          code: "label-overlap",
          subject: `${name(a.edge)} / ${name(b.edge)}`,
          message: `Edge labels "${a.edge.label}" (${a.edge.from} → ${a.edge.to}) and "${b.edge.label}" (${b.edge.from} → ${b.edge.to}) overlap.`,
        });
      }
    }
  }

  for (const l of labelled) {
    // A label that already hides its own line necessarily sits on its own end nodes; say it once.
    const ownEnds = new Set(l.hidesLine ? [l.edge.from, l.edge.to].map((ref) => portNode.get(ref) ?? ref) : []);
    for (const n of nodes) {
      if (n.container) {
        if (overlaps(l.box, containerTitleBox(n))) {
          warnings.push({ code: "label-on-node", subject: `${name(l.edge)} / container "${n.id}"`, message: `Edge label "${l.edge.label}" (${l.edge.from} → ${l.edge.to}) covers the name of container "${n.id}".` });
        }
      } else if (!ownEnds.has(n.id) && overlaps(l.box, n)) {
        warnings.push({ code: "label-on-node", subject: `${name(l.edge)} / node "${n.id}"`, message: `Edge label "${l.edge.label}" (${l.edge.from} → ${l.edge.to}) overlaps node "${n.id}".` });
      }
    }
  }
  // A label on a container's dashed border, or on another edge's line, reads as part of that mark.
  for (const l of labelled) {
    const crossed = nodes.filter((n) => n.container && straddlesBorder(l.box, n, 0)).map((n) => `"${n.id}"`);
    if (crossed.length) {
      const which = `container${crossed.length > 1 ? "s" : ""} ${crossed.join(", ")}`;
      warnings.push({ code: "label-on-border", subject: `${name(l.edge)} / ${which}`, message: `Edge label "${l.edge.label}" (${l.edge.from} → ${l.edge.to}) sits on the border of ${which}, and no place along its line is clear. Widen the gap (gapX, gapY), move an edge end, or add a via point.` });
    }
    edges.forEach((other, j) => {
      if (j === l.i || !routes[j]) return;
      if (lengthInside(routes[j], l.box) > 0) {
        warnings.push({ code: "label-on-line", subject: `${name(l.edge)} / ${edgeName(other)}`, message: `Edge label "${l.edge.label}" (${l.edge.from} → ${l.edge.to}) sits on the line of ${edgeName(other)}, and no place along its own line is clear. Move an edge end, add a via point, or widen the gap.` });
      }
    });
  }
  return warnings;
}

// ---------------------------------------------------------------------------
// Grid block diagrams
// ---------------------------------------------------------------------------

export interface GridNode {
  id: string;
  label: string;
  sublabel?: string;
  kind?: DiagramNodeKind;
  /** Text-free colour role (see DiagramNode.role): colour and corner shape only, same text and geometry; it may set the side of a side-overridable kind (fifo, reg). */
  role?: AssignedRole;
  /** Zero-based grid column and row of the top-left cell. */
  col: number;
  row: number;
  colSpan?: number;
  rowSpan?: number;
  /** Containers (env, agent, top) are drawn around the cells they span. */
  container?: boolean;
  state?: NodeState;
  badge?: string;
}

export interface GridPort {
  id: string;
  node: string;
  side: "left" | "right" | "top" | "bottom";
  /** Position along the side, 0..1 (default 0.5). */
  at?: number;
  kind: PortKind;
  label?: string;
}

export interface GridEdge {
  id?: string;
  /** Node id or port id. */
  from: string;
  to: string;
  style?: EdgeStyle;
  label?: string;
  /** Bend points in grid units (cell centres; fractions allowed, e.g. 1.5). */
  via?: [number, number][];
}

export interface GridDiagramSpec {
  nodes: GridNode[];
  ports?: GridPort[];
  edges?: GridEdge[];
  cellWidth?: number;
  cellHeight?: number;
  gapX?: number;
  gapY?: number;
  /** See RouteOptions.spreadAnchors (default false). */
  spreadAnchors?: boolean;
  /**
   * The focal part: the id of the one node the figure is about (DESIGN.md
   * section 14). Text-free: it changes paint only, never text or geometry. It
   * must name a node that is not a container.
   */
  focus?: string;
}

export interface GridLayout {
  width: number;
  height: number;
  nodes: DiagramNode[];
  ports: DiagramPort[];
  edges: DiagramEdge[];
  /** The polyline drawn for each edge, in `edges` order. */
  routes: Point[][];
  /** The centre of each edge label's pill (placeEdgeLabels), in `edges` order; null with no label. */
  labelAt: (Point | null)[];
  /** Data errors: always shown on the page. */
  problems: string[];
  /** Geometry that draws but reads badly: shown outside production, checked per lesson in tests. */
  warnings: DiagramWarning[];
}

const CONTAINER_MARGIN = 12;
const CONTAINER_LABEL = 18;
const OUTER_MARGIN = 16;

function spanOf(n: GridNode) {
  return { c0: n.col, r0: n.row, c1: n.col + (n.colSpan ?? 1), r1: n.row + (n.rowSpan ?? 1) };
}

function strictlyInside(inner: GridNode, outer: GridNode) {
  const a = spanOf(inner);
  const b = spanOf(outer);
  const within = a.c0 >= b.c0 && a.r0 >= b.r0 && a.c1 <= b.c1 && a.r1 <= b.r1;
  const same = a.c0 === b.c0 && a.r0 === b.r0 && a.c1 === b.c1 && a.r1 === b.r1;
  return within && !same;
}

/** Nesting depth of containers strictly inside `c` (0 when it holds none). */
function innerContainerDepth(c: GridNode, containers: GridNode[], memo: Map<string, number>): number {
  const hit = memo.get(c.id);
  if (hit !== undefined) return hit;
  const inside = containers.filter((o) => o.id !== c.id && strictlyInside(o, c));
  const depth = inside.length ? 1 + Math.max(...inside.map((o) => innerContainerDepth(o, containers, memo))) : 0;
  memo.set(c.id, depth);
  return depth;
}

/**
 * The width a container's name takes from its left edge: BlockDiagram writes
 * "TAG · label" from x + 10 (11 px Plex Sans 600, the tag in 9.5 px mono).
 */
export function containerNameRight(n: Pick<GridNode, "label" | "kind">): number {
  const tag = nodeKindTags[n.kind ?? "generic"];
  const name: KitFont = { family: "sans", size: KIT_TEXT.block.containerLabel, weight: 600 };
  const tagW = tag ? textWidth(tag, { family: "mono", size: KIT_TEXT.block.containerTag }) + 4 + textWidth(" · ", name) : 0;
  return 10 + tagW + textWidth(n.label, name);
}

/**
 * How many name bands a container needs above its top row besides its own.
 * Every container nested in the same top row rises by its own extra bands, so
 * this one rises at least as far to stay around it; one whose left border runs
 * under this container's name needs one band more, so the name clears it.
 */
function nameBandStack(c: GridNode, containers: GridNode[], left: (n: GridNode) => number, memo: Map<string, number>): number {
  const hit = memo.get(c.id);
  if (hit !== undefined) return hit;
  const nameRight = left(c) + containerNameRight(c);
  const top = containers.filter((o) => o.id !== c.id && strictlyInside(o, c) && spanOf(o).r0 === spanOf(c).r0);
  const stack = Math.max(0, ...top.map((o) => nameBandStack(o, containers, left, memo) + (left(o) < nameRight ? 1 : 0)));
  memo.set(c.id, stack);
  return stack;
}

/** Below this gap (px) a container's extra name bands push its rows down rather than reach into the row above. */
const BAND_CLEARANCE = CONTAINER_MARGIN;

/**
 * Warnings for a container drawn across a part it does not hold, or across
 * another container when neither holds the other: the borders then say the
 * wrong thing about what contains what.
 */
export function containerOverlapWarnings(nodes: DiagramNode[]): DiagramWarning[] {
  const warnings: DiagramWarning[] = [];
  const meet = (a: DiagramNode, b: DiagramNode) =>
    Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > OVERLAP_EPSILON && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > OVERLAP_EPSILON;
  const holds = (outer: DiagramNode, inner: DiagramNode) =>
    inner.x >= outer.x - OVERLAP_EPSILON && inner.y >= outer.y - OVERLAP_EPSILON && inner.x + inner.w <= outer.x + outer.w + OVERLAP_EPSILON && inner.y + inner.h <= outer.y + outer.h + OVERLAP_EPSILON;
  nodes.forEach((c, i) => {
    if (!c.container) return;
    nodes.forEach((o, j) => {
      if (o === c || !meet(c, o) || holds(c, o)) return;
      if (!o.container) {
        warnings.push({
          code: "container-overlap",
          subject: `container "${c.id}" / node "${o.id}"`,
          message: `The border of container "${c.id}" ("${c.label}") runs through node "${o.id}" ("${o.label}"), which it does not hold. Move the node out of the container's cells, or give the rows more room (gapY).`,
        });
      } else if (j > i && !holds(o, c)) {
        warnings.push({
          code: "container-overlap",
          subject: `containers "${c.id}" / "${o.id}"`,
          message: `Containers "${c.id}" ("${c.label}") and "${o.id}" ("${o.label}") cross: neither is drawn inside the other. Make one span only cells inside the other, or none of them.`,
        });
      }
    });
  });
  return warnings;
}

export function layoutGridDiagram(spec: GridDiagramSpec): GridLayout {
  const cellW = spec.cellWidth ?? 150;
  const cellH = spec.cellHeight ?? 60;
  const gapX = spec.gapX ?? 64;
  const gapY = spec.gapY ?? 76;
  const problems: string[] = [];

  const ids = new Set<string>();
  for (const n of spec.nodes) {
    if (ids.has(n.id)) problems.push(`Duplicate node id "${n.id}".`);
    ids.add(n.id);
    if (n.col < 0 || n.row < 0) problems.push(`Node "${n.id}" has a negative col or row.`);
    const bad = roleProblem(`Node "${n.id}"`, n.kind, n.role);
    if (bad) problems.push(bad);
  }
  if (spec.focus !== undefined) {
    const focal = spec.nodes.find((n) => n.id === spec.focus);
    if (!focal) problems.push(`Focus "${spec.focus}" names no node; give the id of the one part the figure is about, or leave it out.`);
    else if (focal.container) problems.push(`Focus "${spec.focus}" names a container; the focal part is a single part.`);
  }

  const containers = spec.nodes.filter((n) => n.container);
  const warnings: DiagramWarning[] = [];
  // Containers with identical spans are drawn on the same rectangle, so their names overprint.
  for (let i = 0; i < containers.length; i += 1) {
    for (let j = i + 1; j < containers.length; j += 1) {
      const a = spanOf(containers[i]);
      const b = spanOf(containers[j]);
      if (a.c0 === b.c0 && a.r0 === b.r0 && a.c1 === b.c1 && a.r1 === b.r1) {
        warnings.push({
          code: "container-same-span",
          subject: `containers "${containers[i].id}" / "${containers[j].id}"`,
          message: `Containers "${containers[i].id}" and "${containers[j].id}" span the same cells, so they are drawn on one rectangle and their names print on top of each other. Drop one (a badge or sublabel can carry it) or make the outer one larger.`,
        });
      }
    }
  }
  const memo = new Map<string, number>();
  const x0 = (c: number) => c * (cellW + gapX);
  // Rows pushed down to make room for a container's extra name bands (row -> px); none in most figures.
  const drop = new Map<number, number>();
  const dropAt = (r: number) => {
    let d = 0;
    for (const [row, px] of drop) if (row <= r) d += px;
    return d;
  };
  const y0 = (r: number) => r * (cellH + gapY) + dropAt(Math.floor(r));
  const marginOf = (n: GridNode) => CONTAINER_MARGIN * (1 + innerContainerDepth(n, containers, memo));
  const bands = new Map<string, number>();
  const bandsOf = (n: GridNode) => nameBandStack(n, containers, (o) => x0(spanOf(o).c0) - marginOf(o), bands);

  const place = (n: GridNode): DiagramNode => {
    const s = spanOf(n);
    let x = x0(s.c0);
    let y = y0(s.r0);
    let w = x0(s.c1) - gapX - x;
    let h = y0(s.r1 - 1) + cellH - y;
    if (n.container) {
      const m = marginOf(n);
      // One name band, plus the extra bands its nested top-row containers need (nameBandStack).
      const band = CONTAINER_LABEL * (1 + bandsOf(n));
      x -= m;
      w += 2 * m;
      y -= m + band;
      h += 2 * m + band;
    }
    return {
      id: n.id,
      label: n.label,
      sublabel: n.sublabel,
      kind: n.kind ?? (n.container ? "generic" : "generic"),
      ...(n.role !== undefined ? { role: n.role } : {}),
      x,
      y,
      w,
      h,
      container: n.container,
      state: n.state,
      badge: n.badge,
    };
  };

  // Extra name bands must not reach into a part or container in the rows above that the container
  // does not hold: when the gap above is too small, push this row and every row below it down instead.
  const rows = [...new Set(containers.filter((c) => bandsOf(c) > 0).map((c) => spanOf(c).r0))].sort((a, b) => a - b);
  for (const r of rows) {
    let need = 0;
    for (const c of containers) {
      if (spanOf(c).r0 !== r || bandsOf(c) === 0) continue;
      const box = place(c);
      const extra = CONTAINER_LABEL * bandsOf(c);
      for (const o of spec.nodes) {
        if (spanOf(o).r1 > r) continue;
        const above = place(o);
        if (Math.min(box.x + box.w, above.x + above.w) - Math.max(box.x, above.x) <= OVERLAP_EPSILON) continue;
        const bottom = above.y + above.h;
        const gapWithout = box.y + extra - bottom;
        if (gapWithout <= 0) continue; // already crossing without the extra bands: not this rule's doing
        need = Math.max(need, bottom + Math.min(gapWithout, BAND_CLEARANCE) - box.y);
      }
    }
    if (need > 0) drop.set(r, need);
  }

  // Draw containers first and in outer-to-inner order (the primitive also sorts containers first).
  const raw: DiagramNode[] = spec.nodes.map(place);

  // Overlapping leaf nodes are almost always an authoring mistake.
  const leaves = spec.nodes.filter((n) => !n.container);
  for (let i = 0; i < leaves.length; i += 1) {
    for (let j = i + 1; j < leaves.length; j += 1) {
      const a = spanOf(leaves[i]);
      const b = spanOf(leaves[j]);
      if (a.c0 < b.c1 && b.c0 < a.c1 && a.r0 < b.r1 && b.r0 < a.r1) {
        problems.push(`Nodes "${leaves[i].id}" and "${leaves[j].id}" overlap.`);
      }
    }
  }

  // Shift everything so the drawing starts at OUTER_MARGIN.
  const minX = Math.min(...raw.map((n) => n.x));
  const minY = Math.min(...raw.map((n) => n.y));
  const dx = OUTER_MARGIN - minX;
  const dy = OUTER_MARGIN - minY;
  const nodes = raw.map((n) => ({ ...n, x: n.x + dx, y: n.y + dy }));
  const width = Math.max(...nodes.map((n) => n.x + n.w)) + OUTER_MARGIN;
  const height = Math.max(...nodes.map((n) => n.y + n.h)) + OUTER_MARGIN;

  const ports: DiagramPort[] = (spec.ports ?? []).map((p) => {
    if (!ids.has(p.node)) problems.push(`Port "${p.id}" refers to unknown node "${p.node}".`);
    if (ids.has(p.id)) problems.push(`Port id "${p.id}" clashes with a node id.`);
    return { id: p.id, nodeId: p.node, side: p.side, offset: p.at ?? 0.5, kind: p.kind, label: p.label };
  });
  const refs = new Set([...ids, ...ports.map((p) => p.id)]);

  const centre = (c: number, r: number): [number, number] => [x0(c) + cellW / 2 + dx, y0(r) + cellH / 2 + dy];
  const edges: DiagramEdge[] = (spec.edges ?? []).map((e, i) => {
    if (!refs.has(e.from)) problems.push(`Edge ${e.id ?? i + 1} starts at unknown node or port "${e.from}".`);
    if (!refs.has(e.to)) problems.push(`Edge ${e.id ?? i + 1} ends at unknown node or port "${e.to}".`);
    return {
      id: e.id ?? `edge-${i + 1}`,
      from: e.from,
      to: e.to,
      style: e.style ?? "data",
      label: e.label,
      points: e.via ? e.via.map(([c, r]) => centre(c, r)) : undefined,
    };
  });

  const routes = routeEdges(nodes, ports, edges, { spreadAnchors: spec.spreadAnchors });
  for (const n of nodes) {
    if (n.container && containerNameRight(n) > n.w - NODE_TEXT_OUTLINE) {
      warnings.push({
        code: "container-label-overflow",
        subject: `container "${n.id}" ("${n.label}")`,
        message: `The name of container "${n.id}" ("${n.label}") is wider than the container. Shorten it, or make the container span more columns.`,
      });
    }
  }
  warnings.push(...containerOverlapWarnings(nodes));
  warnings.push(...nodeTextWarnings(nodes));
  const labelAt = placeEdgeLabels(nodes, ports, edges, routes);
  warnings.push(...edgeLabelWarnings(nodes, ports, edges, routes, labelAt));
  warnings.push(...edgeThroughNodeWarnings(nodes, ports, edges, routes));

  return { width, height, nodes, ports, edges, routes, labelAt, problems, warnings };
}

// ---------------------------------------------------------------------------
// Sequence diagrams
// ---------------------------------------------------------------------------

export interface SequenceParticipant {
  id: string;
  label: string;
  sublabel?: string;
  kind?: DiagramNodeKind;
  /** Text-free colour role: the header and lifeline take the role's colour and corner shape; same text and geometry; it may set the side of a side-overridable kind (fifo, reg). */
  role?: AssignedRole;
}

export type SequenceMessageKind = "call" | "return" | "async" | "self" | "note" | "divider";

export interface SequenceMessage {
  kind?: SequenceMessageKind;
  /** Sender lifeline (calls, returns, async, self). For notes: the first lifeline covered. */
  from?: string;
  /** Receiver lifeline. For notes: the last lifeline covered (optional). */
  to?: string;
  label: string;
  tone?: "normal" | "active" | "error";
}

export interface SequenceSpec {
  participants: SequenceParticipant[];
  messages: SequenceMessage[];
  columnWidth?: number;
  /** Whether the drawing prefixes steps with "N. " (default true); used to measure self-message text. */
  numbered?: boolean;
}

export interface PlacedMessage {
  index: number;
  /** 1-based step number for numbered kinds; null for notes and dividers. */
  step: number | null;
  kind: SequenceMessageKind;
  label: string;
  lines: string[];
  tone: "normal" | "active" | "error";
  y: number;
  x1: number;
  x2: number;
  height: number;
  /** Text equivalent used for the accessible step list. */
  text: string;
}

export interface SequenceLayout {
  width: number;
  /** Width the lifeline columns need; `width` is larger only when self-message text needs room on the right. */
  columnsWidth: number;
  height: number;
  headerHeight: number;
  lifelineX: Record<string, number>;
  participants: SequenceParticipant[];
  messages: PlacedMessage[];
  problems: string[];
}

const SEQ_PAD_X = 20;
const SEQ_HEADER_H = 46;
const SEQ_BOX_W = 130;
/** Self-message text starts this far right of its lifeline (after the loop). */
export const SEQ_SELF_TEXT_DX = 42;
/** Width of one character of message text (10.5 px monospace, 0.6 em). */
export const SEQ_CHAR_W = 6.3;

/** Splits text into at most `maxLines` lines of roughly `maxChars` characters. */
export function wrapLabel(text: string, maxChars: number, maxLines = 3): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1]} ${lines.slice(maxLines).join(" ")}`;
    return kept;
  }
  return lines.length ? lines : [""];
}

/** Characters a long word may break after ("Tcreator::" | "create_by_type(" | "proxy,"). */
const WORD_BREAK_AFTER = new Set([":", "(", ",", "/", "."]);

/**
 * Splits one wrapped line that is still wider than `maxChars`. Every piece keeps the characters it
 * had, spaces included, so the pieces run together into exactly the line they came from.
 */
function splitWideLine(line: string, maxChars: number): string[] {
  const out: string[] = [];
  let rest = line;
  while (rest.length > maxChars) {
    const space = rest.lastIndexOf(" ", maxChars);
    if (space > 0) {
      out.push(rest.slice(0, space + 1));
      rest = rest.slice(space + 1);
      continue;
    }
    let cut = 0;
    for (let i = Math.min(maxChars, rest.length - 1); i > 0; i -= 1) {
      if (WORD_BREAK_AFTER.has(rest[i - 1])) {
        cut = i;
        break;
      }
    }
    if (cut === 0) cut = rest.indexOf(" ") + 1;
    if (cut <= 0) break;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  out.push(rest);
  return out;
}

/**
 * Like wrapLabel, but no line is left wider than `maxChars` when it can be broken: the long last
 * line of a label over `maxLines` lines keeps wrapping, and a single long word breaks after "::",
 * "(" or ",". Each piece keeps its own spaces, so the text the drawing carries (the lines run
 * together) reads exactly as wrapLabel's lines did.
 */
export function wrapLabelLines(text: string, maxChars: number, maxLines = 3): string[] {
  return wrapLabel(text, maxChars, maxLines).flatMap((line) => splitWideLine(line, maxChars));
}

export function layoutSequence(spec: SequenceSpec): SequenceLayout {
  const colW = spec.columnWidth ?? 160;
  const problems: string[] = [];
  const lifelineX: Record<string, number> = {};
  spec.participants.forEach((p, i) => {
    if (lifelineX[p.id] !== undefined) problems.push(`Duplicate participant id "${p.id}".`);
    lifelineX[p.id] = SEQ_PAD_X + SEQ_BOX_W / 2 + i * colW;
    const bad = roleProblem(`Participant "${p.id}"`, p.kind, p.role);
    if (bad) problems.push(bad);
  });
  const nameOf = (id?: string) => spec.participants.find((p) => p.id === id)?.label ?? id ?? "?";
  const xOf = (id: string | undefined, i: number, role: string) => {
    if (!id || lifelineX[id] === undefined) {
      problems.push(`Message ${i + 1} has an unknown ${role} "${id ?? ""}".`);
      return SEQ_PAD_X;
    }
    return lifelineX[id];
  };

  let y = SEQ_HEADER_H + 22;
  let step = 0;
  // Rightmost self-message text, so the canvas can grow to hold it (the last lifeline has only SEQ_PAD_X + half a box to its right).
  let selfTextRight = 0;
  const messages: PlacedMessage[] = spec.messages.map((m, i) => {
    const kind = m.kind ?? "call";
    const tone = m.tone ?? "normal";
    if (kind === "divider") {
      const placed: PlacedMessage = { index: i, step: null, kind, label: m.label, lines: [m.label], tone, y: y + 6, x1: 0, x2: 0, height: 30, text: `— ${m.label} —` };
      y += 30;
      return placed;
    }
    if (kind === "note") {
      const a = xOf(m.from, i, "note start");
      const b = m.to ? xOf(m.to, i, "note end") : a;
      const lo = Math.min(a, b) - SEQ_BOX_W / 2 + 6;
      const hi = Math.max(a, b) + SEQ_BOX_W / 2 - 6;
      const lines = wrapLabelLines(m.label, Math.max(14, Math.floor((hi - lo - 16) / 6.2)), 4);
      const height = 14 * lines.length + 12;
      const over = m.to && m.to !== m.from ? `${nameOf(m.from)} to ${nameOf(m.to)}` : nameOf(m.from);
      const placed: PlacedMessage = { index: i, step: null, kind, label: m.label, lines, tone, y, x1: lo, x2: hi, height, text: `Note over ${over}: ${m.label}` };
      y += height + 12;
      return placed;
    }
    step += 1;
    const x1 = xOf(m.from, i, "sender");
    if (kind === "self") {
      const lines = wrapLabelLines(m.label, 24, 3);
      const height = Math.max(34, 14 * lines.length + 16);
      const prefix = spec.numbered === false ? 0 : `${step}. `.length;
      const chars = Math.max(...lines.map((line, k) => line.length + (k === 0 ? prefix : 0)));
      selfTextRight = Math.max(selfTextRight, x1 + SEQ_SELF_TEXT_DX + chars * SEQ_CHAR_W);
      const placed: PlacedMessage = { index: i, step, kind, label: m.label, lines, tone, y, x1, x2: x1, height, text: `${step}. ${nameOf(m.from)} calls itself: ${m.label}` };
      y += height + 10;
      return placed;
    }
    const x2 = xOf(m.to, i, "receiver");
    if (m.to === m.from) problems.push(`Message ${i + 1} goes from "${m.from}" to itself; use kind "self".`);
    const span = Math.max(Math.abs(x2 - x1) - 16, 60);
    const lines = wrapLabelLines(m.label, Math.max(10, Math.floor(span / 6.4)), 3);
    const height = 14 * lines.length + 14;
    const verb = kind === "return" ? "returns to" : kind === "async" ? "sends (no wait) to" : "calls";
    // `y` of a placed arrow is the arrow line itself; its label lines sit above it.
    const placed: PlacedMessage = { index: i, step, kind, label: m.label, lines, tone, y: y + 20 + 14 * (lines.length - 1), x1, x2, height, text: `${step}. ${nameOf(m.from)} ${verb} ${nameOf(m.to)}: ${m.label}` };
    y += height + 6;
    return placed;
  });

  const columnsWidth = SEQ_PAD_X * 2 + SEQ_BOX_W + Math.max(0, spec.participants.length - 1) * colW;
  const width = Math.max(columnsWidth, Math.ceil(selfTextRight + 8));
  return { width, columnsWidth, height: y + 16, headerHeight: SEQ_HEADER_H, lifelineX, participants: spec.participants, messages, problems };
}
