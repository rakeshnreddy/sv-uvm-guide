import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { ArchitectureDiagram, SequenceDiagram, TimingDiagram } from '@/components/mdx/DiagramKit';
import { BlockDiagram, legendEntries, legendItems, nodeKindTags, roleKeyEntries, scrollEdges, whenPhoneOverflows, type DiagramNodeKind } from '@/components/visual-system/BlockDiagram';
import { figureRoleOf } from '@/components/visual-system/figure-colours';
import { SequenceDiagram as BareSequenceDiagram } from '@/components/visual-system/SequenceDiagram';
import { StepWaveform } from '@/components/visual-system/StepWaveform';
import { layoutGridDiagram, layoutSequence, MIN_RENDER_SCALE, scrollMinWidth, NODE_SUBLABEL_FONT, nodeTextLayout, phoneMinWidth, pointAlong, readableMinWidth, smallestSequenceText } from '@/components/visual-system/diagram-layout';
import { textWidth } from '@/components/visual-system/text-metrics';
import { mdxComponents } from '@/generated/mdx-component-registry';

describe('MDX diagram kit', () => {
  it('is registered for lessons', () => {
    expect(mdxComponents).toHaveProperty('ArchitectureDiagram');
    expect(mdxComponents).toHaveProperty('TimingDiagram');
    expect(mdxComponents).toHaveProperty('SequenceDiagram');
  });

  it('ArchitectureDiagram draws a labelled figure with role tags, a legend and a caption', () => {
    render(
      <ArchitectureDiagram
        title="Agent and scoreboard"
        caption="The monitor broadcasts every observed transaction."
        nodes={[
          { id: 'mon', label: 'mon', kind: 'monitor', col: 0, row: 0 },
          { id: 'scb', label: 'scb', kind: 'scoreboard', col: 1, row: 0 },
        ]}
        ports={[{ id: 'ap', node: 'mon', side: 'right', kind: 'analysis_port', label: 'ap' }]}
        edges={[{ from: 'ap', to: 'scb', label: 'write(t)' }]}
      />,
    );
    // A static picture: role="img", named by <title>, described by a generated <desc>.
    const fig = screen.getByRole('img', { name: 'Agent and scoreboard' });
    expect(fig).toHaveAccessibleDescription('Components: MON mon, SCB scb. Connections: mon ap to scb (write(t)).');
    expect(within(fig).getByText('MON')).toBeInTheDocument();
    expect(within(fig).getByText('write(t)')).toBeInTheDocument();
    // The legend lists only what the diagram draws: testbench components, an analysis port and a data line,
    // each with its colour and shape drawn beside the term.
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['testbench', 'analysis port', 'data flow']);
    expect(screen.getByTestId('diagram-legend').querySelectorAll('[aria-hidden]')).toHaveLength(3);
    expect(screen.getByText('The monitor broadcasts every observed transaction.')).toBeInTheDocument();
    expect(screen.queryByTestId('diagram-data-error')).not.toBeInTheDocument();
    // "write(t)" (58 px) over the 64 px column gap hides the arrowhead: an author-facing layout warning, not a data error.
    expect(screen.getByTestId('diagram-layout-warning')).toHaveTextContent(/Edge label "write\(t\)" \(ap → scb\) covers/);
  });

  it('ArchitectureDiagram legend: protocol diagrams show no UVM port symbols, and legend={false} hides it', () => {
    const nodes = [
      { id: 'm', label: 'master', col: 0, row: 0 },
      { id: 'dec', label: 'decoder', col: 1, row: 0 },
      { id: 's', label: 'slave', col: 1, row: 1 },
    ];
    const edges = [
      { from: 'm', to: 'dec', style: 'structural' as const },
      { from: 'dec', to: 's', style: 'control' as const, label: 'HSEL' },
    ];
    const { unmount } = render(<ArchitectureDiagram title="AHB-Lite" caption="c" nodes={nodes} edges={edges} />);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['control', 'connection (no direction)']);
    expect(screen.queryByText('port')).not.toBeInTheDocument();
    // Nodes with no role carry no meaning, so they add no legend term.
    expect(screen.queryByText('testbench')).not.toBeInTheDocument();
    expect(screen.queryByText(/causal/)).not.toBeInTheDocument();
    unmount();
    render(<ArchitectureDiagram title="AHB-Lite" caption="c" nodes={nodes} edges={edges} legend={false} />);
    expect(screen.queryByTestId('diagram-legend')).not.toBeInTheDocument();
    expect(legendItems([{ kind: 'port' }, { kind: 'analysis_imp' }], [{ style: 'causal' }])).toEqual(['port', 'imp', 'causal / call order']);
    expect(legendItems([], [], [{ kind: 'dut' }, { kind: 'driver' }, { kind: 'interface' }, { kind: 'reg' }, { kind: 'generic' }])).toEqual([
      'design',
      'testbench',
      'interface',
      'register model',
    ]);
  });

  it('ArchitectureDiagram draws exactly the edge routes the geometry checks measure', () => {
    const spec = {
      nodes: [
        { id: 'a', label: 'a', col: 0, row: 0 },
        { id: 'b', label: 'b', col: 1, row: 0 },
        { id: 'c', label: 'c', col: 2, row: 0 },
        { id: 't', label: 't', col: 1, row: 1 },
      ],
      edges: [
        { from: 'a', to: 't' },
        { from: 'b', to: 't', via: [[1, 0.5]] as [number, number][] },
        { from: 'c', to: 't', label: 'x' },
      ],
    };
    for (const spreadAnchors of [false, true]) {
      const { container, unmount } = render(<ArchitectureDiagram title="Routes" caption="c" {...spec} spreadAnchors={spreadAnchors} />);
      const drawn = [...container.querySelectorAll('polyline')].map((p) => p.getAttribute('points'));
      const measured = layoutGridDiagram({ ...spec, spreadAnchors }).routes.map((r) => r.map((p) => p.join(',')).join(' '));
      expect(drawn).toEqual(measured);
      unmount();
    }
  });

  it('ArchitectureDiagram keeps narrow diagrams as before and lets wide ones scroll at a readable scale', () => {
    const narrow = [{ id: 'a', label: 'a', col: 0, row: 0 }];
    const { container, unmount } = render(<ArchitectureDiagram title="Narrow" caption="c" nodes={narrow} />);
    // 16 + 150 + 16 = 182 units: min(width, 360) as always, and no scroll region.
    expect(container.querySelector('svg')).toHaveStyle({ minWidth: '182px' });
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    unmount();

    const wide = [0, 1, 2, 3].map((col) => ({ id: `n${col}`, label: `n${col}`, col, row: 0 }));
    const layout = layoutGridDiagram({ nodes: wide });
    expect(layout.width).toBe(824);
    render(<ArchitectureDiagram title="Wide" caption="c" nodes={wide} />);
    const region = screen.getByRole('region', { name: 'Scrollable diagram: Wide' });
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region.querySelector('svg')).toHaveStyle({ minWidth: `${readableMinWidth(824)}px` });
    expect(readableMinWidth(824)).toBe(742);
  });

  it('ArchitectureDiagram sets a floor that keeps its smallest text at 11 px in a frame narrower than 606 px', () => {
    // Untagged parts with no edge labels: the smallest text is the 11.5 px label.
    const wide = [0, 1, 2, 3].map((col) => ({ id: `n${col}`, label: `n${col}`, col, row: 0 }));
    const { container, unmount } = render(<ArchitectureDiagram title="Wide" caption="c" nodes={wide} />);
    const svg = container.querySelector('svg')!;
    // The inline minWidth (a frame of 606 px or more) is unchanged; the floor is a variable read by a kit-narrow class.
    expect(svg).toHaveStyle({ minWidth: '742px' });
    expect(svg.style.getPropertyValue('--kit-phone-min-w')).toBe(`${phoneMinWidth(824, 11.5)}px`);
    expect(svg).toHaveClass('kit-narrow:!min-w-[var(--kit-phone-min-w)]');
    const frame = svg.parentElement!;
    expect(frame).toHaveAttribute('data-phone-floor');
    expect(frame).toHaveClass('[scrollbar-width:thin]');
    // The floor goes by the frame's own width: the wrapper in the figure is the container the kit variants query.
    const cue = container.querySelector('[data-scroll-cue]')!;
    expect(cue).toHaveClass('[container-name:kit-frame]', '[container-type:inline-size]');
    expect(cue).toContainElement(svg);
    expect(cue.parentElement!.tagName).toBe('FIGURE');
    unmount();

    // A tagged part with a sublabel: the 9 px tag chip sets the floor (11 / 9 of the width).
    const tagged = [{ id: 'd', label: 'drv', kind: 'driver' as const, sublabel: 'drives pins', col: 0, row: 0 }];
    const l = layoutGridDiagram({ nodes: tagged });
    const { container: c2 } = render(<ArchitectureDiagram title="Tagged" caption="c" nodes={tagged} />);
    expect(c2.querySelector('svg')!.style.getPropertyValue('--kit-phone-min-w')).toBe(`${Math.ceil((l.width * 11) / 9)}px`);
  });

  it('BlockDiagram used directly (interactives) has no phone floor, scrollbar or hint', () => {
    const { container } = render(<BlockDiagram title="Direct" width={600} height={100} nodes={[{ id: 'a', label: 'a', kind: 'generic', x: 10, y: 10, w: 100, h: 40 }]} />);
    const svg = container.querySelector('svg')!;
    expect(svg.style.getPropertyValue('--kit-phone-min-w')).toBe('');
    expect(svg.getAttribute('class')).not.toMatch(/kit-phone-min-w/);
    expect(svg.parentElement).not.toHaveAttribute('data-phone-floor');
    expect(container.querySelector('[data-scroll-hint]')).toBeNull();
    // Today's DOM: the scroll div sits straight in the figure, with no cue wrapper or fades.
    expect(svg.parentElement!.parentElement!.tagName).toBe('FIGURE');
    expect(container.querySelector('[data-scroll-cue], [data-scroll-fade]')).toBeNull();
  });

  describe('node text fit (the kit only)', () => {
    // F2A structs-unions-enums "One package, shared by both sides of the bus": a 140-wide part.
    const busPkg = [
      { id: 'pkg', label: 'bus_pkg', sublabel: 'opcode_e, cmd_t, cmd_u, cmd_rec_t', col: 0, row: 0 },
      { id: 'drv', label: '2. predict', kind: 'model' as const, col: 1, row: 0 },
      { id: 'ok', label: 'fits', sublabel: 'one line', kind: 'driver' as const, col: 2, row: 0 },
    ];
    const texts = (c: HTMLElement) => [...c.querySelectorAll('svg text')].map((t) => t.textContent);

    it('wraps a sublabel wider than its part into tspans, keeping the text of every <text> unchanged', () => {
      const { container } = render(<ArchitectureDiagram title="Pkg" caption="c" nodes={busPkg} cellWidth={140} cellHeight={52} />);
      const sub = [...container.querySelectorAll('svg text')].find((t) => t.textContent === 'opcode_e, cmd_t, cmd_u, cmd_rec_t')!;
      const lines = [...sub.children].filter((e) => e.localName === 'tspan');
      expect(lines.map((t) => t.textContent)).toEqual(['opcode_e, cmd_t, ', 'cmd_u, cmd_rec_t']);
      const layout = layoutGridDiagram({ nodes: busPkg, cellWidth: 140, cellHeight: 52 });
      const fit = nodeTextLayout(layout.nodes[0]);
      expect(lines.map((t) => Number(t.getAttribute('y')))).toEqual(fit.sublabel!.baselines);
      // A line that ends with its break's space is anchored half a space right, so its words centre on the part.
      expect(lines.map((t) => Number(t.getAttribute('x')))).toEqual(fit.sublabel!.xs);
      expect(fit.sublabel!.xs[0] - fit.cx).toBeCloseTo((textWidth('opcode_e, cmd_t, ', NODE_SUBLABEL_FONT) - textWidth('opcode_e, cmd_t,', NODE_SUBLABEL_FONT)) / 2);
      expect(fit.sublabel!.xs[1]).toBe(fit.cx);
      // Every <text> carries exactly the words it carried before: label, tag, sublabel.
      expect(texts(container)).toEqual(expect.arrayContaining(['bus_pkg', 'opcode_e, cmd_t, cmd_u, cmd_rec_t', 'REF', '2. predict', 'DRV', 'fits', 'one line']));
      expect(layout.warnings).toEqual([]);
    });

    it('keeps a wrapped step number on its badge: the number stays with the next word, badge and digits read one string', () => {
      const nodes = [
        { id: 'reg', label: '1. create the registry', col: 0, row: 0 },
        { id: 'fork', label: '2. fork the tasks now', col: 1, row: 0 },
      ];
      const { container } = render(<ArchitectureDiagram title="Steps" caption="c" nodes={nodes} cellWidth={120} cellHeight={60} />);
      const layout = layoutGridDiagram({ nodes, cellWidth: 120, cellHeight: 60 });
      for (const [i, step] of [[0, '1'], [1, '2']] as const) {
        const fit = nodeTextLayout(layout.nodes[i]);
        expect(fit.label.lines.length).toBeGreaterThan(1);
        expect(fit.label.lines[0]).toMatch(new RegExp(`^${step}\\. \\S`));
        const label = [...container.querySelectorAll('svg text')].find((t) => t.textContent === nodes[i].label)!;
        const first = [...label.children].find((e) => e.localName === 'tspan')!;
        // The digits are drawn in the badge's contrast colour, so the badge must be there under them.
        expect(first.querySelector('tspan')!.textContent).toBe(step);
        const badge = container.querySelector(`[data-step-badge="${step}"]`)!;
        expect(badge).not.toBeNull();
        // Badge centred on the digits of the line as the browser lays it out: the line, with the space
        // it ends with, centred at its own x (0.6 em mono per character, 6.9 at 11.5 px).
        const x = Number(first.getAttribute('x'));
        const digitsCentre = x - (fit.label.lines[0].length * 6.9) / 2 + (step.length * 6.9) / 2;
        expect(Number(badge.getAttribute('x')) + Number(badge.getAttribute('width')) / 2).toBeCloseTo(digitsCentre);
        // The visible words (without the trailing space) centre on the part.
        expect(x - (fit.label.lines[0].length - fit.label.lines[0].trimEnd().length) * 6.9 / 2).toBeCloseTo(fit.cx);
      }
      expect(texts(container)).toEqual(expect.arrayContaining(['1. create the registry', '2. fork the tasks now']));
    });

    it('moves a label whose step badge meets the tag chip below the chip band, the badge with it', () => {
      // F2E "The self-checking loop": "2. predict" in a short REF part.
      const nodes = [{ id: 'ref', label: '2. predict', kind: 'model' as const, col: 0, row: 0 }];
      const { container } = render(<ArchitectureDiagram title="Loop" caption="c" nodes={nodes} cellWidth={112} cellHeight={44} />);
      const ref = layoutGridDiagram({ nodes, cellWidth: 112, cellHeight: 44 }).nodes[0];
      const badge = container.querySelector('[data-step-badge="2"]')!;
      expect(Number(badge.getAttribute('y'))).toBeGreaterThanOrEqual(ref.y + 5 + 12);
      const label = [...container.querySelectorAll('svg text')].find((t) => t.textContent === '2. predict')!;
      expect(Number(badge.getAttribute('y'))).toBe(Number([...label.children].find((e) => e.localName === 'tspan')!.getAttribute('y')) - 15 + 3.5);
    });

    it('draws a part whose text fits exactly as before: one <text>, no tspan, the old baselines', () => {
      const { container } = render(<ArchitectureDiagram title="Pkg" caption="c" nodes={busPkg} cellWidth={140} cellHeight={52} />);
      const ok = layoutGridDiagram({ nodes: busPkg, cellWidth: 140, cellHeight: 52 }).nodes[2];
      const label = [...container.querySelectorAll('svg text')].find((t) => t.textContent === 'fits')!;
      const sub = [...container.querySelectorAll('svg text')].find((t) => t.textContent === 'one line')!;
      expect(label.querySelector('tspan')).toBeNull();
      expect(sub.querySelector('tspan')).toBeNull();
      expect(Number(label.getAttribute('y'))).toBe(ok.y + ok.h / 2 - 2);
      expect(Number(sub.getAttribute('y'))).toBe(ok.y + ok.h / 2 + 13);
    });

    it('leaves BlockDiagram used directly (interactives) untouched: no wrap, no move', () => {
      const nodes = [{ id: 'pkg', label: 'bus_pkg', sublabel: 'opcode_e, cmd_t, cmd_u, cmd_rec_t', kind: 'model' as const, x: 16, y: 16, w: 140, h: 52 }];
      const { container } = render(<BlockDiagram title="Direct" width={200} height={100} nodes={nodes} />);
      const sub = [...container.querySelectorAll('svg text')].find((t) => t.textContent === 'opcode_e, cmd_t, cmd_u, cmd_rec_t')!;
      expect(sub.querySelector('tspan')).toBeNull();
      expect(Number(sub.getAttribute('y'))).toBe(16 + 26 + 13);
    });
  });

  it('ArchitectureDiagram draws each edge label where the layout places it; BlockDiagram used directly keeps the middle', () => {
    // A pill that would sit on the container's top border at the middle of its line (F1C "built on").
    const spec = {
      nodes: [
        { id: 'pkg', label: 'uvm_pkg', col: 1, row: 0 },
        { id: 'sv', label: 'SystemVerilog', col: 0, row: 1, colSpan: 2, container: true },
        { id: 'verif', label: 'verification half', col: 1, row: 1 },
      ],
      edges: [{ from: 'pkg', to: 'verif', style: 'structural' as const, label: 'built on' }],
      gapY: 56,
    };
    const layout = layoutGridDiagram(spec);
    const at = layout.labelAt[0]!;
    expect(at).not.toEqual(pointAlong(layout.routes[0], 0.5));
    const { container, unmount } = render(<ArchitectureDiagram title="Pill" caption="c" {...spec} />);
    const pillText = [...container.querySelectorAll('svg text')].find((t) => t.textContent === 'built on')!;
    expect([Number(pillText.getAttribute('x')), Number(pillText.getAttribute('y')) - 3]).toEqual(at);
    // The line is drawn exactly as before: only the pill moves.
    expect(container.querySelector('polyline')!.getAttribute('points')).toBe(layout.routes[0].map((p) => p.join(',')).join(' '));
    unmount();
    const direct = render(<BlockDiagram title="Direct" width={layout.width} height={layout.height} nodes={layout.nodes} edges={layout.edges} />);
    const directText = [...direct.container.querySelectorAll('svg text')].find((t) => t.textContent === 'built on')!;
    expect([Number(directText.getAttribute('x')), Number(directText.getAttribute('y')) - 3]).toEqual(pointAlong(layout.routes[0], 0.5));
  });

  describe('scroll frame measurement', () => {
    afterEach(() => {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    });

    it('becomes a focusable region only while its content actually overflows', () => {
      class FakeResizeObserver {
        observe() {}
        disconnect() {}
      }
      vi.stubGlobal('ResizeObserver', FakeResizeObserver);
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300);
      const scrollWidth = vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(360);
      const { unmount } = render(<ArchitectureDiagram title="Narrow but overflowing" caption="c" nodes={[{ id: 'a', label: 'a', col: 0, row: 0 }]} />);
      expect(screen.getByRole('region', { name: 'Scrollable diagram: Narrow but overflowing' })).toHaveAttribute('tabindex', '0');
      unmount();
      // A wide diagram on a wide screen does not overflow: no extra tab stop.
      scrollWidth.mockReturnValue(300);
      render(<ArchitectureDiagram title="Wide on desktop" caption="c" nodes={[0, 1, 2, 3].map((col) => ({ id: `n${col}`, label: 'n', col, row: 0 }))} />);
      expect(screen.queryByRole('region')).not.toBeInTheDocument();
    });

    const wideNodes = [0, 1, 2, 3].map((col) => ({ id: `n${col}`, label: 'n', col, row: 0 }));

    it('renders the hint and the edge fades for every phone-floor figure, and lets CSS decide when they show', () => {
      class FakeResizeObserver {
        observe() {}
        disconnect() {}
      }
      vi.stubGlobal('ResizeObserver', FakeResizeObserver);
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(360);
      const scrollWidth = vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(789);
      const { container, unmount } = render(<ArchitectureDiagram title="Wide on a phone" caption="c" nodes={wideNodes} />);
      const hint = container.querySelector('[data-scroll-hint]') as HTMLElement;
      expect(hint).toHaveTextContent(/^Scroll for the rest →$/);
      // Decorative (the region's name already says it scrolls), never printed, never shown in a frame of 606 px or more.
      expect(hint).toHaveAttribute('aria-hidden', 'true');
      expect(hint).toHaveClass('print:hidden', 'kit-wide:hidden');
      // Its line (28 px, as before) is a padding that is 0 unless the frame is narrower than the drawing's phone width.
      expect(hint.style.paddingTop).toBe(whenPhoneOverflows('1.75rem'));
      expect(whenPhoneOverflows('1.75rem')).toBe('clamp(0px, calc((var(--kit-phone-min-w) + var(--kit-stage-px) - 100% - 1px) * 1000), 1.75rem)');
      // The wrapper carries the drawing's phone width, the same one its svg uses.
      const cue = container.querySelector('[data-scroll-cue]') as HTMLElement;
      const svg = container.querySelector('svg')!;
      expect(cue.style.getPropertyValue('--kit-phone-min-w')).toBe(svg.style.getPropertyValue('--kit-phone-min-w'));
      // Two fades over the frame's edges: no space, no pointer events, hidden from assistive technology and print.
      const fades = [...container.querySelectorAll('[data-scroll-fade]')] as HTMLElement[];
      expect(fades.map((f) => f.getAttribute('data-scroll-fade'))).toEqual(['left', 'right']);
      for (const f of fades) {
        expect(f).toHaveAttribute('aria-hidden', 'true');
        expect(f).toHaveClass('pointer-events-none', 'absolute', 'print:hidden');
        // Measured and overflowing: the fade is the cue in a wide frame too.
        expect(f).not.toHaveClass('kit-wide:hidden');
        expect(f.style.maxWidth).toBe(whenPhoneOverflows('1.5rem'));
      }
      // At the start: the right fade shows, the left one does not.
      expect(fades[0]).toHaveClass('opacity-0');
      expect(fades[1]).toHaveClass('opacity-100');
      // No animation unless the reader allows motion.
      expect(hint.firstElementChild!.className).toMatch(/(^| )motion-safe:transition-opacity( |$)/);
      expect(hint.firstElementChild!.className).not.toMatch(/(^| )transition/);
      unmount();
      // The same markup when the drawing fits: CSS gives the line and the fades no size.
      scrollWidth.mockReturnValue(360);
      const { container: c2, unmount: u2 } = render(<ArchitectureDiagram title="Wide on desktop" caption="c" nodes={wideNodes} />);
      expect(c2.querySelector('[data-scroll-hint]')).toHaveTextContent('Scroll for the rest →');
      expect(c2.querySelectorAll('[data-scroll-fade]')).toHaveLength(2);
      for (const f of c2.querySelectorAll('[data-scroll-fade]')) expect(f).toHaveClass('kit-wide:hidden');
      u2();
      // The sequence kit takes the same cues.
      scrollWidth.mockReturnValue(900);
      const { container: c3 } = render(
        <SequenceDiagram title="Seq" caption="c" participants={[{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }]} messages={[{ from: 'a', to: 'b', label: 'm' }]} />,
      );
      expect(c3.querySelector('[data-scroll-hint]')).toHaveTextContent('Scroll for the rest →');
      expect(c3.querySelectorAll('[data-scroll-fade]')).toHaveLength(2);
      expect((c3.querySelector('[data-scroll-cue]') as HTMLElement).style.getPropertyValue('--kit-phone-min-w')).toBe(c3.querySelector('svg')!.style.getPropertyValue('--kit-phone-min-w'));
    });

    it('reserves the hint line from the server render and hydrates it unchanged, measured or not (no insertion after load)', () => {
      const server = renderToString(<ArchitectureDiagram title="Unmeasured" caption="c" nodes={wideNodes} />);
      expect(server).toContain('data-scroll-hint');
      expect(server).toContain('Scroll for the rest →');
      expect(server.match(/data-scroll-fade/g)).toHaveLength(2);
      // Before a measurement no fade shows in a wide frame, where most drawings fit.
      expect(server.match(/kit-wide:hidden/g)).toHaveLength(3);
      // Hydrating that markup (the first client render, before any measurement) finds nothing to change: no hydration warning.
      for (const observer of [undefined, class { observe() {} disconnect() {} }]) {
        vi.stubGlobal('ResizeObserver', observer);
        const host = document.createElement('div');
        host.innerHTML = server;
        document.body.appendChild(host);
        const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
        const recoverable: unknown[] = [];
        act(() => {
          hydrateRoot(host, <ArchitectureDiagram title="Unmeasured" caption="c" nodes={wideNodes} />, { onRecoverableError: (e) => recoverable.push(e) });
        });
        expect(errors).not.toHaveBeenCalled();
        expect(recoverable).toEqual([]);
        errors.mockRestore();
        // The hint was in the server markup, so hydration inserted nothing.
        expect(host.querySelectorAll('[data-scroll-hint]')).toHaveLength(1);
        // Unmeasured, the region trusts initiallyScrolls as before (measured in jsdom, the frame is 0 wide and does not overflow).
        if (!observer) expect(within(host).getByRole('region', { name: 'Scrollable diagram: Unmeasured' })).toBeInTheDocument();
        host.remove();
      }
    });

    it('fades the hint and the right fade out at the scrolled end, keeping the line, and shows the left fade once scrolled', () => {
      class FakeResizeObserver {
        observe() {}
        disconnect() {}
      }
      vi.stubGlobal('ResizeObserver', FakeResizeObserver);
      vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
        cb(0);
        return 0;
      });
      vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(360);
      vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(789);
      const { container } = render(<ArchitectureDiagram title="Scrolled" caption="c" nodes={wideNodes} />);
      const frame = screen.getByRole('region', { name: 'Scrollable diagram: Scrolled' });
      const hint = container.querySelector('[data-scroll-hint]') as HTMLElement;
      const line = hint.firstElementChild as HTMLElement;
      const [left, right] = [...container.querySelectorAll('[data-scroll-fade]')] as HTMLElement[];
      const scrollTo = (x: number) => act(() => {
        frame.scrollLeft = x;
        fireEvent.scroll(frame);
      });
      scrollTo(200);
      expect([left, right, line].map((e) => e.classList.contains('opacity-100'))).toEqual([true, true, true]);
      scrollTo(429);
      expect(left).toHaveClass('opacity-100');
      expect(right).toHaveClass('opacity-0');
      expect(line).toHaveClass('opacity-0');
      // The line keeps its reserved height: only its opacity changes.
      expect(hint.style.paddingTop).toBe(whenPhoneOverflows('1.75rem'));
      expect(hint).not.toHaveClass('hidden');
      scrollTo(0);
      expect(left).toHaveClass('opacity-0');
      expect(right).toHaveClass('opacity-100');
      expect(line).toHaveClass('opacity-100');
    });

    it('scrollEdges: the start within 1 px, the end within 1 px of the last scroll position, and never an end without overflow', () => {
      expect(scrollEdges({ scrollLeft: 0, scrollWidth: 789, clientWidth: 360 })).toEqual({ atStart: true, atEnd: false });
      expect(scrollEdges({ scrollLeft: 1, scrollWidth: 789, clientWidth: 360 })).toEqual({ atStart: true, atEnd: false });
      expect(scrollEdges({ scrollLeft: 2, scrollWidth: 789, clientWidth: 360 })).toEqual({ atStart: false, atEnd: false });
      expect(scrollEdges({ scrollLeft: 428, scrollWidth: 789, clientWidth: 360 })).toEqual({ atStart: false, atEnd: true });
      expect(scrollEdges({ scrollLeft: 0, scrollWidth: 360, clientWidth: 360 })).toEqual({ atStart: true, atEnd: false });
    });
  });

  it('ArchitectureDiagram shows data errors on the page', () => {
    render(<ArchitectureDiagram title="Broken" caption="c" nodes={[{ id: 'a', label: 'a', col: 0, row: 0 }]} edges={[{ from: 'a', to: 'missing' }]} />);
    expect(screen.getByTestId('diagram-data-error')).toHaveTextContent(/unknown node or port "missing"/);
  });

  it('SequenceDiagram has an accessible name, numbered steps and a text version', () => {
    render(
      <SequenceDiagram
        title="Sequencer-driver handshake"
        caption="The driver pulls; the sequence waits for the grant."
        participants={[
          { id: 'sqr', label: 'sequencer', kind: 'sequencer' },
          { id: 'drv', label: 'driver', kind: 'driver' },
        ]}
        messages={[
          { from: 'drv', to: 'sqr', label: 'get_next_item(req)' },
          { kind: 'return', from: 'sqr', to: 'drv', label: 'req' },
          { kind: 'async', from: 'drv', to: 'sqr', label: 'item_done()' },
        ]}
      />,
    );
    expect(screen.getByRole('img', { name: 'Sequencer-driver handshake' })).toBeInTheDocument();
    expect(screen.getByText('1. driver calls sequencer: get_next_item(req)')).toBeInTheDocument();
    expect(screen.getByText('2. sequencer returns to driver: req')).toBeInTheDocument();
    expect(screen.getByText('3. driver sends (no wait) to sequencer: item_done()')).toBeInTheDocument();
    expect(screen.getByText('The driver pulls; the sequence waits for the grant.')).toBeInTheDocument();
  });

  it('SequenceDiagram widens for self-message text on the last lifeline without shrinking the lifelines on a phone', () => {
    const participants = [
      { id: 'sqr', label: 'sequencer' },
      { id: 'drv', label: 'driver' },
    ];
    const { container } = render(
      <SequenceDiagram title="Drive" caption="c" participants={participants} messages={[{ kind: 'self', from: 'drv', label: 'drive req on the pins' }]} />,
    );
    const svg = container.querySelector('svg')!;
    const width = Number(svg.getAttribute('viewBox')!.split(' ')[2]);
    expect(width).toBeGreaterThan(330);
    // Same scale as the 330-unit, 320-px floor it had before; the extra width scrolls.
    expect(svg).toHaveStyle({ minWidth: `${Math.round((320 * width) / 330)}px` });
    // In a frame narrower than 606 px its smallest text (the 10.5 px message) draws at 11 px.
    expect(smallestSequenceText(participants, [{ kind: 'self' }])).toBe(10.5);
    expect(svg.style.getPropertyValue('--kit-phone-min-w')).toBe(`${Math.max(Math.round((320 * width) / 330), Math.ceil((width * 11) / 10.5))}px`);
    expect(svg).toHaveClass('kit-narrow:!min-w-[var(--kit-phone-min-w)]');
    expect(svg.parentElement).toHaveAttribute('data-phone-floor');
  });

  it('SequenceDiagram stays whole where it fits its frame and scrolls at MIN_RENDER_SCALE where it does not', () => {
    // Where the frame (100%) is at least the first width the subtraction is 0 or less, so the first width stands; the
    // browser does the arithmetic, and this checks the rule it is given.
    const minWidthOf = (container: HTMLElement) => container.querySelector('svg')!.style.minWidth;
    const widthOf = (container: HTMLElement) => Number(container.querySelector('svg')!.getAttribute('viewBox')!.split(' ')[2]);
    const participants = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id) => ({ id, label: `participant ${id}` }));
    const messages = participants.slice(1).map((p, i) => ({ from: participants[i].id, to: p.id, label: 'write(tr) with a long label' }));
    expect(scrollMinWidth(840, 1044)).toBe('max(840px, min(1044px, (840px - 100%) * 1000))');
    expect(scrollMinWidth(840, 800)).toBe(840);

    const { container, unmount } = render(<SequenceDiagram title="Seven" caption="c" participants={participants} messages={messages} />);
    const wide = Math.ceil(widthOf(container) * MIN_RENDER_SCALE);
    expect(wide).toBeGreaterThan(840);
    expect(minWidthOf(container)).toBe(scrollMinWidth(840, wide));
    unmount();

    // Inside an interactive (no phone floor) the drawing shrinks as before.
    const { container: bare } = render(<BareSequenceDiagram title="Seven" participants={participants} messages={messages} />);
    expect(minWidthOf(bare)).toBe('840px');
  });

  it('TimingDiagram renders signals and flags values that do not fit the edge count', () => {
    render(
      <TimingDiagram
        title="Valid/ready"
        caption="A transfer happens at an edge where VALID and READY are both 1."
        edges={4}
        signals={[
          { name: 'clk', kind: 'clock' },
          { name: 'valid', kind: 'bit', values: [0, 1, 1, 0] },
          { name: 'ready', kind: 'bit', values: [0, 0, 1, 0, 1] },
        ]}
        markers={[{ edge: 2, tone: 'pass', label: 'transfer at edge 2' }]}
      />,
    );
    expect(screen.getAllByText('valid').length).toBeGreaterThan(0);
    expect(screen.getByTestId('diagram-data-error')).toHaveTextContent(/"ready" has 5 values but the diagram has 4 edges/);
  });
});

describe('figure colours and marks (DESIGN.md section 13)', () => {
  const box = { x: 10, y: 10, w: 120, h: 40 };

  it('draws a numbered step on a filled badge without changing the label text', () => {
    const { container } = render(
      <BlockDiagram
        title="Loop"
        width={300}
        height={120}
        nodes={[
          { id: 'a', label: '1. drive', kind: 'generic', ...box },
          { id: 'b', label: 'plain', kind: 'generic', ...box, x: 160 },
        ]}
        edges={[{ id: 'e', from: 'a', to: 'b', style: 'data', label: '12. go' }]}
      />,
    );
    const badges = [...container.querySelectorAll('[data-step-badge]')].map((b) => b.getAttribute('data-step-badge'));
    expect(badges).toEqual(['1', '12']);
    // The text is exactly the label, so its measured width is unchanged.
    expect([...container.querySelectorAll('text')].map((t) => t.textContent)).toEqual(expect.arrayContaining(['1. drive', 'plain', '12. go']));
    // Badge centred on the digits of the middle-anchored 11.5 px mono label (0.6 em per character).
    const badge = container.querySelector('[data-step-badge="1"]')!;
    const start = 70 - (8 * 6.9) / 2;
    expect(Number(badge.getAttribute('x')) + Number(badge.getAttribute('width')) / 2).toBeCloseTo(start + 6.9 / 2);
  });

  it('draws control amber only where it touches a testbench node', () => {
    const nodes = [
      { id: 'dec', label: 'decoder', kind: 'generic' as const, ...box },
      { id: 's', label: 'slave', kind: 'generic' as const, ...box, x: 160 },
      { id: 'drv', label: 'drv', kind: 'driver' as const, ...box, y: 70 },
    ];
    const ports = [{ id: 'drv.p', nodeId: 'drv', side: 'right' as const, offset: 0.5, kind: 'port' as const }];
    const edges = [
      { id: 'sel', from: 'dec', to: 's', style: 'control' as const },
      { id: 'pull', from: 'drv.p', to: 's', style: 'control' as const },
    ];
    const { container } = render(<BlockDiagram title="C" width={300} height={130} nodes={nodes} ports={ports} edges={edges} showLegend />);
    const lines = [...container.querySelectorAll('polyline')];
    expect(lines[0].getAttribute('class')).toContain('stroke-foreground/75');
    expect(lines[0].getAttribute('marker-end')).toMatch(/-open-controlPlain\)$/);
    expect(lines[1].getAttribute('class')).toContain('stroke-fig-amber');
    // The legend shows both colours the control line takes in this figure.
    expect(legendEntries(ports, edges, nodes).find((e) => e.type === 'edge')).toMatchObject({ style: 'control', tones: ['controlPlain', 'control'] });
    expect(container.querySelectorAll('[data-legend-tone]')).toHaveLength(2);
    expect(legendEntries([], [{ style: 'control' }])).toEqual([{ type: 'edge', style: 'control', text: 'control', tones: ['control'] }]);
  });

  it('marks ok and error with a check and a cross, rings a selection in the neutral, and leaves nested containers unfilled', () => {
    const { container } = render(
      <BlockDiagram
        title="S"
        width={400}
        height={200}
        selectedId="ok"
        onSelect={() => {}}
        nodes={[
          { id: 'env', label: 'env', kind: 'env', x: 5, y: 5, w: 390, h: 190, container: true },
          { id: 'agt', label: 'agt', kind: 'agent', x: 15, y: 30, w: 200, h: 150, container: true },
          { id: 'ok', label: 'read', kind: 'generic', x: 30, y: 60, w: 100, h: 40, state: 'ok' },
          { id: 'bad', label: 'trap', kind: 'generic', x: 250, y: 60, w: 100, h: 40, state: 'error' },
        ]}
      />,
    );
    expect([...container.querySelectorAll('[data-state-mark]')].map((m) => m.getAttribute('data-state-mark'))).toEqual(['ok', 'error']);
    const rings = [...container.querySelectorAll('rect.fig-ring')];
    expect(rings.some((r) => r.getAttribute('class')!.includes('stroke-foreground') && r.getAttribute('class')!.includes('opacity-100'))).toBe(true);
    expect(rings.every((r) => !r.getAttribute('class')!.includes('stroke-ring'))).toBe(true);
    const containerBoxes = [...container.querySelectorAll('rect[stroke-dasharray="6 4"]')].map((r) => r.getAttribute('class'));
    expect(containerBoxes[0]).toContain('fill-fig-amber/[0.04]');
    expect(containerBoxes[1]).toContain('fill-none');
  });

  it('StepWaveform: unique hatch ids, a quiet clock, and no cyan fill stacked under the cursor', () => {
    const snaps = [
      { clk: 0, d: 1 },
      { clk: 1, d: 'X' },
      { clk: 0, d: 1 },
    ];
    const { container } = render(
      <>
        <StepWaveform signals={['clk', 'd']} bitSignals={['clk', 'd']} snapshots={snaps} currentIndex={0} axisLabel="a" />
        <StepWaveform signals={['clk', 'd']} bitSignals={['clk', 'd']} snapshots={snaps} currentIndex={2} axisLabel="b" />
      </>,
    );
    const ids = [...container.querySelectorAll('pattern')].map((p) => p.id);
    expect(new Set(ids).size).toBe(2);
    const first = container.querySelectorAll('svg')[0];
    // clk is never cyan; d is high at steps 1 and 3, but step 1 sits under the cursor.
    expect(first.querySelectorAll('line.stroke-muted-foreground\\/80').length).toBeGreaterThan(0);
    expect(first.querySelectorAll('rect.fill-fig-cyan-fill:not([class*="stroke"])')).toHaveLength(1);
  });
});

describe('diagram frames are quiet liquid glass (DESIGN.md section 12)', () => {
  const nodes = [
    { id: 'm', label: 'master', col: 0, row: 0 },
    { id: 's', label: 'slave', col: 1, row: 0 },
  ];
  it.each([
    ['ArchitectureDiagram', () => <ArchitectureDiagram title="A" caption="c" nodes={nodes} edges={[{ from: 'm', to: 's' }]} />],
    ['TimingDiagram', () => <TimingDiagram title="T" caption="c" edges={2} signals={[{ name: 'clk', kind: 'clock' }]} />],
    [
      'SequenceDiagram',
      () => (
        <SequenceDiagram
          title="S"
          caption="c"
          participants={[{ id: 'a', label: 'a' }, { id: 'b', label: 'b' }]}
          messages={[{ from: 'a', to: 'b', label: 'go' }]}
        />
      ),
    ],
  ])('%s', (_name, draw) => {
    const { container } = render(draw());
    const frame = container.querySelector('.glass-liquid');
    expect(frame).not.toBeNull();
    expect(frame).toContainElement(container.querySelector('svg'));
    expect(container.innerHTML).not.toContain('bg-background/40');
  });
});

describe('text-free colour roles (DESIGN.md section 13, "Assigning roles in lessons")', () => {
  const gridNodes = [
    { id: 'm', label: 'Master', sublabel: 'HADDR out', kind: 'generic' as const, col: 0, row: 0 },
    { id: 'dec', label: 'Decoder', col: 1, row: 0 },
    { id: 'bus', label: 'AHB bus', kind: 'generic' as const, col: 0, row: 1, colSpan: 2 },
    { id: 'top', label: 'SoC', col: 0, row: 0, colSpan: 2, rowSpan: 2, container: true },
  ];
  const gridEdges = [
    { from: 'm', to: 'dec', style: 'control' as const, label: 'HSEL' },
    { from: 'm', to: 'bus', style: 'data' as const, label: 'HADDR' },
  ];
  const withRoles = [
    { ...gridNodes[0], role: 'testbench' as const },
    { ...gridNodes[1], role: 'design' as const },
    gridNodes[2],
    { ...gridNodes[3], role: 'design' as const },
  ];

  /** Every <text> with its position and content, and every shape's geometry, in document order. */
  const geometry = (root: Element) => ({
    text: [...root.querySelectorAll('text')].map((t) => [t.getAttribute('x'), t.getAttribute('y'), t.textContent, t.getAttribute('text-anchor')]),
    rects: [...root.querySelectorAll('svg rect')].map((r) => ['x', 'y', 'width', 'height'].map((a) => r.getAttribute(a))),
    lines: [...root.querySelectorAll('polyline, line, path')].map((p) => p.getAttribute('points') ?? p.getAttribute('d') ?? ['x1', 'y1', 'x2', 'y2'].map((a) => p.getAttribute(a)).join(',')),
    viewBox: root.querySelector('svg')!.getAttribute('viewBox'),
  });

  it('keeps the layout identical with and without roles', () => {
    const plain = layoutGridDiagram({ nodes: gridNodes, edges: gridEdges });
    const roled = layoutGridDiagram({ nodes: withRoles, edges: gridEdges });
    const strip = (l: typeof plain) => ({ ...l, nodes: l.nodes.map(({ role: _role, ...n }) => n) });
    expect(strip(roled)).toEqual(strip(plain));
    expect(roled.problems).toEqual([]);
    expect(roled.nodes.map((n) => n.role)).toEqual(['testbench', 'design', undefined, 'design']);
  });

  it('draws the role colour and corner shape with no tag chip and the same text positions', () => {
    const a = render(<ArchitectureDiagram title="Plain" caption="c" nodes={gridNodes} edges={gridEdges} />);
    const plain = geometry(a.container);
    a.unmount();
    const { container } = render(<ArchitectureDiagram title="Plain" caption="c" nodes={withRoles} edges={gridEdges} />);
    const roled = geometry(container);
    // Same words in the same places, the same shapes and routes: only colour and corner radius change.
    expect(roled).toEqual(plain);
    expect([...container.querySelectorAll('svg text')].map((t) => t.textContent)).not.toEqual(expect.arrayContaining(['DUT', 'TB', 'IF']));
    const groups = [...container.querySelectorAll('[data-fig-role]')];
    expect(groups.map((g) => g.getAttribute('data-fig-role'))).toEqual(['design', 'testbench', 'design', 'generic']);
    const boxOf = (label: string) => [...container.querySelectorAll('g[data-fig-role]')].find((g) => g.textContent?.includes(label))!.querySelector('rect')!;
    expect(boxOf('Master').getAttribute('class')).toContain('stroke-fig-amber');
    expect(boxOf('Master').getAttribute('rx')).toBe('14');
    expect(boxOf('Decoder').getAttribute('class')).toContain('fill-fig-violet-fill');
    expect(boxOf('Decoder').getAttribute('rx')).toBe('3');
    expect(boxOf('AHB bus').getAttribute('class')).toContain('stroke-fig-generic');
    // The container keeps its dashed border, now in the role colour, and still has no tag.
    expect(container.querySelector('rect[stroke-dasharray="6 4"]')!.getAttribute('class')).toContain('stroke-fig-violet');
    // A control line that touches the testbench node takes the testbench amber.
    expect(container.querySelector('polyline')!.getAttribute('class')).toContain('stroke-fig-amber');
  });

  it('lists every role colour in use in the legend, and says each text-free role in words in the description', () => {
    const a = render(<ArchitectureDiagram title="Roles" caption="c" nodes={gridNodes} edges={gridEdges} />);
    const plainLegend = within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent);
    a.unmount();
    render(<ArchitectureDiagram title="Roles" caption="c" nodes={withRoles} edges={gridEdges} />);
    // Nodes with no role add no term; a role-coloured part adds its role's term, so every colour drawn can be looked up.
    expect(plainLegend).toEqual(['data flow', 'control']);
    const legend = screen.getByTestId('diagram-legend');
    expect(within(legend).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench', 'data flow', 'control']);
    // Each role term has its swatch: the role's colour and corner shape.
    const swatches = [...legend.querySelectorAll('span[aria-hidden]')].map((n) => n.getAttribute('class'));
    expect(swatches[0]).toContain('border-fig-violet');
    expect(swatches[1]).toContain('border-fig-amber');
    // Parts coloured only by a role list their roles.
    expect(legendItems([], [], [{ kind: 'generic', role: 'design' }, { kind: 'generic', role: 'testbench' }, { kind: 'generic' }])).toEqual(['design', 'testbench']);
    // The term is plain "design", true of a dut and of a role-coloured bus block alike (the dut says DUT on its tag).
    expect(legendItems([], [], [{ kind: 'dut' }, { kind: 'generic', role: 'testbench' }])).toEqual(['design', 'testbench']);
    expect(legendItems([], [], [{ kind: 'generic', role: 'design' }])).toEqual(['design']);
    expect(legendItems([], [], [{ kind: 'dut' }, { kind: 'generic', role: 'design' }])).toEqual(['design']);
    expect(screen.getByRole('img', { name: 'Roles' })).toHaveAccessibleDescription(
      'Components: Master (testbench side; HADDR out), Decoder (design side), AHB bus. SoC (design side) contains Master, Decoder, AHB bus. Connections: Master to Decoder (HSEL); Master to AHB bus (HADDR).',
    );
  });

  it('names a selectable node by its role in words', () => {
    render(
      <BlockDiagram
        title="Pick"
        width={300}
        height={80}
        onSelect={() => {}}
        nodes={[
          { id: 'a', label: 'arbiter', kind: 'generic', role: 'design', x: 10, y: 10, w: 120, h: 40 },
          { id: 'b', label: 'drv', kind: 'driver', x: 160, y: 10, w: 120, h: 40 },
        ]}
      />,
    );
    expect(screen.getByRole('button', { name: 'arbiter, design side' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'DRV drv' })).toBeInTheDocument();
  });

  it('reports a wrong role value, and a role that contradicts the kind, as data errors', () => {
    const bad = layoutGridDiagram({
      nodes: [
        { id: 'a', label: 'a', col: 0, row: 0, role: 'dut' as never },
        { id: 'b', label: 'b', kind: 'driver', col: 1, row: 0, role: 'design' },
        { id: 'c', label: 'c', kind: 'dut', col: 2, row: 0, role: 'design' },
      ],
    });
    expect(bad.problems).toEqual([
      'Node "a" has role "dut"; use one of "design", "testbench".',
      'Node "b" has kind "driver" (testbench) but role "design"; drop the role or make them agree.',
    ]);
    expect(layoutSequence({ participants: [{ id: 'p', label: 'p', role: 'bench' as never }], messages: [] }).problems).toEqual([
      'Participant "p" has role "bench"; use one of "design", "testbench".',
    ]);
    // Interface and register keep their tags: without one their shape matches a neutral box.
    expect(layoutSequence({ participants: [{ id: 'q', label: 'q', role: 'interface' as never }], messages: [] }).problems).toEqual([
      'Participant "q" has role "interface"; use one of "design", "testbench".',
    ]);
    expect(layoutGridDiagram({ nodes: [{ id: 'r', label: 'r', col: 0, row: 0, role: 'register' as never }] }).problems).toEqual([
      'Node "r" has role "register"; use one of "design", "testbench".',
    ]);
    render(<ArchitectureDiagram title="Bad" caption="c" nodes={[{ id: 'a', label: 'a', col: 0, row: 0, role: 'red' as never }]} />);
    expect(screen.getByTestId('diagram-data-error')).toHaveTextContent('Node "a" has role "red"');
  });

  it('SequenceDiagram: a participant role colours its header and lifeline, adds no tag, and is said in the description', () => {
    const participants = [
      { id: 'seq', label: 'seq' },
      { id: 'dut', label: 'dut' },
      { id: 'drv', label: 'drv', kind: 'driver' as const },
    ];
    const messages = [
      { from: 'seq', to: 'dut', label: 'start' },
      { from: 'dut', to: 'drv', label: 'done', kind: 'return' as const },
    ];
    const a = render(<SequenceDiagram title="Seq" caption="c" participants={participants} messages={messages} />);
    const plain = geometry(a.container);
    a.unmount();
    const roled = participants.map((p) => (p.id === 'seq' ? { ...p, role: 'testbench' as const } : p.id === 'dut' ? { ...p, role: 'design' as const } : p));
    const { container } = render(<SequenceDiagram title="Seq" caption="c" participants={roled} messages={messages} />);
    expect(geometry(container)).toEqual(plain);
    const heads = [...container.querySelectorAll('[data-fig-role]')];
    expect(heads.map((g) => g.getAttribute('data-fig-role'))).toEqual(['testbench', 'design', 'testbench']);
    expect(heads[1].querySelector('line')!.getAttribute('class')).toBe('stroke-fig-violet/50');
    expect(heads[1].querySelectorAll('rect')[1].getAttribute('rx')).toBe('3');
    expect(screen.getByRole('img', { name: 'Seq' })).toHaveAccessibleDescription('Roles: seq (testbench side); dut (design side).');
  });

  it('legend: a figure with only role-coloured parts lists their roles, and one with kinds and roles lists each role once', () => {
    const onlyRoles = [
      { id: 'dec', label: 'decoder', role: 'design' as const, col: 0, row: 0 },
      { id: 'bfm', label: 'AHB BFM', role: 'testbench' as const, col: 1, row: 0 },
    ];
    const a = render(<ArchitectureDiagram title="Only roles" caption="c" nodes={onlyRoles} edges={[{ from: 'bfm', to: 'dec', style: 'data' }]} />);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench', 'data flow']);
    a.unmount();
    const mixed = [
      { id: 'drv', label: 'drv', kind: 'driver' as const, col: 0, row: 0 },
      { id: 'u', label: 'u_dut', kind: 'dut' as const, col: 1, row: 0 },
      { id: 'arb', label: 'arbiter', role: 'design' as const, col: 2, row: 0 },
      { id: 'vif', label: 'vif', kind: 'interface' as const, col: 0, row: 1 },
      { id: 'ral', label: 'ral', kind: 'reg' as const, col: 1, row: 1 },
      { id: 'bus', label: 'AHB bus', col: 2, row: 1 },
    ];
    render(<ArchitectureDiagram title="Mixed" caption="c" nodes={mixed} edges={[{ from: 'drv', to: 'u', style: 'data' }]} />);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench', 'interface', 'register model', 'data flow']);
  });

  it('side-overridable kinds: an RTL fifo with role "design" keeps its tag, text and geometry and draws as design', () => {
    const plainNodes = [
      { id: 'sp', label: 'AHB slave port', role: 'design' as const, col: 0, row: 0 },
      { id: 'wf', label: 'write-data FIFO', sublabel: 'WSTRB, WLAST', kind: 'fifo' as const, col: 1, row: 0 },
      { id: 'mbx', label: 'gen2drv', kind: 'fifo' as const, col: 2, row: 0 },
    ];
    const roled = plainNodes.map((n) => (n.id === 'wf' ? { ...n, role: 'design' as const } : n));
    const edges = [
      { from: 'sp', to: 'wf', style: 'control' as const, label: 'len' },
      { from: 'wf', to: 'mbx', style: 'data' as const },
    ];
    // No data error, and the same layout and text positions as without the role.
    const plainLayout = layoutGridDiagram({ nodes: plainNodes, edges });
    const roledLayout = layoutGridDiagram({ nodes: roled, edges });
    expect(roledLayout.problems).toEqual([]);
    const strip = (l: typeof plainLayout) => ({ ...l, nodes: l.nodes.map(({ role: _role, ...n }) => n) });
    expect(strip(roledLayout)).toEqual(strip(plainLayout));
    const a = render(<ArchitectureDiagram title="Bridge" caption="c" nodes={plainNodes} edges={edges} />);
    const plain = geometry(a.container);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench', 'data flow', 'control']);
    a.unmount();
    const { container } = render(<ArchitectureDiagram title="Bridge" caption="c" nodes={roled} edges={edges} />);
    expect(geometry(container)).toEqual(plain);
    const groupOf = (label: string) => [...container.querySelectorAll('g[data-fig-role]')].find((g) => g.textContent?.includes(label))!;
    const fifo = groupOf('write-data FIFO');
    expect(fifo.getAttribute('data-fig-role')).toBe('design');
    expect(fifo.textContent).toContain('FIFO');
    const [box, chip] = [...fifo.querySelectorAll('rect')];
    expect(box.getAttribute('class')).toContain('stroke-fig-violet');
    expect(box.getAttribute('rx')).toBe('3');
    expect(chip.getAttribute('class')).toContain('fill-fig-violet-fill');
    // The mailbox keeps its testbench default.
    expect(groupOf('gen2drv').getAttribute('data-fig-role')).toBe('testbench');
    // The control line between two design parts is no longer testbench amber.
    expect(container.querySelector('polyline')!.getAttribute('class')).not.toContain('stroke-fig-amber');
    // The overridden part counts under design only: the legend still has testbench for the mailbox.
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench', 'data flow', 'control']);
    expect(legendItems([], [], [{ kind: 'fifo', role: 'design' }])).toEqual(['design']);
    expect(legendItems([], [], [{ kind: 'reg', role: 'design' }])).toEqual(['design']);
    expect(legendItems([], [], [{ kind: 'fifo' }, { kind: 'reg' }])).toEqual(['testbench', 'register model']);
    // A role that names the kind's own side changes nothing.
    expect(legendItems([], [], [{ kind: 'fifo', role: 'testbench' }, { kind: 'reg', role: 'testbench' }])).toEqual(['testbench', 'register model']);
    // The side is said in words, since the FIFO tag alone reads as the testbench default.
    expect(screen.getByRole('img', { name: 'Bridge' })).toHaveAccessibleDescription(
      'Components: AHB slave port (design side), FIFO write-data FIFO (design side; WSTRB, WLAST), FIFO gen2drv. Connections: AHB slave port to write-data FIFO (len); write-data FIFO to gen2drv.',
    );
  });

  it('side-overridable kinds: a role on any other tagged kind is still a data error; on fifo and reg it is not', () => {
    expect(
      layoutGridDiagram({
        nodes: [
          { id: 'f', label: 'f', kind: 'fifo', col: 0, row: 0, role: 'design' },
          { id: 'r', label: 'r', kind: 'reg', col: 1, row: 0, role: 'design' },
          { id: 'm', label: 'm', kind: 'model', col: 2, row: 0, role: 'design' },
          { id: 'u', label: 'u', kind: 'dut', col: 3, row: 0, role: 'testbench' },
        ],
      }).problems,
    ).toEqual([
      'Node "m" has kind "model" (testbench) but role "design"; drop the role or make them agree.',
      'Node "u" has kind "dut" (design) but role "testbench"; drop the role or make them agree.',
    ]);
    expect(layoutSequence({ participants: [{ id: 'q', label: 'interconnect buffer', kind: 'fifo', role: 'design' }], messages: [] }).problems).toEqual([]);
    expect(layoutSequence({ participants: [{ id: 'q', label: 'q', kind: 'fifo', role: 'interface' as never }], messages: [] }).problems).toEqual([
      'Participant "q" has role "interface"; use one of "design", "testbench".',
    ]);
  });

  it('SequenceDiagram: an RTL fifo participant with role "design" draws as design and keeps its tag', () => {
    const participants = [
      { id: 'cpu', label: 'master' },
      { id: 'buf', label: 'interconnect buffer', kind: 'fifo' as const },
    ];
    const messages = [{ from: 'cpu', to: 'buf', label: 'W1' }];
    const a = render(<SequenceDiagram title="Buf" caption="c" participants={participants} messages={messages} />);
    const plain = geometry(a.container);
    a.unmount();
    const roled = participants.map((p) => (p.id === 'buf' ? { ...p, role: 'design' as const } : p));
    const { container } = render(<SequenceDiagram title="Buf" caption="c" participants={roled} messages={messages} />);
    expect(geometry(container)).toEqual(plain);
    const head = [...container.querySelectorAll('[data-fig-role]')][1];
    expect(head.getAttribute('data-fig-role')).toBe('design');
    expect(head.textContent).toContain('FIFO');
    expect(head.querySelector('line')!.getAttribute('class')).toBe('stroke-fig-violet/50');
  });

  it('shows a focal part only when the figure names one (focus) or a state marks it; it never guesses', () => {
    const nodes = [
      { id: 'a', label: 'a', kind: 'driver' as const, col: 0, row: 0 },
      { id: 'b', label: 'b', kind: 'monitor' as const, col: 2, row: 0 },
      { id: 'hub', label: 'hub', kind: 'scoreboard' as const, col: 1, row: 1 },
    ];
    // Two data lines arrive at the hub: the old rule ("where the most data lines arrive") would have picked it.
    const edges = [
      { from: 'a', to: 'hub', style: 'data' as const },
      { from: 'b', to: 'hub', style: 'data' as const },
    ];
    const plain = render(<ArchitectureDiagram title="No focus" caption="c" nodes={nodes} edges={edges} />);
    expect(plain.container.querySelector('[data-fig-focus]')).toBeNull();
    // Every part rests at 40% of its hue, and nothing glows.
    expect([...plain.container.querySelectorAll('[data-fig-level]')].map((g) => g.getAttribute('data-fig-level'))).toEqual(['rest', 'rest', 'rest']);
    expect(plain.container.querySelector('.fig-glow, .fig-glow-soft')).toBeNull();
    const plainText = plain.container.querySelector('svg')!.textContent;
    plain.unmount();

    const named = render(<ArchitectureDiagram title="No focus" caption="c" nodes={nodes} edges={edges} focus="a" />);
    const focal = named.container.querySelectorAll('[data-fig-focus]');
    expect(focal).toHaveLength(1);
    expect(focal[0].textContent).toContain('a');
    expect(focal[0].querySelector('rect')!.getAttribute('stroke-width')).toBe('2.5');
    // Its own colour, never a state colour; the one full-strength body and the one glow.
    expect(focal[0].querySelector('rect')!.getAttribute('class')).toContain('stroke-fig-amber');
    expect([...named.container.querySelectorAll('[data-fig-level="full"]')]).toHaveLength(1);
    expect(named.container.querySelectorAll('.fig-glow')).toHaveLength(1);
    // Text-free: the words and the geometry are those of the figure without it.
    expect(named.container.querySelector('svg')!.textContent).toBe(plainText);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    named.unmount();

    // A focus that names no part, or a container, is reported on the page.
    const bad = render(<ArchitectureDiagram title="Bad focus" caption="c" nodes={nodes} edges={edges} focus="zz" />);
    expect(screen.getByRole('alert').textContent).toContain('Focus "zz" names no node');
    expect(bad.container.querySelector('[data-fig-focus]')).toBeNull();
    bad.unmount();
    render(<ArchitectureDiagram title="Container focus" caption="c" nodes={[{ id: 'box', label: 'box', col: 0, row: 0, colSpan: 2, container: true }, { id: 'a', label: 'a', col: 0, row: 0 }]} focus="box" />);
    expect(screen.getByRole('alert').textContent).toContain('names a container');
  });

  it('keeps the focus key on one rule across the kit, check-mdx and the figure guard', () => {
    const guard = fs.readFileSync('docs/curriculum-quality/workflows/figure-guard.py', 'utf8');
    const checkMdx = fs.readFileSync('scripts/check-mdx.mjs', 'utf8');
    expect(guard).toContain('FOCUS_TAG = "ArchitectureDiagram"');
    expect(guard).toContain('cuts.append((ws, e, ("focus", value)))');
    expect(checkMdx).toContain('only <ArchitectureDiagram> takes a focal part');
    expect(fs.readFileSync('src/components/visual-system/BlockDiagram.tsx', 'utf8')).not.toContain('focalNodeId');
  });

  it('keeps the side-overridable kinds on one list across the kit, check-mdx and the figure tools', () => {
    const colours = fs.readFileSync('src/components/visual-system/figure-colours.ts', 'utf8');
    const guard = fs.readFileSync('docs/curriculum-quality/workflows/figure-guard.py', 'utf8');
    const checkMdx = fs.readFileSync('scripts/check-mdx.mjs', 'utf8');
    const kitKinds = [.../export const SIDE_OVERRIDABLE_KINDS = \[([^\]]*)\]/.exec(colours)![1].matchAll(/"([a-z]+)"/g)].map((m) => m[1]);
    const guardKinds = [.../SIDE_OVERRIDABLE_KINDS = \(([^)]*)\)/.exec(guard)![1].matchAll(/"([a-z]+)"/g)].map((m) => m[1]);
    expect(kitKinds).toEqual(['fifo', 'reg']);
    expect(guardKinds).toEqual(kitKinds);
    // check-mdx reads the list from figure-colours.ts; figure-scan uses the guard's.
    expect(checkMdx).toContain('src/components/visual-system/figure-colours.ts');
    expect(fs.readFileSync('docs/curriculum-quality/workflows/figure-scan.py', 'utf8')).toContain('guard.SIDE_OVERRIDABLE_KINDS');
    // The kind-to-role maps copied into check-mdx (KIND_ROLE) and the guard (KIND_ROLE) agree with figureRoleOf for every kind.
    const parseMap = (body: string) =>
      Object.fromEntries([...body.matchAll(/"?([a-z]+)"?\s*:\s*(None|null|"([a-z]+)")/g)].map((m) => [m[1], m[3] ?? 'generic']));
    const checkMap = parseMap(/const KIND_ROLE = \{([^}]*)\}/.exec(checkMdx)![1]);
    const guardMap = parseMap(/^KIND_ROLE = \{([^}]*)\}/m.exec(guard)![1]);
    for (const kind of Object.keys(nodeKindTags) as DiagramNodeKind[]) {
      expect([kind, checkMap[kind] ?? 'testbench']).toEqual([kind, figureRoleOf(kind)]);
      expect([kind, guardMap[kind] ?? 'testbench']).toEqual([kind, figureRoleOf(kind)]);
    }
  });

  it('check-mdx reports a role error on a part whose label holds braces', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'check-mdx-'));
    const file = path.join(dir, 'braced.mdx');
    fs.writeFileSync(
      file,
      [
        '---',
        'title: Braced',
        'description: Braced labels',
        '---',
        '',
        '<ArchitectureDiagram',
        '  title="Braced"',
        '  caption="c"',
        '  nodes={[',
        '    { id: "drv", label: "driver", sublabel: "drives {req}", kind: "driver", role: "design", col: 0, row: 0 },',
        '    { id: "dut", label: "dut", sublabel: "enum {A, B} e1;", kind: "dut", col: 1, row: 0 },',
        '  ]}',
        '  edges={[{ from: "drv", to: "dut", label: "inside {[64:256]}", role: "design" }]}',
        '/>',
        '',
      ].join('\n'),
    );
    let out = '';
    try {
      execFileSync('node', ['scripts/check-mdx.mjs', file], { encoding: 'utf8', stdio: 'pipe' });
    } catch (e) {
      const err = e as { stdout?: string; stderr?: string };
      out = `${err.stdout ?? ''}${err.stderr ?? ''}`;
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    expect(out).toContain('has kind "driver" (testbench) with role "design"');
    expect(out).toContain('edges has a role');
  });

  it('legend: a part drawn in a state colour adds no role term, since its role colour is not drawn', () => {
    expect(legendItems([], [], [{ kind: 'driver', state: 'error' }, { kind: 'interface', state: 'ok' }, { kind: 'dut' }])).toEqual(['design']);
    expect(legendItems([], [], [{ kind: 'test', state: 'dim' }, { kind: 'env', state: 'active' }])).toEqual([]);
    expect(legendItems([], [], [{ kind: 'driver', state: 'normal' }])).toEqual(['testbench']);
  });

  it('role key: a figure with no full legend still lists the role terms when a part takes its colour from a role', () => {
    // Tagged parts alone need no key: their tags name them.
    expect(roleKeyEntries([{ kind: 'driver' }, { kind: 'dut' }])).toEqual([]);
    // A role-coloured part brings the key, which then lists every role colour drawn.
    expect(roleKeyEntries([{ kind: 'generic', role: 'design' }, { kind: 'driver' }]).map((e) => e.text)).toEqual(['design', 'testbench']);
    expect(roleKeyEntries([{ kind: 'fifo', role: 'design' }]).map((e) => e.text)).toEqual(['design']);
    // A role that names a fifo's own side, or a role on a part drawn in a state, brings no key.
    expect(roleKeyEntries([{ kind: 'fifo', role: 'testbench' }])).toEqual([]);
    expect(roleKeyEntries([{ kind: 'generic', role: 'design', state: 'error' }])).toEqual([]);

    const nodes = [
      { id: 'm', label: 'master', role: 'testbench' as const, col: 0, row: 0 },
      { id: 'dec', label: 'decoder', role: 'design' as const, col: 1, row: 0 },
    ];
    const edges = [{ from: 'm', to: 'dec', style: 'structural' as const }];
    // legend={false} hides the lines and ports, not the role key.
    const a = render(<ArchitectureDiagram title="Off" caption="c" nodes={nodes} edges={edges} legend={false} />);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench']);
    a.unmount();
    // No edges and no ports: the role key alone.
    const b = render(<ArchitectureDiagram title="No edges" caption="c" nodes={nodes} />);
    expect(within(screen.getByTestId('diagram-legend')).getAllByText(/./).map((n) => n.textContent)).toEqual(['design', 'testbench']);
    b.unmount();
    // Plain parts with no role: still no legend at all.
    const c = render(<ArchitectureDiagram title="Plain" caption="c" nodes={nodes.map(({ role: _role, ...n }) => n)} edges={edges} legend={false} />);
    expect(screen.queryByTestId('diagram-legend')).not.toBeInTheDocument();
    c.unmount();

    // SequenceDiagram: the key shows only when a participant takes its colour from a role.
    const messages = [{ from: 'm', to: 'f', label: 'AR' }];
    const d = render(<SequenceDiagram title="Tags only" caption="c" participants={[{ id: 'm', label: 'drv', kind: 'driver' }, { id: 'f', label: 'u', kind: 'dut' }]} messages={messages} />);
    expect(screen.queryByTestId('diagram-legend')).not.toBeInTheDocument();
    d.unmount();
    const e = render(
      <SequenceDiagram
        title="Roles"
        caption="c"
        participants={[
          { id: 'm', label: 'master' },
          { id: 'f', label: 'FIFO data port', kind: 'fifo', role: 'design' },
        ]}
        messages={messages}
      />,
    );
    const key = screen.getByTestId('diagram-legend');
    expect(within(key).getAllByText(/./).map((n) => n.textContent)).toEqual(['design']);
    expect(key.querySelector('span[aria-hidden]')!.getAttribute('class')).toContain('border-fig-violet');
    // It is not a second figcaption inside the kit's figure.
    expect(key.tagName).toBe('DIV');
    e.unmount();
  });

  it('keeps the CSS roles, the guard and the docs on one list', () => {
    const css = fs.readFileSync('src/app/globals.css', 'utf8');
    const guard = fs.readFileSync('docs/curriculum-quality/workflows/figure-guard.py', 'utf8');
    const cssRoles = [...new Set([...css.matchAll(/\[data-fig~="([a-z-]+)"\]:not\(text, tspan\) \{ color/g)].map((m) => m[1]))];
    const guardRoles = [.../FIG_ROLES = \(([\s\S]*?)\)/.exec(guard)![1].matchAll(/"([a-z-]+)"/g)].map((m) => m[1]);
    expect(cssRoles.sort()).toEqual([...guardRoles].sort());
    expect(cssRoles).toEqual(expect.arrayContaining(['bit-low', 'bit-high', 'active', 'x', 'mismatch', 'z', 'testbench', 'design', 'bus', 'interface', 'expected', 'register', 'match']));
    const kitRoles = [.../KIT_ROLES = \(([^)]*)\)/.exec(guard)![1].matchAll(/"([a-z]+)"/g)].map((m) => m[1]);
    expect(kitRoles).toEqual(['design', 'testbench']);
    // Marked parts never keep their role colour in forced colours.
    expect(css).toMatch(/@media \(forced-colors: active\) \{\s*\[data-lesson-article\] svg :is\(text, tspan\):is\(\[data-fig\], \[data-fig\] \*\) \{ fill: CanvasText !important; \}/);
  });
});
