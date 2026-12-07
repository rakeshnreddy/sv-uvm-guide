// @vitest-environment node
/**
 * CI gate (KIT-OVERLAP-CI): runs containerOverlapWarnings over every MDX
 * <ArchitectureDiagram> in content/curriculum with NO known-issues exemption,
 * and over every React <BlockDiagram> component whose node specs are reachable
 * without editing src/.
 *
 * Covered React components:
 * - src/components/visuals/FileReadCursorVisualizer.tsx (exported BENCH_LAYOUT and benchDiagram)
 * - src/components/visuals/SelfCheckBenchLab.tsx (exported ANATOMY_NODES, ANATOMY_EDGES, ANATOMY_GRID in src/lib/selfcheck-bench-model.ts)
 *
 * Uncovered React components (node specs not reachable without editing src/):
 * - src/components/curriculum/f1/CounterBenchLab.tsx: nodes are constructed inline inside unexported AnatomyDiagram with hardcoded coordinates.
 * - src/components/curriculum/interactives/TLMPortConnector.tsx: module-local NODES constant is not exported.
 * - src/components/diagrams/AnimatedUvmTestbenchDiagram.tsx: AGENT_GEOM, agentNodes, and nodes are private to the component module.
 * - src/components/diagrams/UvmVirtualSequencerDiagram.tsx: module-local AGENT_NODES and VARIANTS constants are not exported.
 * - src/components/exercises/ScoreboardConnectorExercise.tsx: pixel geometry BOXES and nodes assembly are private to the component module (SCB_TOPOLOGY has no coordinates).
 * - src/components/visualizers/PssIntentMapVisualizer.tsx: scheduleDiagram is private to the component module and not exported (also emits no container nodes).
 * - src/components/visualizers/TlmConnectionBuilderVisualizer.tsx: pixel geometry LAYOUTS and nodes assembly are private to the component module (TLM_BUILDER_SCENARIOS has no coordinates).
 * - src/components/visuals/AnalysisBroadcastVisualizer.tsx: module-local NODES constant is not exported.
 * - src/components/visuals/CallbackTimingVisualizer.tsx: nodes are constructed inline inside unexported CallbackTopology.
 * - src/components/visuals/MultiAgentCoordinationVisualizer.tsx: nodes are constructed inline inside unexported CoordinationTopology.
 * - src/components/visuals/RALPredictorVisualizer.tsx: nodes are constructed inline inside unexported PathDiagram.
 * - src/components/visuals/ScoreboardMatchingVisualizer.tsx: nodes are constructed inline inside unexported ScoreboardTopology (also emits no container nodes).
 * - src/components/visuals/VIPReuseVisualizer.tsx: nodes are constructed inline inside unexported AgentDiagram.
 */
import { describe, expect, it } from 'vitest';

import type { DiagramNode } from '@/components/visual-system/BlockDiagram';
import { containerOverlapWarnings, layoutGridDiagram, type GridDiagramSpec } from '@/components/visual-system/diagram-layout';
import { BENCH_LAYOUT, benchDiagram } from '@/components/visuals/FileReadCursorVisualizer';
import { ANATOMY_EDGES, ANATOMY_GRID, ANATOMY_NODES } from '@/lib/selfcheck-bench-model';
import type { DiagramEdgeId } from '@/lib/sv-file-io-model';

import { CURRICULUM, extractKitDiagrams, mdxFiles } from './diagram-kit-mdx';

describe('BlockDiagram container-overlap CI gate', () => {
  const architectureDiagrams = mdxFiles(CURRICULUM)
    .flatMap(extractKitDiagrams)
    .filter((d) => d.component === 'ArchitectureDiagram');

  it('flags container-overlap warnings on raw DiagramNode specs', () => {
    const overlapping: DiagramNode[] = [
      { id: 'c1', label: 'c1', kind: 'env', x: 0, y: 0, w: 120, h: 100, container: true },
      { id: 'c2', label: 'c2', kind: 'agent', x: 80, y: 0, w: 120, h: 100, container: true },
      { id: 'leaf', label: 'leaf', kind: 'generic', x: 100, y: 20, w: 60, h: 40 },
    ];
    expect(containerOverlapWarnings(overlapping).map((w) => [w.code, w.subject])).toEqual([
      ['container-overlap', 'containers "c1" / "c2"'],
      ['container-overlap', 'container "c1" / node "leaf"'],
    ]);
  });

  it(
    'has no container-overlap warnings in lesson MDX ArchitectureDiagrams (no known-issues exemptions)',
    () => {
      expect(architectureDiagrams.length).toBeGreaterThan(0);

      const failures: string[] = [];
      for (const d of architectureDiagrams) {
        const title = typeof d.props.title === 'string' ? d.props.title : '(untitled)';
        if (d.error) {
          failures.push(`${d.file}:${d.line} "${title}" [unreadable] ${d.error}`);
          continue;
        }
        const layout = layoutGridDiagram(d.props as unknown as GridDiagramSpec);
        for (const w of containerOverlapWarnings(layout.nodes)) {
          failures.push(`${d.file}:${d.line} "${title}" [${w.code}] ${w.subject}: ${w.message}`);
        }
      }

      expect(
        failures,
        `${failures.length} MDX ArchitectureDiagram container-overlap finding(s) (exemptions are not allowed):\n${failures.join('\n')}`,
      ).toEqual([]);
    },
    30000,
  );

  it('has no container-overlap warnings in FileReadCursorVisualizer BENCH_LAYOUT and benchDiagram', () => {
    expect(BENCH_LAYOUT.problems).toEqual([]);
    expect(BENCH_LAYOUT.nodes.some((n) => n.container)).toBe(true);
    expect(containerOverlapWarnings(BENCH_LAYOUT.nodes)).toEqual([]);

    const edges: readonly (DiagramEdgeId | null)[] = [null, 'cli', 'vec', 'dut', 'log', 'vcd'];
    for (const edge of edges) {
      for (const dump of [false, true]) {
        expect(containerOverlapWarnings(benchDiagram(edge, dump).nodes), `edge=${String(edge)} dump=${String(dump)}`).toEqual([]);
      }
    }
  });

  it('has no container-overlap warnings in SelfCheckBenchLab anatomy diagram', () => {
    const layout = layoutGridDiagram({
      nodes: ANATOMY_NODES.map((n) => ({
        id: n.id,
        label: n.label,
        sublabel: n.sublabel,
        kind: n.kind,
        col: n.col,
        row: n.row,
        colSpan: n.colSpan,
        rowSpan: n.rowSpan,
        container: n.container,
        role: n.role,
      })),
      edges: ANATOMY_EDGES.map((e) => ({
        id: e.id,
        from: e.from,
        to: e.to,
        style: e.style,
        label: e.label,
      })),
      ...ANATOMY_GRID,
    });

    expect(layout.problems).toEqual([]);
    expect(layout.nodes.some((n) => n.container)).toBe(true);
    expect(containerOverlapWarnings(layout.nodes)).toEqual([]);
  });
});
