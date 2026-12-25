import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';
import {
  edgeLabelBox,
  edgeLabelWarnings,
  edgeThroughNodeWarnings,
  fitLines,
  LABEL_LINE,
  layoutGridDiagram,
  NODE_LABEL_FONT,
  NODE_SUBLABEL_FONT,
  NODE_TEXT_INSET,
  nodeTextLayout,
  nodeTextWarnings,
  SUBLABEL_LINE,
  layoutSequence,
  KIT_FLOOR_FRAME_WIDTH,
  KIT_TEXT,
  lengthInside,
  MIN_RENDER_SCALE,
  PHONE_TEXT_FLOOR,
  phoneMinWidth,
  placeEdgeLabels,
  pointAlong,
  readableMinWidth,
  routeEdges,
  SEQ_CHAR_W,
  SEQ_SELF_TEXT_DX,
  smallestBlockText,
  smallestSequenceText,
  wrapLabel, wrapLabelLines,
  type GridNode,
} from '@/components/visual-system/diagram-layout';
import type { DiagramNode } from '@/components/visual-system/BlockDiagram';
import { textWidth } from '@/components/visual-system/text-metrics';

describe('layoutGridDiagram', () => {
  const agent = {
    nodes: [
      { id: 'env', label: 'env', kind: 'env' as const, col: 0, row: 0, colSpan: 3, rowSpan: 2, container: true },
      { id: 'agt', label: 'agent', kind: 'agent' as const, col: 0, row: 0, colSpan: 2, rowSpan: 2, container: true },
      { id: 'sqr', label: 'sqr', kind: 'sequencer' as const, col: 0, row: 0 },
      { id: 'drv', label: 'drv', kind: 'driver' as const, col: 0, row: 1 },
      { id: 'mon', label: 'mon', kind: 'monitor' as const, col: 1, row: 1 },
      { id: 'scb', label: 'scb', kind: 'scoreboard' as const, col: 2, row: 1 },
    ],
    ports: [
      { id: 'mon.ap', node: 'mon', side: 'right' as const, kind: 'analysis_port' as const, label: 'ap' },
      { id: 'scb.imp', node: 'scb', side: 'left' as const, kind: 'analysis_imp' as const },
    ],
    edges: [{ from: 'mon.ap', to: 'scb.imp', label: 'write(t)' }],
  };

  it('places leaf nodes on the grid and keeps every container around the cells it spans', () => {
    const l = layoutGridDiagram(agent);
    const n = Object.fromEntries(l.nodes.map((x) => [x.id, x]));
    expect(l.problems).toEqual([]);
    // Same column -> same x; next row -> larger y.
    expect(n.sqr.x).toBe(n.drv.x);
    expect(n.drv.y).toBeGreaterThan(n.sqr.y);
    // Containers enclose their children, and the outer one encloses the inner one with a larger margin.
    for (const child of [n.sqr, n.drv, n.mon]) {
      expect(child.x).toBeGreaterThan(n.agt.x);
      expect(child.y).toBeGreaterThan(n.agt.y);
      expect(child.x + child.w).toBeLessThan(n.agt.x + n.agt.w);
      expect(child.y + child.h).toBeLessThan(n.agt.y + n.agt.h);
    }
    expect(n.env.x).toBeLessThan(n.agt.x);
    expect(n.env.y).toBeLessThan(n.agt.y);
    expect(n.scb.x + n.scb.w).toBeLessThan(n.env.x + n.env.w);
    // Everything is inside the canvas with a margin.
    for (const node of l.nodes) {
      expect(node.x).toBeGreaterThanOrEqual(16);
      expect(node.y).toBeGreaterThanOrEqual(16);
      expect(node.x + node.w).toBeLessThanOrEqual(l.width);
      expect(node.y + node.h).toBeLessThanOrEqual(l.height);
    }
  });

  it('gives a container one more name band for each container nested in its top row under its name', () => {
    const l = layoutGridDiagram(agent);
    const n = Object.fromEntries(l.nodes.map((x) => [x.id, x]));
    // agt sits in env's top row, under env's name: env's top is one band (18) higher than the margins alone give.
    expect(n.agt.y - n.env.y).toBe(12 + 18);
    // agt holds no container in its top row: its own band is the usual one.
    expect(n.sqr.y - n.agt.y).toBe(12 + 18);
    // env's name ("ENV · env", from x + 10, 5..19 below its top) now clears agt's border.
    expect(n.env.y + 19).toBeLessThan(n.agt.y);
    // Three deep in one top row: each level adds a band.
    const deep = layoutGridDiagram({
      nodes: [
        cell('top', 0, 0, { colSpan: 2, rowSpan: 2, container: true, kind: 'test' }),
        cell('env', 0, 0, { colSpan: 2, container: true, kind: 'env' }),
        cell('agt', 0, 0, { container: true, kind: 'agent' }),
        cell('a', 0, 0),
        cell('b', 1, 0),
        cell('c', 0, 1),
      ],
    });
    const d = Object.fromEntries(deep.nodes.map((x) => [x.id, x]));
    expect(d.a.y - d.agt.y).toBe(12 + 18);
    expect(d.agt.y - d.env.y).toBe(12 + 18);
    expect(d.env.y - d.top.y).toBe(12 + 18);
    expect(deep.warnings).toEqual([]);
  });

  it('keeps a container with no nested container under its name exactly as before', () => {
    // The nested container starts in a later row: no extra band.
    const l = layoutGridDiagram({
      nodes: [cell('env', 0, 0, { rowSpan: 2, container: true, kind: 'env' }), cell('a', 0, 0), cell('agt', 0, 1, { container: true, kind: 'agent' }), cell('b', 0, 1)],
    });
    const n = Object.fromEntries(l.nodes.map((x) => [x.id, x]));
    expect(n.a.y - n.env.y).toBe(24 + 18);
    // Nested in the top row but to the right of the name: no extra band either.
    const right = layoutGridDiagram({
      nodes: [cell('env', 0, 0, { colSpan: 2, container: true, kind: 'env' }), cell('a', 0, 0), cell('agt', 1, 0, { container: true, kind: 'agent' }), cell('b', 1, 0)],
    });
    const r = Object.fromEntries(right.nodes.map((x) => [x.id, x]));
    expect(r.a.y - r.env.y).toBe(24 + 18);
  });

  it('keeps a nested container that rises for its own bands inside its parent, even right of the parent name', () => {
    // F1 shape (I-UVM-3C): env sits right of test's name and holds agt under its own name,
    // so env rises one band; test must rise with it and stay around env.
    const l = layoutGridDiagram({
      nodes: [
        cell('test', 0, 0, { colSpan: 3, rowSpan: 2, container: true, kind: 'test', label: 'uvm_test_top' }),
        cell('cfg', 0, 0),
        cell('env', 1, 0, { colSpan: 2, container: true, kind: 'env' }),
        cell('agt', 1, 0, { container: true, kind: 'agent', label: 'mem_agt' }),
        cell('mon', 1, 0),
        cell('sb', 2, 0),
        cell('x', 0, 1),
      ],
    });
    const n = Object.fromEntries(l.nodes.map((x) => [x.id, x]));
    expect(n.mon.y - n.agt.y).toBe(12 + 18);
    expect(n.agt.y - n.env.y).toBe(12 + 18);
    // test keeps its margin outside env (no extra band of its own: env is right of its name).
    expect(n.env.y - n.test.y).toBe(12);
    expect(n.env.y).toBeGreaterThan(n.test.y);
    expect(l.warnings.filter((w) => w.code === 'container-overlap')).toEqual([]);
  });

  it('pushes the rows down instead of growing a container into a part in the row above', () => {
    // F2 shape (E-SOC-1): a tight gapY; spienv in row 1 holds agt under its name. Its extra band
    // would reach into mbx in row 0, so row 1 and below move down and the drawing grows.
    const spec = {
      gapY: 50,
      nodes: [
        cell('soc', 0, 0, { colSpan: 2, rowSpan: 2, container: true, kind: 'env' as const, label: 'soc_env' }),
        cell('mbx', 1, 0),
        cell('spienv', 0, 1, { colSpan: 2, container: true, kind: 'env' as const }),
        cell('agt', 0, 1, { container: true, kind: 'agent' as const }),
        cell('drv', 0, 1),
        cell('scb', 1, 1),
      ],
    };
    const l = layoutGridDiagram(spec);
    const n = Object.fromEntries(l.nodes.map((x) => [x.id, x]));
    expect(n.agt.y - n.spienv.y).toBe(12 + 18);
    // The gap left above spienv is what it was with one band (8) or 12, whichever is smaller.
    expect(n.spienv.y - (n.mbx.y + n.mbx.h)).toBe(8);
    expect(l.warnings.filter((w) => w.code === 'container-overlap')).toEqual([]);
    // Row 1 sits one band (18) further below row 0 than the grid pitch (cellH 60 + gapY 50).
    expect(n.drv.y - n.mbx.y).toBe(60 + 50 + 18);
    expect(n.soc.y + n.soc.h).toBeGreaterThan(n.spienv.y + n.spienv.h);
  });

  it('warns when a container crosses another container or a part it does not hold', () => {
    const l = layoutGridDiagram({
      gapX: 8,
      nodes: [
        cell('a', 0, 0, { colSpan: 2, container: true }),
        cell('b', 1, 0, { colSpan: 2, container: true }),
        cell('p', 0, 0),
        cell('q', 1, 0),
        cell('r', 2, 0),
      ],
    });
    const codes = l.warnings.filter((w) => w.code === 'container-overlap').map((w) => w.subject);
    expect(codes).toEqual(['containers "a" / "b"', 'container "a" / node "r"', 'container "b" / node "p"']);
    // Nested containers and the parts they hold raise nothing.
    expect(layoutGridDiagram({ nodes: [cell('a', 0, 0, { colSpan: 2, container: true }), cell('b', 1, 0, { container: true }), cell('p', 0, 0), cell('q', 1, 0)] }).warnings).toEqual([]);
  });

  it('warns when a container name is wider than its container', () => {
    const l = layoutGridDiagram({ nodes: [cell('c', 0, 0, { container: true, label: 'a container name far wider than one cell' }), cell('a', 0, 0)] });
    expect(l.warnings).toEqual([expect.objectContaining({ code: 'container-label-overflow', subject: 'container "c" ("a container name far wider than one cell")' })]);
  });

  it('maps ports and edges, and converts via points from grid units', () => {
    const l = layoutGridDiagram({ ...agent, edges: [{ id: 'e', from: 'sqr', to: 'scb', via: [[1, 0]] }] });
    expect(l.ports[0]).toMatchObject({ id: 'mon.ap', nodeId: 'mon', side: 'right', offset: 0.5 });
    const sqr = l.nodes.find((x) => x.id === 'sqr')!;
    const mon = l.nodes.find((x) => x.id === 'mon')!;
    // via [1,0] is the centre of column 1, row 0.
    expect(l.edges[0].points![0][0]).toBe(mon.x + mon.w / 2);
    expect(l.edges[0].points![0][1]).toBe(sqr.y + sqr.h / 2);
    expect(l.edges[0].style).toBe('data');
  });

  it('reports authoring mistakes instead of drawing silently', () => {
    const l = layoutGridDiagram({
      nodes: [
        { id: 'a', label: 'a', col: 0, row: 0 },
        { id: 'a', label: 'dup', col: 1, row: 0 },
        { id: 'b', label: 'b', col: 0, row: 0 },
      ],
      ports: [{ id: 'p', node: 'nope', side: 'left', kind: 'port' }],
      edges: [{ from: 'a', to: 'ghost' }],
    });
    expect(l.problems.join(' | ')).toMatch(/Duplicate node id "a"/);
    expect(l.problems.join(' | ')).toMatch(/overlap/);
    expect(l.problems.join(' | ')).toMatch(/unknown node "nope"/);
    expect(l.problems.join(' | ')).toMatch(/unknown node or port "ghost"/);
  });
});

describe('layoutSequence', () => {
  const participants = [
    { id: 'seq', label: 'seq', kind: 'sequence' as const },
    { id: 'sqr', label: 'sequencer', kind: 'sequencer' as const },
    { id: 'drv', label: 'driver', kind: 'driver' as const },
  ];

  it('numbers calls, async sends and returns in order; notes and dividers are not numbered', () => {
    const l = layoutSequence({
      participants,
      messages: [
        { from: 'drv', to: 'sqr', label: 'get_next_item(req)' },
        { from: 'seq', to: 'sqr', label: 'start_item(req)' },
        { kind: 'note', from: 'seq', to: 'drv', label: 'the sequencer grants the sequence' },
        { kind: 'return', from: 'sqr', to: 'drv', label: 'req' },
        { kind: 'divider', label: '@(posedge vif.clk)' },
        { kind: 'self', from: 'drv', label: 'drive the pins' },
        { kind: 'async', from: 'drv', to: 'sqr', label: 'item_done()' },
      ],
    });
    expect(l.problems).toEqual([]);
    expect(l.messages.map((m) => m.step)).toEqual([1, 2, null, 3, null, 4, 5]);
    expect(l.messages[0].text).toBe('1. driver calls sequencer: get_next_item(req)');
    expect(l.messages[3].text).toBe('3. sequencer returns to driver: req');
    expect(l.messages[2].text).toBe('Note over seq to driver: the sequencer grants the sequence');
    // Rows go down the page in order.
    const ys = l.messages.map((m) => m.y);
    expect([...ys].sort((a, b) => a - b)).toEqual(ys);
    // Lifelines are evenly spaced, left to right in participant order.
    expect(l.lifelineX.sqr - l.lifelineX.seq).toBe(l.lifelineX.drv - l.lifelineX.sqr);
    expect(l.height).toBeGreaterThan(ys[ys.length - 1]);
  });

  it('reports unknown lifelines and self-addressed calls', () => {
    const l = layoutSequence({ participants, messages: [{ from: 'drv', to: 'mon', label: 'x' }, { from: 'drv', to: 'drv', label: 'y' }] });
    expect(l.problems.join(' | ')).toMatch(/unknown receiver "mon"/);
    expect(l.problems.join(' | ')).toMatch(/use kind "self"/);
  });
});

describe('wrapLabel', () => {
  it('wraps on words and folds overflow into the last line', () => {
    expect(wrapLabel('one two three four', 8)).toEqual(['one two', 'three', 'four']);
    expect(wrapLabel('a b c d e f', 1, 2)).toEqual(['a', 'b c d e f']);
  });
});

describe('wrapLabelLines', () => {
  it('keeps wrapping past the line cap and keeps the joining spaces from the last allowed line on', () => {
    expect(wrapLabelLines('one two three four', 8)).toEqual(['one two', 'three', 'four']);
    const lines = wrapLabelLines('a b c d e f', 1, 2);
    expect(lines).toEqual(['a', 'b ', 'c ', 'd ', 'e ', 'f']);
    // The drawing's text (the lines run together) is what the one-long-line version carried.
    expect(lines.join('')).toBe(wrapLabel('a b c d e f', 1, 2).join(''));
  });

  it('breaks a single long word after "::" or "(" without adding or losing characters', () => {
    const lines = wrapLabelLines('Tcreator::create_by_type(proxy, ...): the factory builds', 16, 4);
    expect(lines.slice(0, 3)).toEqual(['Tcreator::', 'create_by_type(', 'proxy,']);
    expect(lines.join('')).toBe(wrapLabel('Tcreator::create_by_type(proxy, ...): the factory builds', 16, 4).join(''));
  });

  it('wraps a long sequence call label instead of running it past the lifelines', () => {
    const l = layoutSequence({
      participants: [{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }, { id: 'c', label: 'c' }],
      columnWidth: 130,
      messages: [{ from: 'b', to: 'c', label: 'vpi_get(vpiSize, r) checked against UVM_HDL_MAX_WIDTH, then vpi_get_value(r, &value_s), vpiVectorVal' }],
    });
    const call = l.messages[0];
    expect(Math.max(...call.lines.map((line) => line.trim().length)) * 6.3).toBeLessThanOrEqual(130);
  });
});

// Default grid: cells 150x60, gapX 64, gapY 76, a 16 px outer margin. Column c starts at x = 16 + 214c, row r at y = 16 + 136r.
const cell = (id: string, col: number, row: number, extra: Partial<GridNode> = {}): GridNode => ({ id, label: id, col, row, ...extra });
const codes = (l: { warnings: { code: string }[] }) => l.warnings.map((w) => w.code);

describe('layoutGridDiagram geometry warnings', () => {
  it('flags an edge label that hides its line and arrowhead, and accepts one that leaves them visible', () => {
    const nodes = [cell('a', 0, 0), cell('b', 1, 0)];
    // The a -> b line is the 64 px column gap; "try_get(t)" draws a 70 px chip over it.
    const hidden = layoutGridDiagram({ nodes, edges: [{ from: 'a', to: 'b', label: 'try_get(t)' }] });
    expect(hidden.problems).toEqual([]);
    expect(hidden.warnings).toHaveLength(1);
    expect(hidden.warnings[0]).toMatchObject({ code: 'label-hides-edge', subject: 'edge "try_get(t)" (a → b)' });
    expect(hidden.warnings[0].message).toMatch(/covers 64 px of its 64 px line, hiding the line and its arrowhead/);
    // A plain (structural) line has no arrowhead but must still show some line.
    expect(codes(layoutGridDiagram({ nodes, edges: [{ from: 'a', to: 'b', style: 'structural', label: 'implements' }] }))).toEqual(['label-hides-edge']);
    expect(layoutGridDiagram({ nodes, edges: [{ from: 'a', to: 'b', label: 'get' }] }).warnings).toEqual([]);
    // Vertical edges cross only the chip's 16 px height.
    expect(layoutGridDiagram({ nodes: [cell('a', 0, 0), cell('b', 0, 1)], edges: [{ from: 'a', to: 'b', label: 'get_next_item(req)' }] }).warnings).toEqual([]);
    // A wider gap fixes it.
    expect(layoutGridDiagram({ nodes, gapX: 110, edges: [{ from: 'a', to: 'b', label: 'try_get(t)' }] }).warnings).toEqual([]);
  });

  it('flags labels centred on the same point (crossing diagonals), and the layout moves them apart', () => {
    // a -> b and c -> d cross in the middle of a 2x2 grid; both midpoints are (198, 114).
    const spec = {
      nodes: [cell('a', 0, 0), cell('b', 1, 1), cell('c', 1, 0), cell('d', 0, 1)],
      edges: [
        { from: 'a', to: 'b', label: 'HSEL_1' },
        { from: 'c', to: 'd', label: 'HRDATA_1' },
      ],
    };
    const l = layoutGridDiagram(spec);
    // At the middle (no placements) the two labels print on top of each other.
    const atMiddle = edgeLabelWarnings(l.nodes, l.ports, l.edges, l.routes);
    expect(atMiddle.map((w) => w.code)).toContain('label-same-point');
    expect(atMiddle.find((w) => w.code === 'label-same-point')!.subject).toBe('edge "HSEL_1" (a → b) / edge "HRDATA_1" (c → d)');
    // Placed, each pill leaves the crossing: they no longer meet, and neither sits on the other line.
    const [p, q] = l.labelAt as [number, number][];
    expect(Math.hypot(p[0] - q[0], p[1] - q[1])).toBeGreaterThan(20);
    const boxP = edgeLabelBox('HSEL_1', p);
    const boxQ = edgeLabelBox('HRDATA_1', q);
    expect(lengthInside(l.routes[1], boxP)).toBe(0);
    expect(lengthInside(l.routes[0], boxQ)).toBe(0);
    expect(l.warnings).toEqual([]);
  });

  it('flags overlapping labels that are not at the same point', () => {
    // Two port-to-port lines 12 px apart: their 16 px chips overlap by 4 px.
    const l = layoutGridDiagram({
      nodes: [cell('a', 0, 0), cell('b', 1, 0)],
      ports: [
        { id: 'a.p1', node: 'a', side: 'right', at: 0.4, kind: 'port' },
        { id: 'a.p2', node: 'a', side: 'right', at: 0.6, kind: 'port' },
        { id: 'b.x1', node: 'b', side: 'left', at: 0.4, kind: 'export' },
        { id: 'b.x2', node: 'b', side: 'left', at: 0.6, kind: 'export' },
      ],
      edges: [
        { from: 'a.p1', to: 'b.x1', label: 'x1' },
        { from: 'a.p2', to: 'b.x2', label: 'x2' },
      ],
    });
    expect(codes(l)).toEqual(['label-overlap']);
    // Spaced 0.25 and 0.75 (30 px apart) they clear each other.
    const spaced = layoutGridDiagram({
      nodes: [cell('a', 0, 0), cell('b', 1, 0)],
      ports: [
        { id: 'a.p1', node: 'a', side: 'right', at: 0.25, kind: 'port' },
        { id: 'a.p2', node: 'a', side: 'right', at: 0.75, kind: 'port' },
        { id: 'b.x1', node: 'b', side: 'left', at: 0.25, kind: 'export' },
        { id: 'b.x2', node: 'b', side: 'left', at: 0.75, kind: 'export' },
      ],
      edges: [
        { from: 'a.p1', to: 'b.x1', label: 'x1' },
        { from: 'a.p2', to: 'b.x2', label: 'x2' },
      ],
    });
    expect(spaced.warnings).toEqual([]);
  });

  it('flags a label drawn on a node it does not connect, and the line drawn through it', () => {
    // a -> c skips over b; the midpoint (305, 46) is inside b. Every place along the line is inside b,
    // so the label stays there (label-on-node), and the line itself still crosses b (edge-through-node).
    const l = layoutGridDiagram({ nodes: [cell('a', 0, 0), cell('b', 1, 0), cell('c', 2, 0)], edges: [{ from: 'a', to: 'c', label: 'x' }] });
    expect(l.warnings).toEqual([
      expect.objectContaining({ code: 'label-on-node', subject: 'edge "x" (a → c) / node "b"' }),
      expect.objectContaining({ code: 'edge-through-node', subject: 'edge "x" (a → c) / node "b"' }),
    ]);
    // Unlabelled, the line through b is still reported.
    const bare = layoutGridDiagram({ nodes: [cell('a', 0, 0), cell('b', 1, 0), cell('c', 2, 0)], edges: [{ from: 'a', to: 'c' }] });
    expect(bare.warnings).toEqual([expect.objectContaining({ code: 'edge-through-node', subject: 'edge (a → c) / node "b"' })]);
    // Routed around b (via the row below), nothing is reported.
    const around = layoutGridDiagram({ nodes: [cell('a', 0, 0), cell('b', 1, 0), cell('c', 2, 0)], edges: [{ from: 'a', to: 'c', via: [[0, 0.75], [2, 0.75]] }] });
    expect(around.warnings).toEqual([]);
    // A line that only touches a part's outline (an edge along a shared side) is not through it.
    const nodes: DiagramNode[] = [{ id: 'b', label: 'b', kind: 'generic', x: 100, y: 0, w: 50, h: 50 }];
    expect(edgeThroughNodeWarnings(nodes, [], [{ id: 'e', from: 'p', to: 'q', style: 'data' }], [[[90, 50], [160, 50]]])).toEqual([]);
  });

  it('places a label off a container border it would straddle at the middle (F1C "built on")', () => {
    const spec = {
      cellWidth: 136,
      gapY: 56,
      nodes: [
        cell('std2', 0, 0, { label: 'IEEE 1800.2-2020' }),
        cell('pkg', 1, 0, { label: 'uvm_pkg' }),
        cell('sv', 0, 1, { label: 'IEEE 1800-2023 SystemVerilog', colSpan: 2, rowSpan: 2, container: true }),
        cell('design', 0, 1),
        cell('verif', 1, 1),
        cell('verilog', 0, 2, { colSpan: 2 }),
      ],
      edges: [
        { from: 'std2', to: 'pkg', style: 'causal' as const, label: 'defines' },
        { from: 'pkg', to: 'verif', style: 'structural' as const, label: 'built on' },
      ],
    };
    const l = layoutGridDiagram(spec);
    const sv = l.nodes.find((n) => n.id === 'sv')!;
    const middle = pointAlong(l.routes[1], 0.5);
    const atMiddle = edgeLabelBox('built on', middle);
    // At the middle the pill lies across the container's top border.
    expect(atMiddle.y).toBeLessThan(sv.y);
    expect(atMiddle.y + atMiddle.h).toBeGreaterThan(sv.y);
    // Placed, it is wholly outside the container (with the 2 px margin), still on its own line.
    const placed = edgeLabelBox('built on', l.labelAt[1]!);
    expect(placed.y + placed.h).toBeLessThanOrEqual(sv.y - 2);
    expect(l.labelAt[1]![0]).toBeCloseTo(middle[0]);
    // A label that is clear at the middle stays exactly there.
    expect(l.labelAt[0]).toEqual(pointAlong(l.routes[0], 0.5));
    expect(l.warnings).toEqual([]);
  });

  it('keeps a pill at the middle and says why when no place along its line is clear of a border', () => {
    // Two sibling containers 40 px apart: the a -> b line has 12 px inside each container and a 40 px gap,
    // too short for a 58 px pill anywhere.
    const l = layoutGridDiagram({
      nodes: [cell('A', 0, 0, { container: true }), cell('a', 0, 0), cell('B', 1, 0, { container: true }), cell('b', 1, 0)],
      edges: [{ from: 'a', to: 'b', label: 'notify' }],
    });
    expect(l.labelAt[0]).toEqual(pointAlong(l.routes[0], 0.5));
    expect(codes(l)).toEqual(['label-on-border']);
    expect(l.warnings[0].subject).toBe('edge "notify" (a → b) / containers "A", "B"');
  });

  it('never moves a pill onto the middle of another label, placed or not', () => {
    const nodes: DiagramNode[] = [
      { id: 'c', label: 'c', kind: 'generic', x: 0, y: 0, w: 400, h: 200, container: true },
    ];
    // Edge 0 crosses the container's left border at its middle; edge 1's pill sits where edge 0 would move to first.
    const edges = [
      { id: 'e0', from: 'p', to: 'q', style: 'structural' as const, label: 'aa' },
      { id: 'e1', from: 'r', to: 's', style: 'structural' as const, label: 'bb' },
    ];
    // Edge 1 is later in order and clear at its middle (-16, 113); edge 0's first try (0.42, at (-16, 100))
    // would overlap that pill but not its line.
    const routes: [number, number][][] = [
      [[-100, 100], [100, 100]],
      [[-30, 113], [-2, 113]],
    ];
    const [p0, p1] = placeEdgeLabels(nodes, [], edges, routes);
    expect(p1).toEqual([-16, 113]);
    expect(p0).toEqual(pointAlong(routes[0], 0.58));
    const box0 = edgeLabelBox('aa', p0!);
    const box1 = edgeLabelBox('bb', pointAlong(routes[1], 0.5));
    expect(box0.x + box0.w <= box1.x || box1.x + box1.w <= box0.x || box0.y + box0.h <= box1.y || box1.y + box1.h <= box0.y).toBe(true);
  });

  it('flags a label over a container name, using the "TAG · label" text box BlockDiagram draws', () => {
    const nodes: DiagramNode[] = [{ id: 'env', label: 'env', kind: 'env', x: 16, y: 16, w: 400, h: 200, container: true }];
    // "ENV · env" is 9 characters from (26, 21): about 56 px wide.
    const on = edgeLabelWarnings(nodes, [], [{ id: 'e', from: 'p', to: 'q', style: 'data', label: 'x' }], [[[20, 28], [80, 28]]]);
    expect(on).toEqual([expect.objectContaining({ code: 'label-on-node', subject: 'edge "x" (p → q) / container "env"' })]);
    const clear = edgeLabelWarnings(nodes, [], [{ id: 'e', from: 'p', to: 'q', style: 'data', label: 'x' }], [[[100, 28], [200, 28]]]);
    expect(clear).toEqual([]);
  });

  it('flags containers drawn on the same rectangle', () => {
    const l = layoutGridDiagram({
      nodes: [
        cell('test', 0, 0, { colSpan: 2, container: true, kind: 'test' }),
        cell('env', 0, 0, { colSpan: 2, container: true, kind: 'env' }),
        cell('a', 0, 0),
        cell('b', 1, 0),
      ],
    });
    expect(codes(l)).toEqual(['container-same-span']);
  });

  it('measures labels with the same chip BlockDiagram draws, and clips lines against it', () => {
    expect(edgeLabelBox('write(t)', [100, 50])).toEqual({ x: 100 - 8 * 3.1 - 4, y: 41, w: 8 * 6.2 + 8, h: 16 });
    const box = { x: 10, y: 0, w: 20, h: 10 };
    expect(lengthInside([[0, 5], [100, 5]], box)).toBeCloseTo(20);
    expect(lengthInside([[0, 50], [100, 50]], box)).toBe(0);
    expect(lengthInside([[20, -10], [20, 20]], box)).toBeCloseTo(10);
    expect(lengthInside([[0, 5], [15, 5], [15, 100]], box)).toBeCloseTo(5 + 5);
  });
});

describe('routeEdges', () => {
  const nodes = [cell('a', 0, 0), cell('b', 1, 0), cell('c', 2, 0), cell('t', 1, 1)];
  const edges = [
    { from: 'c', to: 't' },
    { from: 'a', to: 't' },
    { from: 'b', to: 't' },
  ];

  it('attaches node ends at the centre of the facing side by default', () => {
    const l = layoutGridDiagram({ nodes, edges });
    const t = l.nodes.find((n) => n.id === 't')!;
    for (const route of l.routes) expect(route[route.length - 1]).toEqual([t.x + t.w / 2, t.y]);
  });

  it('spreads ends that share a side when asked, ordered by where each edge comes from', () => {
    const l = layoutGridDiagram({ nodes, edges, spreadAnchors: true });
    const t = l.nodes.find((n) => n.id === 't')!;
    const ends = l.routes.map((r) => r[r.length - 1]);
    // c (right), a (left), b (middle) -> 3/4, 1/4 and 2/4 along t's top side.
    expect(ends).toEqual([
      [t.x + t.w * 0.75, t.y],
      [t.x + t.w * 0.25, t.y],
      [t.x + t.w * 0.5, t.y],
    ]);
    // Each source has one edge on its bottom side, so it keeps the centre.
    const a = l.nodes.find((n) => n.id === 'a')!;
    expect(l.routes[1][0]).toEqual([a.x + a.w / 2, a.y + a.h]);
    expect(routeEdges(l.nodes, l.ports, l.edges, { spreadAnchors: true })).toEqual(l.routes);
  });
});

describe('readableMinWidth (phone width)', () => {
  it('keeps diagrams up to 400 units exactly as before: min(width, 360)', () => {
    for (const w of [182, 300, 360, 380, 400]) expect(readableMinWidth(w)).toBe(Math.min(w, 360));
  });

  it('never lets a wider diagram draw below MIN_RENDER_SCALE, so it scrolls instead', () => {
    expect(MIN_RENDER_SCALE).toBe(0.9);
    expect(readableMinWidth(610)).toBe(549);
    expect(readableMinWidth(850)).toBe(765);
    // 11.5 px node labels and 10 px edge labels at the floor.
    expect(11.5 * MIN_RENDER_SCALE).toBeGreaterThanOrEqual(10);
    expect(10 * MIN_RENDER_SCALE).toBeGreaterThanOrEqual(9);
  });
});

describe('phone text floor', () => {
  /** Every `text-[Npx]` size literal in a kit source file, in source order. */
  const literals = (file: string) =>
    [...fs.readFileSync(path.join(process.cwd(), 'src/components/visual-system', file), 'utf8').matchAll(/text-\[(\d+(?:\.\d+)?)px\]/g)].map((m) => Number(m[1]));

  it('the exported kit text sizes are exactly the sizes BlockDiagram and SequenceDiagram draw', () => {
    // Source order: container name, container tag, tag chip, label, sublabel, badge, edge label, port label, token.
    expect(literals('BlockDiagram.tsx')).toEqual(Object.values(KIT_TEXT.block));
    // Source order: tag chip, participant name, sublabel, divider, note, message.
    expect(literals('SequenceDiagram.tsx')).toEqual(Object.values(KIT_TEXT.sequence));
  });

  it('finds the smallest text a figure actually draws', () => {
    // A tree of untagged parts with sublabels: 9.5, not the 9 of a tag it does not draw.
    expect(smallestBlockText([{ kind: 'generic', sublabel: 's' }, { kind: 'generic' }])).toBe(9.5);
    expect(smallestBlockText([{ kind: 'generic' }])).toBe(11.5);
    expect(smallestBlockText([{ kind: 'generic' }], [], [{ label: 'x' }])).toBe(10);
    expect(smallestBlockText([{ kind: 'driver' }])).toBe(9);
    expect(smallestBlockText([{ kind: 'env', container: true }, { kind: 'generic' }])).toBe(9.5);
    expect(smallestBlockText([{ kind: 'generic' }], [{ label: 'ap' }])).toBe(9);
    expect(smallestBlockText([{ kind: 'generic' }], [{}], [{}])).toBe(11.5);
    expect(smallestSequenceText([{ kind: 'driver' }, {}], [{ label: 'm' }])).toBe(8.5);
    expect(smallestSequenceText([{}, {}], [{ kind: 'divider' }])).toBe(10);
    expect(smallestSequenceText([{ sublabel: 's' }], [])).toBe(9);
    expect(smallestSequenceText([{}], [{}])).toBe(10.5);
  });

  it('the kit-narrow and kit-wide variants of the Tailwind config switch at KIT_FLOOR_FRAME_WIDTH', () => {
    // Every frame of a viewport under 640 px (605 px at most) is narrow; the lesson column's 638 px at 1280 is wide.
    expect(KIT_FLOOR_FRAME_WIDTH).toBeGreaterThan(605);
    expect(KIT_FLOOR_FRAME_WIDTH).toBeLessThan(638);
    const config = fs.readFileSync(path.join(process.cwd(), 'tailwind.config.ts'), 'utf8');
    const variants = Object.fromEntries([...config.matchAll(/addVariant\("(kit-[a-z]+)", "([^"]+)"\)/g)].map((m) => [m[1], m[2]]));
    expect(variants).toEqual({
      // On screens only: paper cannot scroll, so a printed drawing is scaled to its frame.
      'kit-narrow': `@media screen { @container kit-frame (max-width: ${(KIT_FLOOR_FRAME_WIDTH - 0.02).toFixed(2)}px) { & } }`,
      'kit-wide': `@container kit-frame (min-width: ${KIT_FLOOR_FRAME_WIDTH}px)`,
    });
  });

  it('phoneMinWidth draws the smallest text at 11 px and is never below the diagram\'s own minimum', () => {
    expect(PHONE_TEXT_FLOOR).toBe(11);
    for (const smallest of [8.5, 9, 9.5, 10, 10.5, 11, 11.5]) {
      for (const width of [182, 400, 430, 578, 824]) {
        const min = phoneMinWidth(width, smallest);
        expect((min / width) * smallest).toBeGreaterThanOrEqual(PHONE_TEXT_FLOOR);
        expect(min).toBeGreaterThanOrEqual(readableMinWidth(width));
        expect(phoneMinWidth(width, smallest, width + 50)).toBeGreaterThanOrEqual(width + 50);
      }
    }
    // "Is this expression signed?": 432 units, smallest text 9.5 -> 501 px (scale 1.16), not 389 (0.9).
    expect(phoneMinWidth(432, 9.5)).toBe(501);
    expect(readableMinWidth(432)).toBe(389);
    // A narrow figure whose smallest text is 11 units or more keeps its old minimum.
    expect(phoneMinWidth(300, 11.5)).toBe(readableMinWidth(300));
    // A wide one with only 11.5-unit labels draws at 11/11.5 (0.957), above MIN_RENDER_SCALE.
    expect(phoneMinWidth(824, 11.5)).toBe(789);
  });
});

describe('node text fit (fitLines, nodeTextLayout)', () => {
  const sans = (s: string) => textWidth(s, NODE_SUBLABEL_FONT);
  const mono = (s: string) => textWidth(s, NODE_LABEL_FONT);

  it('measures mono at 0.6 em and Plex Sans from its advance table, 0.6 em outside ASCII', () => {
    expect(mono('abcd')).toBeCloseTo(4 * 0.6 * KIT_TEXT.block.label);
    // The F2A bus_pkg sublabel: 157.1 measured in the browser; the table errs about 1.5% wide.
    const busPkg = sans('opcode_e, cmd_t, cmd_u, cmd_rec_t');
    expect(busPkg).toBeGreaterThan(157.1);
    expect(busPkg).toBeLessThan(157.1 * 1.03);
    expect(textWidth('é', NODE_SUBLABEL_FONT)).toBeCloseTo(0.6 * KIT_TEXT.block.sublabel);
    // The middle dot separator counts as a period.
    expect(textWidth('a · b', NODE_SUBLABEL_FONT)).toBeCloseTo(textWidth('a . b', NODE_SUBLABEL_FONT));
  });

  it('keeps text that fits on one line, and breaks the rest after a space with the space kept on the first line', () => {
    expect(fitLines('short', 100, sans)).toEqual(['short']);
    const lines = fitLines('opcode_e, cmd_t, cmd_u, cmd_rec_t', 128, sans);
    expect(lines).toEqual(['opcode_e, cmd_t, ', 'cmd_u, cmd_rec_t']);
    expect(lines.join('')).toBe('opcode_e, cmd_t, cmd_u, cmd_rec_t');
  });

  it('takes the most balanced break of the fewest lines', () => {
    // Greedy would fill the first line ("e.g. two unpacked structs " / "declared apart"); the
    // balanced break has the shorter longest line.
    const lines = fitLines('e.g. two unpacked structs declared apart', 158, sans);
    expect(lines).toEqual(['e.g. two unpacked ', 'structs declared apart']);
    const longest = (ls: string[]) => Math.max(...ls.map((l) => sans(l.trimEnd())));
    expect(longest(lines)).toBeLessThan(longest(['e.g. two unpacked structs ', 'declared apart']));
    expect(lines.join('')).toBe('e.g. two unpacked structs declared apart');
  });

  it('never leaves a leading step number alone on a line', () => {
    // "1. " alone would fit; the number stays with the word after it instead.
    expect(fitLines('1. uvm_component_registry', 80, mono)).toEqual(['1. uvm_component_registry']);
    const lines = fitLines('12. fork the tasks', 90, mono);
    expect(lines[0]).toMatch(/^12\. fork/);
    expect(lines.join('')).toBe('12. fork the tasks');
    // A number later in the label still breaks as before.
    expect(fitLines('wait 2. cycles', 50, mono).join('')).toBe('wait 2. cycles');
  });

  it('anchors a line that ends with its break space half that space right, so its words centre on the part', () => {
    const l = nodeTextLayout(node({ label: 'bus_pkg', sublabel: 'opcode_e, cmd_t, cmd_u, cmd_rec_t', w: 140, h: 52 }));
    expect(l.sublabel!.lines).toEqual(['opcode_e, cmd_t, ', 'cmd_u, cmd_rec_t']);
    expect(l.sublabel!.xs[0]).toBeCloseTo(l.cx + (sans('opcode_e, cmd_t, ') - sans('opcode_e, cmd_t,')) / 2);
    expect(l.sublabel!.xs[1]).toBe(l.cx);
    expect(l.label.xs).toEqual([l.cx]);
  });

  it('breaks after "::" when there is no space, and keeps "::" on the first line', () => {
    const lines = fitLines('fifo_pkg::fifo#(int)', 118, mono);
    expect(lines).toEqual(['fifo_pkg::', 'fifo#(int)']);
  });

  it('returns the shortest longest line when nothing fits, and never loses a character', () => {
    const lines = fitLines('uvm_reg_predictor_with_a_long_name here', 60, mono);
    expect(lines.join('')).toBe('uvm_reg_predictor_with_a_long_name here');
    expect(lines).toHaveLength(2);
  });

  const node = (extra: Partial<DiagramNode>): DiagramNode => ({ id: 'n', label: 'drv', kind: 'generic', x: 16, y: 16, w: 150, h: 60, ...extra });

  it('leaves text that sits inside the outline band where it is, even when it is closer than the wrap inset', () => {
    // F1A triage tree: "2 Avoidable?" (82.8 units) in a 92-unit part has never crossed its outline.
    const l = nodeTextLayout(node({ label: '2 Avoidable?', sublabel: 'firmware/defeature', w: 92 }));
    expect(l.moved).toBe(false);
    expect(l.overflow).toBe(false);
  });

  it('moves a label that meets its chip below it when the ink fits, and otherwise leaves it in place and says so', () => {
    // I-SV-5 mailboxes: "1st message" in a 100 x 48 FIFO part fits under the chip band.
    const fits = nodeTextLayout(node({ label: '1st message', sublabel: 'handle', kind: 'fifo', w: 100, h: 48 }));
    expect(fits).toMatchObject({ moved: true, overflow: false });
    expect(fits.label.baselines[0] - 0.74 * 11.5).toBeGreaterThanOrEqual(16 + 17);
    expect(fits.sublabel!.baselines[0] + 0.2 * 9.5).toBeLessThanOrEqual(16 + 48 - 2);
    // Eight units shorter there is no room: the text stays exactly where it was, reported.
    const short = nodeTextLayout(node({ label: '1st message', sublabel: 'handle', kind: 'fifo', w: 100, h: 40 }));
    expect(short).toMatchObject({ moved: false, overflow: true, reason: 'chip' });
    expect(short.label.baselines).toEqual([16 + 20 - 2]);
  });

  it('keeps exactly the old baselines for a part whose text fits and clears its tag chip', () => {
    const a = nodeTextLayout(node({ label: 'driver', sublabel: 'drives the pins', kind: 'driver' }));
    expect(a.moved).toBe(false);
    expect(a.label).toEqual({ lines: ['driver'], baselines: [16 + 30 - 2], xs: [a.cx] });
    expect(a.sublabel).toEqual({ lines: ['drives the pins'], baselines: [16 + 30 + 13], xs: [a.cx] });
    const b = nodeTextLayout(node({ label: 'dut' }));
    expect(b.label.baselines).toEqual([16 + 30 + 4]);
    expect(b.sublabel).toBeNull();
  });

  it('wraps a sublabel wider than its part and keeps every line inside it', () => {
    const l = nodeTextLayout(node({ label: 'bus_pkg', sublabel: 'opcode_e, cmd_t, cmd_u, cmd_rec_t', w: 140 }));
    expect(l.moved).toBe(true);
    expect(l.overflow).toBe(false);
    expect(l.sublabel!.lines).toEqual(['opcode_e, cmd_t, ', 'cmd_u, cmd_rec_t']);
    expect(l.sublabel!.lines.join('')).toBe('opcode_e, cmd_t, cmd_u, cmd_rec_t');
    for (const line of l.sublabel!.lines) expect(sans(line.trimEnd())).toBeLessThanOrEqual(140 - 2 * NODE_TEXT_INSET);
    // Lines are SUBLABEL_LINE apart, the label above them, the block inside the part.
    expect(l.sublabel!.baselines[1] - l.sublabel!.baselines[0]).toBe(SUBLABEL_LINE);
    expect(l.label.baselines[0]).toBeLessThan(l.sublabel!.baselines[0]);
    expect(l.label.baselines[0] - 10).toBeGreaterThanOrEqual(16 + 4);
    expect(l.sublabel!.baselines[1] + 3).toBeLessThanOrEqual(16 + 60 - 4);
  });

  it('wraps a mono label wider than its part (LABEL_LINE apart)', () => {
    const l = nodeTextLayout(node({ label: 'Linking Coverage to the Plan', w: 150 }));
    expect(l.label.lines).toEqual(['Linking Coverage ', 'to the Plan']);
    expect(l.label.baselines[1] - l.label.baselines[0]).toBe(LABEL_LINE);
    expect(l.overflow).toBe(false);
  });

  it('moves a label that meets the tag chip below the chip band', () => {
    // F2E: the step badge of "2. predict" covered the REF chip in a short part.
    const l = nodeTextLayout(node({ label: '2. predict', kind: 'model', w: 112, h: 44 }));
    expect(l.moved).toBe(true);
    const chipBottom = 16 + 5 + 12;
    // The step badge's top (baseline - 11.5) clears the chip.
    expect(l.label.baselines[0] - 11.5).toBeGreaterThanOrEqual(chipBottom);
  });

  it('starts re-placed text below the status badge band when its first line would reach under the badge', () => {
    // I-UVM-5: "uvm_pool #(string,int)" wraps in a 150-wide part whose top right says "global".
    const l = nodeTextLayout(node({ label: 'uvm_pool #(string,int)', sublabel: 'the global object', badge: 'one global', w: 150, h: 70 }));
    expect(l.moved).toBe(true);
    expect(l.label.lines[0]).toBe('uvm_pool ');
    // The first line's ink top (baseline - 0.74 em) clears the badge band (y + 5 .. y + 17).
    expect(l.label.baselines[0] - 0.74 * 11.5).toBeGreaterThanOrEqual(16 + 17);
    // Without a badge the same text is centred in the whole part, higher up.
    const bare = nodeTextLayout(node({ label: 'uvm_pool #(string,int)', sublabel: 'the global object', w: 150, h: 70 }));
    expect(bare.label.baselines[0]).toBeLessThan(l.label.baselines[0]);
  });

  it('flags text that cannot fit, and layoutGridDiagram reports it as node-text-overflow', () => {
    expect(nodeTextLayout(node({ label: 'a_single_word_far_wider_than_the_part', w: 120 })).overflow).toBe(true);
    const l = layoutGridDiagram({ nodes: [cell('a', 0, 0, { label: 'a_single_word_far_wider_than_the_part', sublabel: 'x' })], cellWidth: 120 });
    expect(l.warnings).toEqual([expect.objectContaining({ code: 'node-text-overflow', subject: 'node "a" ("a_single_word_far_wider_than_the_part")' })]);
    expect(nodeTextWarnings(l.nodes)).toHaveLength(1);
  });
});

describe('layoutSequence self-message width', () => {
  const participants = [
    { id: 'sqr', label: 'sequencer' },
    { id: 'drv', label: 'driver' },
  ];

  it('widens the canvas so self-message text on the last lifeline stays inside the viewBox', () => {
    const l = layoutSequence({ participants, messages: [{ kind: 'self', from: 'drv', label: 'drive req on the pins' }] });
    expect(l.columnsWidth).toBe(330);
    const textRight = l.lifelineX.drv + SEQ_SELF_TEXT_DX + '1. drive req on the pins'.length * SEQ_CHAR_W;
    expect(l.width).toBeGreaterThan(textRight);
    expect(l.width).toBeGreaterThan(l.columnsWidth);
    // Without the step prefix the text is shorter.
    expect(layoutSequence({ participants, numbered: false, messages: [{ kind: 'self', from: 'drv', label: 'drive req on the pins' }] }).width).toBeLessThan(l.width);
  });

  it('keeps the column width when no self message needs more room', () => {
    const l = layoutSequence({ participants, messages: [{ from: 'drv', to: 'sqr', label: 'get_next_item(req)' }, { kind: 'self', from: 'sqr', label: 'arbitrate' }] });
    expect(l.width).toBe(l.columnsWidth);
  });
});
