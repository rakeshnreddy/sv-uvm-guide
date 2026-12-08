"use client";

import React, { useMemo, useState } from "react";

import { BlockDiagram, type DiagramEdge, type DiagramNode, type DiagramPort } from "@/components/visual-system/BlockDiagram";
import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { DEFAULT_AGENT_CONFIG, agentSource, buildAgent, type AgentBuildConfig, type AgentBuildResult, type Level } from "@/lib/vip-agent-model";
import { cn } from "@/lib/utils";

const ASSUMPTIONS = [
  "uvm_agent::build_phase reads an \"is_active\" config_db entry into is_active (default UVM_ACTIVE), and get_is_active() returns it (uvm-core src/comps/uvm_agent.svh, IEEE 1800.2-2020 §13.4).",
  "The agent code on the right builds the driver and sequencer only when get_is_active() == UVM_ACTIVE; nothing is built and then disabled.",
  "A VIP that keeps the mode in its own config object should copy cfg.is_active into is_active so get_is_active() stays the one answer.",
  "Bus contention is shown as a fact (two drivers on one bus), not simulated at the pin level.",
];

const passiveOptions: PredictionOption[] = [
  {
    id: "mon-cov",
    label: "Monitor and coverage only; driver and sequencer are never created",
    correct: true,
    feedback:
      "The if (get_is_active() == UVM_ACTIVE) branch is skipped, so create() is never called for the driver or sequencer. Their handles stay null; there is no object to disable.",
  },
  {
    id: "all-disabled",
    label: "All four are built; the driver is just switched off",
    correct: false,
    feedback:
      "Passive does not mean built-but-idle. The driver and sequencer are never constructed, which is why anything that touches agent.sequencer in passive mode hits a null handle.",
  },
  {
    id: "sqr-only",
    label: "Monitor, coverage and an idle sequencer; no driver",
    correct: false,
    feedback: "The sequencer only exists to feed a driver, and the standard agent code creates both inside the same active-only branch.",
  },
  {
    id: "none",
    label: "Nothing: a passive agent is skipped entirely",
    correct: false,
    feedback: "The agent itself is still built. Its monitor keeps turning bus activity into transactions for scoreboards and coverage; that is the whole point of reuse.",
  },
];

// Figure look (DESIGN.md section 14): lit objects in their role's hue, one focal part per state.
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part sits higher: shadow offset 7 instead of 3. */
const focalRim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
/** A part at rest takes 40% of its hue's body alphas. */
const amberRest = "bg-[linear-gradient(180deg,hsl(var(--fig-amber-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-amber-body)/calc(var(--fig-obj-bottom)*0.4)))]";
const emeraldRest = "bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))]";
const roseFull = "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";

/** Whether the build in this configuration goes wrong (bus contention or a null access in connect_phase). */
const isBroken = (result: AgentBuildResult) => !result.connect.ok || result.busDriver === "contention";

/**
 * The focal part of the drawing, by state: in passive mode the monitor (the part that still watches while the
 * driver and sequencer are never created), in active mode the driver (the part that drives the pins). In a broken
 * configuration the drawing names none: the parts in error are marked by the kit, and the verdict is the focal part.
 */
const focalPart = (result: AgentBuildResult) => (isBroken(result) ? null : result.isActive === "UVM_ACTIVE" ? "drv" : "mon");

export type AgentDiagramShape = "wide" | "tall";

export interface AgentDiagramLayout {
  width: number;
  height: number;
  nodes: DiagramNode[];
  ports: DiagramPort[];
  edges: DiagramEdge[];
}

/**
 * The drawing's parts, ports and lines. "wide" is the desktop drawing: the agent on the left, the design on the
 * right. "tall" is the same drawing for a narrow column (a phone): the scoreboard on top, the agent in two columns
 * (sequencer over driver, coverage over monitor) and the design under the environment, so the whole drawing
 * fits about 270 px at the kit's 11 px phone text floor instead of scrolling sideways. Same parts, same words.
 */
export function agentDiagramLayout(result: AgentBuildResult, shape: AgentDiagramShape): AgentDiagramLayout {
  const soc = result.config.level === "soc";
  const exists = (p: string) => result.parts.find((x) => x.part === p)?.exists ?? false;
  const contention = result.busDriver === "contention";
  const badge = result.isActive === "UVM_ACTIVE" ? "active" : "passive";
  const envLabel = soc ? "soc_env" : "block_env";
  const dutLabel = soc ? "SoC: CPU + SPI" : "SPI block";
  const tall = shape === "tall";
  const at = tall
    ? {
        env: { x: 3, y: 4, w: 214, h: 250 },
        agent: { x: 9, y: 88, w: 170, h: 158 },
        mon: { x: 97, y: 192, w: 76, h: 46 },
        cov: { x: 97, y: 118, w: 76, h: 44 },
        scb: { x: 97, y: 30, w: 88, h: 44 },
        dut: { x: 40, y: 308, w: 120, h: 46 },
        sqr: { x: 15, y: 118, w: 76, h: 44 },
        drv: { x: 15, y: 192, w: 76, h: 46 },
      }
    : {
        env: { x: 6, y: 6, w: 438, h: 228 },
        agent: { x: 20, y: 34, w: 300, h: 190 },
        mon: { x: 36, y: 160, w: 120, h: 48 },
        cov: { x: 184, y: 160, w: 120, h: 48 },
        scb: { x: 336, y: 160, w: 98, h: 48 },
        dut: { x: 470, y: 60, w: 160, h: 150 },
        sqr: { x: 36, y: 64, w: 120, h: 48 },
        drv: { x: 184, y: 64, w: 120, h: 48 },
      };
  const nodes: DiagramNode[] = [
    { id: "env", label: envLabel, kind: "env", ...at.env, container: true },
    { id: "agent", label: "spi_agent", kind: "agent", ...at.agent, container: true, badge },
    { id: "mon", label: "monitor", kind: "monitor", ...at.mon },
    { id: "cov", label: "coverage", kind: "subscriber", ...at.cov },
    { id: "scb", label: "scoreboard", kind: "scoreboard", ...at.scb },
    { id: "dut", label: dutLabel, kind: "dut", ...at.dut, state: contention ? "error" : "normal" },
  ];
  if (exists("sequencer")) nodes.push({ id: "sqr", label: "sequencer", kind: "sequencer", ...at.sqr });
  if (exists("driver")) nodes.push({ id: "drv", label: "driver", kind: "driver", ...at.drv, state: contention ? "error" : "normal" });
  const ports: DiagramPort[] = [{ id: "mon_ap", nodeId: "mon", side: tall ? "right" : "bottom", offset: 0.5, kind: "analysis_port" }];
  // In the tall drawing the design sits under the environment, so no line to it crosses a container's name. The lines
  // meet its top side: alone at its middle, or with the driver's line spread to a third and two thirds by the kit.
  // Each runs down from its part and steps across just above the design. The scoreboard sits above the agent and
  // takes the monitor's items up the channel on the right.
  const pinsAt = exists("driver") ? 120 : 100;
  const edges: DiagramEdge[] = [
    { id: "mon-cov", from: "mon", to: "cov", style: "data", label: "item" },
    { id: "mon-scb", from: "mon_ap", to: "scb", style: "data", label: "item", points: tall ? [[198, 215], [198, 52]] : [[96, 222], [385, 222]] },
    { id: "pins-mon", from: "dut", to: "mon", style: "structural", label: "observe pins", points: tall ? [[pinsAt, 296], [135, 296]] : [[470, 140], [96, 140]] },
  ];
  if (exists("sequencer") && exists("driver")) edges.push({ id: "sqr-drv", from: "sqr", to: "drv", style: "data", label: "req" });
  if (exists("driver"))
    edges.push({ id: "drv-dut", from: "drv", to: "dut", style: "data", label: "drive pins", state: contention ? "error" : "normal", points: tall ? [[53, 296], [80, 296]] : [[400, 88]] });
  return tall ? { width: 220, height: 358, nodes, ports, edges } : { width: 640, height: 240, nodes, ports, edges };
}

/**
 * The drawing's column width (px) from which the wide drawing is shown: below it the wide drawing would fall under its
 * 480 px floor and scroll, so the tall one is shown instead.
 */
export const WIDE_FROM = 496;

/**
 * Both drawings are rendered and CSS shows one. The wrapper is an inline-size container, so its width comes from the
 * column and never from the drawing inside it, and the container query is resolved in the same layout as the drawing:
 * the choice cannot feed back into what it measures, and a screenshot or a resize never sees a stale shape. The hidden
 * drawing is display:none, so it takes no room and is not read by a screen reader. Tailwind reads class names from
 * the source text, so 496 is written out; a unit test checks that it equals WIDE_FROM.
 */
export const shapeClass: Record<AgentDiagramShape, string> = {
  wide: "hidden [@container(min-width:496px)]:block",
  tall: "block [@container(min-width:496px)]:hidden",
};

function AgentDrawing({ result, shape }: { result: AgentBuildResult; shape: AgentDiagramShape }) {
  const layout = agentDiagramLayout(result, shape);
  const tall = shape === "tall";
  const missing = result.parts.filter((p) => !p.exists).map((p) => p.part);
  return (
    <div className={shapeClass[shape]} data-diagram-shape={shape}>
      <BlockDiagram
        title={`spi_agent after build_phase: ${result.parts.filter((p) => p.exists).map((p) => p.part).join(", ")} exist${missing.length ? `; ${missing.join(" and ")} handles are null` : ""}.`}
        width={layout.width}
        minWidth={tall ? layout.width : 480}
        height={layout.height}
        nodes={layout.nodes}
        ports={layout.ports}
        edges={layout.edges}
        showLegend
        phoneFloor={tall}
        placeLabels={tall}
        spreadAnchors={tall}
        focusId={focalPart(result)}
        className={tall ? "mx-auto max-w-[20rem]" : undefined}
      />
    </div>
  );
}

function AgentDiagram({ result }: { result: AgentBuildResult }) {
  const missing = result.parts.some((p) => !p.exists);
  return (
    <div className="[container-type:inline-size]" data-agent-diagram="">
      <AgentDrawing result={result} shape="wide" />
      <AgentDrawing result={result} shape="tall" />
      {missing ? (
        <p className="mt-1 text-xs text-muted-foreground">
          Not drawn because they do not exist: <code className="font-mono">driver = null</code>, <code className="font-mono">sequencer = null</code>.
        </p>
      ) : null}
    </div>
  );
}

/** Active vs passive reuse of one agent, with a prediction about what exists in passive mode. */
export default function VIPReuseVisualizer() {
  const [config, setConfig] = useState<AgentBuildConfig>({ ...DEFAULT_AGENT_CONFIG, level: "soc" });
  const [advanced, setAdvanced] = useState(false);
  const result = useMemo(() => buildAgent(config), [config]);
  const lines: CodeTraceLine[] = agentSource(config).map((l) => ({ text: l.text, key: l.key, owner: "testbench" }));
  const activeKeys = result.isActive === "UVM_ACTIVE" ? "driver" : "if";

  return (
    <VisualFrame
      className="fig-panel"
      label="VIP reuse: active and passive agent"
      eyebrow="Experiment"
      title="One agent, two personalities"
      summary="At block level the agent drives the SPI block. At SoC level the CPU's firmware drives the same bus, so the agent must only watch. Predict what exists in passive mode, then switch levels."
      fidelity="model"
      assumptions={ASSUMPTIONS}
    >
      <PredictionPrompt question="At SoC level the test sets is_active = UVM_PASSIVE. After build_phase, which components exist inside spi_agent?" options={passiveOptions}>
        <div className="space-y-4">
          <SegmentedControl<Level>
            label="Integration level"
            value={config.level}
            onChange={(v) => setConfig((c) => ({ ...c, level: v }))}
            options={[
              { value: "block", label: "Block level: agent drives (UVM_ACTIVE)" },
              { value: "soc", label: "SoC level: firmware drives (UVM_PASSIVE)" },
            ]}
          />
          {/*
            The drawing takes the full row, above the parts list and the code, so it fits its own width at a
            readable size instead of being squeezed below its 480 px floor in half of the grid.
          */}
          <AgentDiagram result={result} />
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            <div className="min-w-0 space-y-3">
              <ul className="space-y-1 text-sm" aria-label="Components after build_phase">
                {result.parts.map((p) => (
                  <li key={p.part} className="flex flex-wrap gap-x-2">
                    {/*
                      A part that exists is a lit testbench object (amber, at rest). A part that does not exist is an
                      empty dashed slot: no object, no hue. Null here is the expected result of passive mode, not an
                      error, so it is not drawn in rose. The chip's 4 px side padding is taken back by a negative
                      margin and a wider minimum, so the text and the line wrap exactly as before.
                    */}
                    <span
                      className={cn(
                        "-ml-1 min-w-[calc(6.5rem+0.25rem)] rounded-md px-1 font-mono",
                        p.exists
                          ? ["text-foreground shadow-[inset_0_0_0_1px_hsl(var(--fig-amber)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]", amberRest]
                          : "text-muted-foreground outline-dashed outline-1 -outline-offset-1 outline-fig-generic",
                      )}
                    >
                      <span aria-hidden className="mr-1">
                        {p.exists ? "✓" : "∅"}
                      </span>
                      {p.part}
                    </span>
                    <span className="text-muted-foreground">{p.exists ? "exists. " : "null. "}{p.why}</span>
                  </li>
                ))}
              </ul>
            </div>
            <CodeTrace label="Test setting and agent code (generated from the model)" lines={lines} activeKey={activeKeys} className="min-w-0" />
          </div>
          <div
            aria-live="polite"
            data-fig-focus={isBroken(result) ? "verdict" : undefined}
            className={cn(
              "rounded-xl text-sm",
              // A broken build is the part in error, so it is the focal part: rose at full strength, a 2 px outline
              // (its padding 1 px less, so the box keeps its size) and the deeper shadow. A right build is an emerald
              // object at rest.
              isBroken(result) ? ["border-2 border-fig-rose bg-clip-padding p-[11px]", roseFull, focalRim] : ["border border-fig-emerald p-3", emeraldRest, rim],
            )}
          >
            <p className="font-semibold text-foreground">{result.summary}</p>
            <ul className="mt-1 space-y-0.5 text-foreground/90">
              <li>
                <strong>Bus driven by: </strong>
                {result.busDriver === "uvm-driver" ? "the UVM driver" : result.busDriver === "cpu" ? "the CPU running firmware" : "both the UVM driver and the CPU (contention)"}
              </li>
              <li>
                <strong>connect_phase: </strong>
                {result.connect.message}
              </li>
              <li>
                <strong>seq.start(spi_agent.sequencer): </strong>
                {result.sequenceStart.message}
              </li>
            </ul>
          </div>
          <div>
            <button
              type="button"
              aria-expanded={advanced}
              onClick={() => setAdvanced((a) => !a)}
              className="text-xs font-medium text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {advanced ? "Hide: break the agent" : "Show: break the agent"}
            </button>
            {advanced ? (
              <div className="mt-2 flex flex-wrap gap-4">
                <label className="flex min-h-10 items-center gap-2 text-xs text-foreground">
                  <input
                    type="checkbox"
                    checked={!config.callsSuperBuild}
                    onChange={(e) => setConfig((c) => ({ ...c, callsSuperBuild: !e.target.checked }))}
                    className="size-5 shrink-0 accent-fig-cyan"
                  />
                  Forget super.build_phase(phase)
                </label>
                <label className="flex min-h-10 items-center gap-2 text-xs text-foreground">
                  <input
                    type="checkbox"
                    checked={!config.guardedConnect}
                    onChange={(e) => setConfig((c) => ({ ...c, guardedConnect: !e.target.checked }))}
                    className="size-5 shrink-0 accent-fig-cyan"
                  />
                  Drop the is_active guard in connect_phase
                </label>
              </div>
            ) : null}
          </div>
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
