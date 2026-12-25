// @vitest-environment node
/**
 * CI gate (KIT-OVERLAP-CI): runs containerOverlapWarnings over every MDX
 * <ArchitectureDiagram> and raw <BlockDiagram> in content/curriculum,
 * and over every React <BlockDiagram> component whose node specs are reachable
 * without editing src/.
 *
 * Covered React components:
 * - src/components/visuals/FileReadCursorVisualizer.tsx (exported BENCH_LAYOUT and benchDiagram)
 * - src/components/visuals/SelfCheckBenchLab.tsx (exported ANATOMY_NODES, ANATOMY_EDGES, ANATOMY_GRID in src/lib/selfcheck-bench-model.ts)
 * - src/components/diagrams/AnimatedUvmTestbenchDiagram.tsx (exported animatedTestbenchDiagram)
 * - src/components/diagrams/UvmVirtualSequencerDiagram.tsx (exported VARIANTS and virtualSequencerDiagram)
 * - src/components/visuals/VIPReuseVisualizer.tsx (exported agentDiagramLayout, both the wide and the tall shape)
 * - src/components/visualizers/PssIntentMapVisualizer.tsx (exported scheduleDiagram)
 * - src/components/curriculum/interactives/TLMPortConnector.tsx (exported NODES and PORTS)
 * - src/components/visualizers/TlmConnectionBuilderVisualizer.tsx (exported tlmBuilderDiagram)
 * - src/components/exercises/ScoreboardConnectorExercise.tsx (exported scoreboardConnectorDiagram)
 * - src/components/visuals/AnalysisBroadcastVisualizer.tsx (exported NODES)
 * - src/components/visuals/CallbackTimingVisualizer.tsx (exported callbackTopologyDiagram)
 * - src/components/visuals/MultiAgentCoordinationVisualizer.tsx (exported coordinationTopologyDiagram)
 * - src/components/visuals/RALPredictorVisualizer.tsx (exported ralPathDiagram)
 * - src/components/visuals/ScoreboardMatchingVisualizer.tsx (exported scoreboardTopologyDiagram; emits no container nodes)
 * - src/components/curriculum/f1/CounterBenchLab.tsx (exported counterAnatomyDiagram)
 *
 * Uncovered React components (node specs not reachable without editing src/): none.
 */
import { describe, expect, it } from 'vitest';

import { counterAnatomyDiagram } from '@/components/curriculum/f1/CounterBenchLab';
import { NODES as TLM_PORT_NODES } from '@/components/curriculum/interactives/TLMPortConnector';
import { animatedTestbenchDiagram } from '@/components/diagrams/AnimatedUvmTestbenchDiagram';
import { VARIANTS, virtualSequencerDiagram } from '@/components/diagrams/UvmVirtualSequencerDiagram';
import { scoreboardConnectorDiagram } from '@/components/exercises/ScoreboardConnectorExercise';
import type { DiagramNode } from '@/components/visual-system/BlockDiagram';
import { containerOverlapWarnings, layoutGridDiagram, type GridDiagramSpec } from '@/components/visual-system/diagram-layout';
import { NODES as BROADCAST_NODES } from '@/components/visuals/AnalysisBroadcastVisualizer';
import { callbackTopologyDiagram } from '@/components/visuals/CallbackTimingVisualizer';
import { BENCH_LAYOUT, benchDiagram } from '@/components/visuals/FileReadCursorVisualizer';
import { coordinationTopologyDiagram } from '@/components/visuals/MultiAgentCoordinationVisualizer';
import { ralPathDiagram } from '@/components/visuals/RALPredictorVisualizer';
import { scoreboardTopologyDiagram } from '@/components/visuals/ScoreboardMatchingVisualizer';
import { agentDiagramLayout, type AgentDiagramShape } from '@/components/visuals/VIPReuseVisualizer';
import { scheduleDiagram } from '@/components/visualizers/PssIntentMapVisualizer';
import { tlmBuilderDiagram } from '@/components/visualizers/TlmConnectionBuilderVisualizer';
import { BENCH_DUT_IDS, COMPARE_FORM_IDS, HOLE_FILL_EDGE, LESSON_CHECKS, RUN_LENGTHS, runBench } from '@/lib/counter-bench-model';
import { PSS_SCENARIOS, resolveScenario } from '@/lib/pss-scenario-model';
import { EXPLICIT_ENV, I2C_BLOCK, TRAFFIC, TRAFFIC_KINDS, applyOp, initialState, predictionPath, type PredictorWiring } from '@/lib/ral-model';
import { SCB_GIVEN, gradeWiring } from '@/lib/scoreboard-connector-exercise';
import { MUTANTS, POLICIES, endOfTestLabels, runScoreboard, type DutOrdering, type EndOfTest } from '@/lib/scoreboard-model';
import { ANATOMY_EDGES, ANATOMY_GRID, ANATOMY_NODES } from '@/lib/selfcheck-bench-model';
import type { DiagramEdgeId } from '@/lib/sv-file-io-model';
import { buildTestbench, type ActiveMode } from '@/lib/uvm-agent-model';
import { locationLabels, runCallbackScenario, targetLabels, type CbLocation, type CbOrdering, type CbTarget, type LogCbTiming } from '@/lib/uvm-callback-model';
import { TLM_BUILDER_SCENARIOS, elaborate } from '@/lib/uvm-tlm-model';
import { buildAgent, DEFAULT_AGENT_CONFIG, type Level } from '@/lib/vip-agent-model';
import { variantLabels, type VseqVariant } from '@/lib/vseq-coordination-model';

import { yieldToEventLoop } from '../setup/event-loop';
import { CURRICULUM, extractBlockDiagrams, mdxFiles, type KitDiagram } from './diagram-kit-mdx';

interface KnownOverlap {
  lesson: string;
  title: string;
  subject: string;
  reason: string;
}

// No open container-overlap kit requests at the last sweep. Keep this list
// independent of the general diagram warnings. Each exception must identify
// one diagram and one crossing, with the kit request and reason for deferral.
const knownOverlaps: readonly KnownOverlap[] = [];

function blockNodes(diagram: KitDiagram): DiagramNode[] {
  const location = `${diagram.file}:${diagram.line}`;
  if (diagram.error) throw new Error(`${location}: ${diagram.error}`);
  const { nodes } = diagram.props;
  if (!Array.isArray(nodes) || !nodes.length) throw new Error(`${location}: expected a nonempty nodes array`);
  const drawn = diagram.component === 'BlockDiagram'
    ? nodes as DiagramNode[]
    : layoutGridDiagram(diagram.props as unknown as GridDiagramSpec).nodes;
  for (const node of drawn) {
    // A missing coordinate produces NaN, which never triggers an overlap.
    if (![node.x, node.y, node.w, node.h].every(Number.isFinite) || node.w <= 0 || node.h <= 0) {
      throw new Error(`${location}: invalid bounds for node "${node.id}"`);
    }
  }
  return drawn;
}

describe('BlockDiagram container-overlap CI gate', async () => {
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

  it('checks both MDX forms and ignores code examples', () => {
    const diagrams = extractBlockDiagrams('example.mdx', [
      '`<BlockDiagram />`',
      '',
      '<ArchitectureDiagram title="Grid" nodes={[',
      '  { id: "a", label: "A", kind: "env", col: 0, row: 0, colSpan: 2, container: true },',
      '  { id: "b", label: "B", kind: "env", col: 1, row: 0, colSpan: 2, container: true },',
      ']} />',
      '',
      '<BlockDiagram title="Pixels" nodes={[',
      '  { id: "env", label: "Env", kind: "env", x: 0, y: 0, w: 80, h: 80, container: true },',
      '  { id: "dut", label: "DUT", kind: "generic", x: 60, y: 20, w: 40, h: 40 },',
      ']} />',
    ].join('\n'));
    expect(diagrams.flatMap((d) => containerOverlapWarnings(blockNodes(d)).map((w) => w.subject))).toEqual([
      'containers "a" / "b"',
      'container "env" / node "dut"',
    ]);
  });

  it('fails when the parser cannot check a lesson or its node data', () => {
    expect(() => extractBlockDiagrams('example.mdx', '<ArchitectureDiagram nodes={')).toThrow(/example.mdx/);
    const [diagram] = extractBlockDiagrams('example.mdx', '<BlockDiagram nodes={missing} />');
    expect(() => blockNodes(diagram)).toThrow(/example.mdx:1: prop nodes/);
    const [incomplete] = extractBlockDiagrams('example.mdx', '<BlockDiagram nodes={[{id: "env"}]} />');
    expect(() => blockNodes(incomplete)).toThrow(/invalid bounds for node "env"/);
  });

  // Collect the corpus once, as in diagram-kit-content.test.ts. The per-test
  // timeout applies to checking the layouts, independent of MDX parsing time.
  const diagrams: KitDiagram[] = [];
  for (const file of mdxFiles(CURRICULUM)) {
    await yieldToEventLoop();
    diagrams.push(...extractBlockDiagrams(file));
  }

  it('matches lesson container crossings exactly to documented kit requests', () => {
    expect(diagrams.some((d) => d.component === 'ArchitectureDiagram')).toBe(true);

    const key = (lesson: string, title: string, subject: string) => JSON.stringify([lesson, title, subject]);
    const expected = knownOverlaps.map(({ lesson, title, subject, reason }) => {
      expect(reason.trim(), lesson).not.toBe('');
      return key(lesson, title, subject);
    });
    const details: string[] = [];
    const found = diagrams.flatMap((d) => {
      if (typeof d.props.title !== 'string') throw new Error(`${d.file}:${d.line}: expected a diagram title`);
      const title = d.props.title;
      return containerOverlapWarnings(blockNodes(d)).map((w) => {
        details.push(`${d.file}:${d.line} "${title}" ${w.message}`);
        return key(d.file, title, w.subject);
      });
    });

    // Compare occurrences, not sets. A second identical crossing must fail,
    // and a resolved exception must be removed before it can mask a regression.
    expect(found.sort(), details.join('\n')).toEqual(expected.sort());
  }, 30_000);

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

  it('has no container-overlap warnings for every AnimatedUvmTestbenchDiagram build', () => {
    const modes: ActiveMode[] = ['UVM_ACTIVE', 'UVM_PASSIVE'];
    for (const inMode of modes) {
      for (const outMode of modes) {
        for (const callsSuperBuild of [false, true]) {
          for (const guardsConnect of [false, true]) {
            const tb = buildTestbench(
              { name: 'in_agt', configured: inMode === 'UVM_ACTIVE' ? null : inMode, callsSuperBuild, guardsConnect },
              { name: 'out_agt', configured: outMode, callsSuperBuild, guardsConnect },
            );
            const { nodes } = animatedTestbenchDiagram(tb);
            const input = `inMode=${inMode} outMode=${outMode} callsSuperBuild=${callsSuperBuild} guardsConnect=${guardsConnect}`;
            expect(nodes.some((n) => n.container), input).toBe(true);
            expect(containerOverlapWarnings(nodes), input).toEqual([]);
          }
        }
      }
    }
  });

  it('has no container-overlap warnings for every UvmVirtualSequencerDiagram selection', () => {
    for (const variant of Object.keys(VARIANTS) as (keyof typeof VARIANTS)[]) {
      expect(VARIANTS[variant].nodes.length, variant).toBeGreaterThan(0);
      for (const { id } of VARIANTS[variant].nodes) {
        const { nodes } = virtualSequencerDiagram(variant, id);
        const input = `variant=${variant} selected=${id}`;
        expect(nodes.some((n) => n.container), input).toBe(true);
        expect(containerOverlapWarnings(nodes), input).toEqual([]);
      }
    }
  });

  // AgentBuildConfig has three inputs (level, callsSuperBuild, guardedConnect); the active/passive mode is not an
  // input of its own: buildAgent derives it from the level and callsSuperBuild. The component draws both shapes.
  it('has no container-overlap warnings for every VIPReuseVisualizer build in both shapes', () => {
    const levels: Level[] = ['block', 'soc'];
    const shapes: AgentDiagramShape[] = ['wide', 'tall'];
    const modes = new Set<string>();
    for (const level of levels) {
      for (const callsSuperBuild of [false, true]) {
        for (const guardedConnect of [false, true]) {
          const result = buildAgent({ ...DEFAULT_AGENT_CONFIG, level, callsSuperBuild, guardedConnect });
          modes.add(result.isActive);
          for (const shape of shapes) {
            const { nodes } = agentDiagramLayout(result, shape);
            const input = `level=${level} callsSuperBuild=${callsSuperBuild} guardedConnect=${guardedConnect} shape=${shape}`;
            expect(nodes.some((n) => n.container), input).toBe(true);
            expect(containerOverlapWarnings(nodes), input).toEqual([]);
          }
        }
      }
    }
    expect([...modes].sort()).toEqual(['UVM_ACTIVE', 'UVM_PASSIVE']);
  });

  it('keeps every PssIntentMapVisualizer schedule free of containers and overlap warnings', () => {
    for (const [id, scenario] of Object.entries(PSS_SCENARIOS)) {
      const res = resolveScenario(scenario);
      const { nodes } = scheduleDiagram(res);
      if (res.feasible) expect(nodes.length, id).toBeGreaterThan(0);
      expect(nodes.some((n) => n.container), id).toBe(false);
      expect(containerOverlapWarnings(nodes), id).toEqual([]);
    }
  });
  // TLMPortConnector draws the same NODES for every connect_phase choice and step; only ports and edges change.
  it('has no container-overlap warnings in TLMPortConnector NODES', () => {
    expect(TLM_PORT_NODES.some((n) => n.container)).toBe(true);
    expect(containerOverlapWarnings(TLM_PORT_NODES)).toEqual([]);
  });

  it('has no container-overlap warnings for every TlmConnectionBuilderVisualizer scenario', () => {
    expect(TLM_BUILDER_SCENARIOS.length).toBeGreaterThan(0);
    for (const scenario of TLM_BUILDER_SCENARIOS) {
      // Build mode starts empty and can reach the solution; debug mode shows the broken wiring.
      for (const [name, wiring] of [['empty', []], ['solution', scenario.solution], ['broken', scenario.broken]] as const) {
        for (const checkRelationships of [false, true]) {
          const { connections } = elaborate(scenario.topo, [...wiring], { checkRelationships });
          const { nodes } = tlmBuilderDiagram(scenario, connections, null, []);
          const input = `scenario=${scenario.id} wiring=${name} checkRelationships=${checkRelationships}`;
          expect(nodes.some((n) => n.container), input).toBe(true);
          expect(containerOverlapWarnings(nodes), input).toEqual([]);
        }
      }
    }
  });

  // One topology: the parts are the same for every wiring; only ports and lines change.
  it('has no container-overlap warnings in ScoreboardConnectorExercise', () => {
    for (const learner of [[], SCB_GIVEN]) {
      const live = gradeWiring(learner);
      const statusByKey = new Map(live.connections.map((c) => [c.key, c.status]));
      const { nodes } = scoreboardConnectorDiagram([...SCB_GIVEN, ...learner], statusByKey, null, [], undefined);
      expect(nodes.some((n) => n.container)).toBe(true);
      expect(containerOverlapWarnings(nodes)).toEqual([]);
    }
  });

  // AnalysisBroadcastVisualizer changes only node states per step, never geometry.
  it('has no container-overlap warnings in AnalysisBroadcastVisualizer NODES', () => {
    expect(BROADCAST_NODES.some((n) => n.container)).toBe(true);
    expect(containerOverlapWarnings(BROADCAST_NODES)).toEqual([]);
  });
  it('has no container-overlap warnings for every CallbackTimingVisualizer configuration', () => {
    const locations = Object.keys(locationLabels) as CbLocation[];
    const targets = Object.keys(targetLabels) as CbTarget[];
    const orderings: CbOrdering[] = ['UVM_APPEND', 'UVM_PREPEND'];
    const logCbs: LogCbTiming[] = ['none', 'base-build', 'start-of-sim'];
    for (const location of locations) {
      for (const target of targets) {
        for (const ordering of orderings) {
          for (const logCb of logCbs) {
            for (const disableAt20ns of [false, true]) {
              const { nodes } = callbackTopologyDiagram(runCallbackScenario({ location, target, ordering, logCb, disableAt20ns }));
              const input = `location=${location} target=${target} ordering=${ordering} logCb=${logCb} disableAt20ns=${disableAt20ns}`;
              expect(nodes.some((n) => n.container), input).toBe(true);
              expect(containerOverlapWarnings(nodes), input).toEqual([]);
            }
          }
        }
      }
    }
  });

  it('has no container-overlap warnings for every MultiAgentCoordinationVisualizer variant', () => {
    const variants = Object.keys(variantLabels) as VseqVariant[];
    expect(variants).toContain('passive-irq-seq');
    for (const variant of variants) {
      const { nodes } = coordinationTopologyDiagram(variant);
      expect(nodes.some((n) => n.container), variant).toBe(true);
      expect(containerOverlapWarnings(nodes), variant).toEqual([]);
    }
  });

  it('has no container-overlap warnings for every RALPredictorVisualizer env, traffic and beat', () => {
    const wirings: PredictorWiring[] = ['connected', 'unconnected', 'absent'];
    for (const autoPredict of [false, true]) {
      for (const predictor of wirings) {
        for (const traffic of TRAFFIC_KINDS) {
          const env = { ...EXPLICIT_ENV, autoPredict, predictor };
          const op = TRAFFIC[traffic].op;
          const step = applyOp(I2C_BLOCK, env, initialState(I2C_BLOCK), op);
          const regName = 'reg' in op ? op.reg : 'CTRL';
          for (const beat of [null, ...predictionPath(I2C_BLOCK, env, step)]) {
            const { nodes } = ralPathDiagram(env, regName, beat);
            const input = `autoPredict=${autoPredict} predictor=${predictor} traffic=${traffic} beat=${beat?.what ?? 'none'}`;
            expect(nodes.some((n) => n.container), input).toBe(true);
            expect(containerOverlapWarnings(nodes), input).toEqual([]);
          }
        }
      }
    }
  });

  it('keeps every ScoreboardMatchingVisualizer topology free of containers and overlap warnings', () => {
    const duts: DutOrdering[] = ['in-order', 'cross-id'];
    const ends = Object.keys(endOfTestLabels) as EndOfTest[];
    for (const policy of POLICIES) {
      for (const dut of duts) {
        for (const mutant of MUTANTS) {
          for (const endOfTest of ends) {
            for (const checkPhase of [false, true]) {
              const result = runScoreboard({ policy, dut, mutant, endOfTest, checkPhase });
              for (const step of [undefined, ...result.steps]) {
                const { nodes } = scoreboardTopologyDiagram(policy, step);
                const input = `policy=${policy} dut=${dut} mutant=${mutant} endOfTest=${endOfTest} checkPhase=${checkPhase}`;
                expect(nodes.length, input).toBeGreaterThan(0);
                expect(nodes.some((n) => n.container), input).toBe(false);
                expect(containerOverlapWarnings(nodes), input).toEqual([]);
              }
            }
          }
        }
      }
    }
  });
  it('has no container-overlap warnings for every CounterBenchLab anatomy run', () => {
    const lengths = [...new Set<number>([...RUN_LENGTHS, LESSON_CHECKS])];
    for (const dut of BENCH_DUT_IDS) {
      for (const form of COMPARE_FORM_IDS) {
        for (const checks of lengths) {
          // The lab offers no second reset or one at any edge 1 to checks - 1; HOLE_FILL_EDGE is the mutation table's.
          const edges = Array.from({ length: checks - 1 }, (_, i) => i + 1);
          for (const midResetAt of [...new Set<number | null>([null, ...edges, HOLE_FILL_EDGE])]) {
            const { nodes } = counterAnatomyDiagram(runBench({ dut, form, checks, midResetAt: midResetAt !== null && midResetAt < checks ? midResetAt : null }));
            const input = `dut=${dut} form=${form} checks=${checks} midResetAt=${String(midResetAt)}`;
            expect(nodes.some((n) => n.container), input).toBe(true);
            expect(containerOverlapWarnings(nodes), input).toEqual([]);
          }
        }
      }
    }
  });
});
