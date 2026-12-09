"use client";

import React, { useId, useLayoutEffect, useMemo, useRef, useState } from "react";

import { BlockDiagram, type DiagramEdge, type DiagramNode, type DiagramPort } from "@/components/visual-system/BlockDiagram";
import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { FigureDepthDefs, ObjectBody, ObjectGlow, ObjectRim, ObjectShadow, glowFilter, shadowFilter } from "@/components/visual-system/figure-depth";
import { usePlayback } from "@/components/visual-system/usePlayback";
import {
  analysisImp,
  analysisPort,
  broadcastTrace,
  endpointFullName,
  simulateAnalysisFifo,
  slowSubscriberVerdict,
  type SlowSubscriberChoice,
  type TlmTopology,
} from "@/lib/uvm-tlm-model";
import { cn } from "@/lib/utils";

// ── Scenario data (semantics come from the model) ───────────────────────────

const TOPO: TlmTopology = {
  components: [
    { id: "test", name: "uvm_test_top", parent: null, kind: "test", cls: "bus_test" },
    { id: "env", name: "env", parent: "test", kind: "env", cls: "bus_env" },
    { id: "agt", name: "agt", parent: "env", kind: "agent", cls: "bus_agent" },
    { id: "scb", name: "scb", parent: "env", kind: "scoreboard", cls: "bus_scoreboard" },
    { id: "cov", name: "cov", parent: "env", kind: "subscriber", cls: "bus_coverage" },
    { id: "log", name: "log", parent: "env", kind: "subscriber", cls: "txn_logger" },
  ],
  endpoints: [
    analysisPort("agt", "ap", "bus_item"),
    analysisImp("scb", "item_imp", "bus_item", { ownerCls: "bus_scoreboard" }),
    analysisImp("cov", "analysis_export", "bus_item", { objName: "analysis_imp" }),
    analysisImp("log", "analysis_export", "bus_item", { objName: "analysis_imp" }),
  ],
};

const SUBSCRIBERS = ["scb.item_imp", "cov.analysis_export", "log.analysis_export"];
const TXN = { addr: 0x10, data: 0xa5 };
const WRITE_TIME = 10;

const hex = (n: number) => `0x${n.toString(16)}`;
const fmt = (t: Record<string, number>) => Object.entries(t).map(([k, v]) => `${k}=${hex(v)}`).join(" ");

export const NODES: DiagramNode[] = [
  { id: "env", label: "env", kind: "env", x: 10, y: 10, w: 540, h: 240, container: true },
  { id: "agt", label: "agt", sublabel: "bus_agent (mon inside)", kind: "agent", x: 30, y: 100, w: 150, h: 60 },
  // The subscribers are 214 wide (they were 170), so the imp label at the left edge ("analysis_export", 9 px from the
  // port) ends before the centred part label starts; the rows, the heights and the drawing's size are as before.
  { id: "scb", label: "scb", sublabel: "bus_scoreboard", kind: "scoreboard", x: 326, y: 30, w: 214, h: 50 },
  { id: "cov", label: "cov", sublabel: "bus_coverage", kind: "subscriber", x: 326, y: 105, w: 214, h: 50 },
  { id: "log", label: "log", sublabel: "txn_logger", kind: "subscriber", x: 326, y: 180, w: 214, h: 50 },
];

// Figure look (DESIGN.md section 14): lit objects in their role's hue, neutral glass for parts with no role.
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part sits higher: shadow offset 7 instead of 3. */
const focalRim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
const quietBody = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A part at rest takes 40% of its hue's body alphas. */
const emeraldRest = "bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))]";
const roseFull = "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
/** A recessed well (containers, screens): the call stack and the timeline sit lower than the panel. */
const well = "bg-[hsl(var(--fig-well))]";

const CALL_PREDICTION: PredictionOption[] = [
  {
    id: "same-time",
    label: "At t = 10 ns, after all three write() functions have returned.",
    correct: true,
    feedback: "ap.write() is a loop of ordinary function calls inside the monitor's own process. Each subscriber's write() runs to completion before the next starts, and none can consume time.",
  },
  {
    id: "parallel",
    label: "At t = 10 ns immediately, while the subscribers run in parallel threads.",
    correct: false,
    feedback: "No thread is forked. The subscribers run one after another inside the monitor's call to ap.write(), so the monitor continues only after the last one returns.",
  },
  {
    id: "slowest",
    label: "When the slowest subscriber has finished its checking.",
    correct: false,
    feedback: "write() is a function, so it cannot take simulation time. There is no slow write(): a subscriber that needs time must queue the item and do the work in its own task.",
  },
  {
    id: "delta",
    label: "Three delta cycles later, one per subscriber.",
    correct: false,
    feedback: "A function call schedules no event, so there is no delta cycle. Everything happens in the same scheduling step.",
  },
];

const SLOW_PREDICTION: PredictionOption[] = [
  {
    id: "in-write",
    label: "Inside write(): the monitor simply waits 25 ns each time.",
    correct: false,
    feedback: "write() is a function, and a function cannot contain a delay (IEEE 1800-2023 §13.4). Even if it could, the monitor would stall and miss bus cycles; that is why analysis connections have no back-pressure.",
  },
  {
    id: "fifo",
    label: "Not in write(): queue the item in a uvm_tlm_analysis_fifo and wait in chk's own run_phase thread.",
    correct: true,
    feedback: "The FIFO's write() is a zero-time try_put() into an unbounded queue. The checker's run_phase calls get(), a task that may block, and spends its 25 ns there.",
  },
  {
    id: "auto",
    label: "write() returns at once and UVM runs the check later by itself.",
    correct: false,
    feedback: "UVM queues nothing for you. An analysis port has no buffer; if a subscriber needs one, you add a FIFO.",
  },
  {
    id: "task",
    label: "In a task that write() calls.",
    correct: false,
    feedback: "A function cannot enable a task (IEEE 1800-2023 §13.4), so this does not compile.",
  },
];

const SLOW_CHOICES: { value: SlowSubscriberChoice; label: string }[] = [
  { value: "delay-in-write", label: "#25ns inside write()" },
  { value: "task-in-write", label: "call a task from write()" },
  { value: "analysis-fifo", label: "analysis FIFO + get() loop" },
];

const SLOW_CODE: Record<SlowSubscriberChoice, CodeTraceLine[]> = {
  "delay-in-write": [
    { text: "// bus_checker", owner: "testbench" },
    { text: "function void write(bus_item t);", owner: "testbench" },
    { text: "  #25ns;          // ✕ a function cannot contain a delay", key: "bad", owner: "testbench" },
    { text: "  compare(t);", owner: "testbench" },
    { text: "endfunction", owner: "testbench" },
  ],
  "task-in-write": [
    { text: "// bus_checker", owner: "testbench" },
    { text: "function void write(bus_item t);", owner: "testbench" },
    { text: "  check_response(t);   // ✕ a function cannot call a task", key: "bad", owner: "testbench" },
    { text: "endfunction", owner: "testbench" },
    { text: "task check_response(bus_item t);  // waits ~25 ns", owner: "testbench" },
  ],
  "analysis-fifo": [
    { text: "// bus_env", owner: "testbench" },
    { text: "uvm_tlm_analysis_fifo #(bus_item) chk_fifo;", owner: "testbench" },
    { text: 'chk_fifo = new("chk_fifo", this);            // build_phase', owner: "testbench" },
    { text: "agt.ap.connect(chk_fifo.analysis_export);    // connect_phase", key: "fifo-in", owner: "testbench" },
    { text: "chk.get_port.connect(chk_fifo.get_export);", key: "fifo-out", owner: "testbench" },
    { text: "" },
    { text: "// bus_checker::run_phase", owner: "testbench" },
    { text: "forever begin", owner: "testbench" },
    { text: "  get_port.get(t);         // task: blocks until an item is queued", key: "get", owner: "testbench" },
    { text: "  wait_for_response(t);    // ~25 ns", owner: "testbench" },
    { text: "  compare(t);", owner: "testbench" },
    { text: "end", owner: "testbench" },
  ],
};

const WRITES = [10, 20, 30, 40];
const SERVICE = 25;

type Section = "trace" | "slow";

/** Analysis broadcast: an ordered, zero-time call trace, and why a slow subscriber needs a FIFO. */
export default function AnalysisBroadcastVisualizer({ section: initialSection = "trace" }: { section?: Section }) {
  const [section, setSection] = useState<Section>(initialSection);
  return (
    <VisualFrame
      className="fig-panel"
      label="Analysis port broadcast"
      eyebrow="Watch it run"
      title="What ap.write(t) really does"
      summary="An analysis port calls every connected subscriber's write() in turn, inside the monitor's own process, at one simulation time."
      fidelity="model"
      assumptions={[
        "Call order follows uvm-core 2020.3.1: write() walks the imps resolved at end_of_elaboration, stored by full name. IEEE 1800.2 promises no order.",
        "The checker's 25 ns per item and the monitor's 10 ns write spacing are example numbers.",
        "Compiler messages are paraphrased; wording differs by tool.",
      ]}
    >
      <SegmentedControl
        label="View"
        value={section}
        onChange={setSection}
        options={[
          { value: "trace", label: "Call trace" },
          { value: "slow", label: "Slow subscriber" },
        ]}
      />
      {section === "trace" ? <CallTrace /> : <SlowSubscriber />}
    </VisualFrame>
  );
}

function CallTrace() {
  const [connectOrder, setConnectOrder] = useState<string[]>(SUBSCRIBERS);
  const [mutate, setMutate] = useState(false);
  const trace = useMemo(
    () =>
      broadcastTrace({
        topo: TOPO,
        portId: "agt.ap",
        connectOrder,
        txn: TXN,
        time: WRITE_TIME,
        mutation: mutate ? { impId: "cov.analysis_export", field: "data", to: 0 } : undefined,
      }),
    [connectOrder, mutate],
  );
  const playback = usePlayback(trace.steps.length, `${connectOrder.join()}-${mutate}`);
  const step = trace.steps[Math.min(playback.index, trace.steps.length - 1)];
  const final = trace.steps[trace.steps.length - 1];
  const scbSaw = final.seen["scb.item_imp"];

  const move = (i: number, delta: -1 | 1) => {
    const j = i + delta;
    if (j < 0 || j >= connectOrder.length) return;
    const next = [...connectOrder];
    [next[i], next[j]] = [next[j], next[i]];
    setConnectOrder(next);
  };

  const ports: DiagramPort[] = [
    { id: "agt.ap", nodeId: "agt", side: "right", offset: 0.5, kind: "analysis_port", label: "ap", state: step.callStack.length > 1 ? "active" : "normal" },
    { id: "scb.item_imp", nodeId: "scb", side: "left", offset: 0.5, kind: "analysis_imp", label: "item_imp", state: step.current === "scb.item_imp" ? "active" : "normal" },
    { id: "cov.analysis_export", nodeId: "cov", side: "left", offset: 0.5, kind: "analysis_imp", label: "analysis_export", state: step.current === "cov.analysis_export" ? "active" : "normal" },
    { id: "log.analysis_export", nodeId: "log", side: "left", offset: 0.5, kind: "analysis_imp", label: "analysis_export", state: step.current === "log.analysis_export" ? "active" : "normal" },
  ];
  const edges: DiagramEdge[] = connectOrder.map((imp) => ({
    id: imp,
    from: "agt.ap",
    to: imp,
    style: "data",
    label: `#${trace.order.indexOf(imp) + 1} write(t)`,
    state: step.current === imp ? "active" : step.current ? "dim" : "normal",
  }));
  const nodes = NODES.map((n) => ({ ...n, state: step.current?.startsWith(`${n.id}.`) ? ("active" as const) : ("normal" as const) }));
  // On a call step the kit's active state marks the executing subscriber (raised, in cyan). On the enter and return
  // steps no part is in a state and the monitor (in agt) is the one running, so it is named as the focal part
  // (paint only: the kit changes no text or accessible name for it).
  const focusId = step.current ? null : "agt";

  const codeLines: CodeTraceLine[] = [
    { text: "// bus_env::connect_phase", owner: "testbench" },
    ...trace.connectCode.map((text, i) => ({ text, key: connectOrder[i], owner: "testbench" as const })),
    { text: "" },
    { text: "// bus_monitor::run_phase (inside agt)", owner: "testbench" },
    { text: "ap.write(t);          // t = new item, sampled at t = 10 ns", key: "write", owner: "testbench" },
    { text: "@(vif.mon_cb);        // next statement", key: "after", owner: "testbench" },
  ];
  const activeKey = step.current ?? (playback.index === 0 ? "write" : "after");

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        The env connects three subscribers to <code className="font-mono">agt.ap</code>. Predict the timing, then step through the calls. Afterwards, reorder the{" "}
        <code className="font-mono">connect()</code> lines and watch whether the call order changes.
      </p>
      <PredictionPrompt resetKey="trace" question="The monitor calls ap.write(t) at t = 10 ns. When does the monitor's next statement run?" options={CALL_PREDICTION}>
        <div className="space-y-4">
          <BlockDiagram
            title={`Analysis broadcast at t = ${WRITE_TIME} ns. Call order: ${trace.order.map((i) => i.split(".")[0]).join(", ")}. ${step.what}`}
            width={560}
            height={260}
            nodes={nodes}
            ports={ports}
            edges={edges}
            tokens={step.current ? [{ edgeId: step.current, t: 0.85, label: "t", tone: "data" }] : []}
            showLegend
            focusId={focusId}
          />
          <PlaybackControls playback={playback} stepCount={trace.steps.length} stepNoun="Call" describeStep={(i) => trace.steps[i]?.what ?? ""} />
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            <div className={cn("rounded-xl border border-fig-generic p-3 text-[15px]", quietBody, rim)} aria-live="polite">
              <p className="mb-1 text-label text-muted-foreground">
                t = {step.time} ns · step {playback.index + 1} of {trace.steps.length}
              </p>
              <p className="text-foreground">
                <strong>What: </strong>
                {step.what.replace(/=(\d+)/g, (_, n) => `=${hex(Number(n))}`)}
              </p>
              <p className="mt-1 text-muted-foreground">
                <strong className="text-foreground">Why: </strong>
                {step.why}
              </p>
            </div>
            <div className={cn("rounded-xl border border-fig-generic p-3", well)}>
              <p className="mb-1 text-label text-muted-foreground">Call stack (one process)</p>
              <ol className="space-y-0.5 font-mono text-xs [font-variant-ligatures:none]" aria-label="Call stack">
                {step.callStack.map((frame, i) => (
                  // The innermost frame is the one executing now (cyan).
                  <li key={frame} style={{ paddingLeft: `${i * 10}px` }} className={i === step.callStack.length - 1 ? "text-fig-cyan-text" : undefined}>
                    {i > 0 ? "└ " : ""}
                    {frame}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className={cn("rounded-xl border border-fig-generic p-3 text-sm", quietBody, rim)}>
            <p className="font-semibold text-foreground">
              Call order: {trace.order.map((imp) => endpointFullName(TOPO, TOPO.endpoints.find((e) => e.id === imp)!)).join(" → ")}
            </p>
            <p className="mt-1 text-muted-foreground">
              uvm-core sorts the imps by full name when it resolves bindings, so cov runs before log, and log before scb, whatever order the{" "}
              <code className="font-mono">connect()</code> calls are in. Treat the order as unspecified: no subscriber may depend on another having seen the item.
            </p>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={mutate} onChange={(e) => setMutate(e.target.checked)} className="size-5 shrink-0 accent-fig-rose" />
              Bug: cov.write() clears <code className="font-mono">t.data</code> after sampling coverage
            </label>
            <p
              className={cn("mt-2 font-mono text-xs [font-variant-ligatures:none]", scbSaw.data === TXN.data ? "text-fig-emerald-text" : "text-fig-rose-text")}
              aria-live="polite"
            >
              {scbSaw.data === TXN.data
                ? `✓ UVM_INFO @ 10: uvm_test_top.env.scb [SCB] match: ${fmt(scbSaw)}`
                : `✕ UVM_ERROR @ 10: uvm_test_top.env.scb [SCB] mismatch: expected data=${hex(TXN.data)}, got ${fmt(scbSaw)}`}
            </p>
            {mutate ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Every subscriber receives the same handle. cov runs first, so log and scb see the cleared field. Subscribers must not modify the item; clone it if you need to change a copy.
              </p>
            ) : null}
          </div>
        </div>
      </PredictionPrompt>
      <CodeTrace
        label="Connect order (reorder with the arrows) and the monitor's call"
        lines={codeLines}
        activeKey={activeKey}
        renderLineControl={(line) => {
          const i = connectOrder.indexOf(line.key ?? "");
          if (i < 0) return null;
          return (
            <span className="flex gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${line.text} up`} className={arrowClass}>
                ↑
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === connectOrder.length - 1} aria-label={`Move ${line.text} down`} className={arrowClass}>
                ↓
              </button>
            </span>
          );
        }}
      />
    </div>
  );
}

const arrowClass =
  "h-7 w-7 rounded-md border border-slate-500 text-[12px] text-slate-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 disabled:opacity-30";

function SlowSubscriber() {
  const [choice, setChoice] = useState<SlowSubscriberChoice>("delay-in-write");
  const [endOfTest, setEndOfTest] = useState<"45" | "110">("45");
  const verdict = slowSubscriberVerdict(choice);
  const sim = useMemo(() => simulateAnalysisFifo({ writeTimes: WRITES, serviceTime: SERVICE, endOfTest: Number(endOfTest) }), [endOfTest]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        A new subscriber, <code className="font-mono">chk</code>, must wait about 25 ns for the DUT&apos;s response before it can check each item. The monitor writes an item every 10 ns.
      </p>
      <PredictionPrompt resetKey="slow" question="Where can chk's 25 ns of waiting go?" options={SLOW_PREDICTION}>
        <div className="space-y-4">
          <SegmentedControl label="chk implementation" value={choice} onChange={setChoice} options={SLOW_CHOICES} />
          <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
            <CodeTrace label="chk code" lines={SLOW_CODE[choice]} activeKey={verdict.compiles ? undefined : "bad"} />
            {/*
              A compile error is the part in error, so it is the focal part: rose at full strength, a 2 px outline (its
              padding 1 px less, so the box keeps its size) and the deeper shadow. The FIFO version compiles: an emerald
              object at rest, and the timeline below carries the focal part.
            */}
            <div
              aria-live="polite"
              data-fig-focus={verdict.compiles ? undefined : "compile-error"}
              className={cn(
                "rounded-xl text-sm",
                verdict.compiles ? ["border border-fig-emerald p-3", emeraldRest, rim] : ["border-2 border-fig-rose bg-clip-padding p-[11px]", roseFull, focalRim],
              )}
            >
              <p className={cn("font-semibold", verdict.compiles ? "text-fig-emerald-text" : "text-fig-rose-text")}>
                {verdict.compiles ? "✓ " : "✕ "}
                {verdict.message}
              </p>
              <p className="mt-1 text-muted-foreground">
                <strong className="text-foreground">Rule: </strong>
                {verdict.rule}
              </p>
            </div>
          </div>
          {verdict.compiles ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="text-muted-foreground">Test drops its last objection at</span>
                <SegmentedControl
                  label="End of test"
                  value={endOfTest}
                  onChange={setEndOfTest}
                  options={[
                    { value: "45", label: "t = 45 ns" },
                    { value: "110", label: "t = 110 ns" },
                  ]}
                />
              </div>
              <FifoTimeline sim={sim} endOfTest={Number(endOfTest)} />
              <p className="text-sm text-foreground" aria-live="polite">
                The monitor never waits (0 ns): every write() returns at once and the FIFO holds up to {sim.maxUsed} items.{" "}
                {sim.uncheckedAtEnd.length > 0
                  ? `Ending at ${endOfTest} ns leaves item${sim.uncheckedAtEnd.length > 1 ? "s" : ""} #${sim.uncheckedAtEnd.join(", #")} unchecked: keep an objection until chk is idle, or report a non-empty FIFO in check_phase.`
                  : "Every item is checked before the test ends."}
              </p>
            </div>
          ) : null}
        </div>
      </PredictionPrompt>
    </div>
  );
}

/**
 * The width the timeline is drawn at, in CSS px, so its viewBox is that width and its text keeps its size (DESIGN.md
 * section 14: text in a drawing must not scale with it). Before it is measured, the old 560-unit drawing width.
 */
function useDrawnWidth(ref: React.RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(560);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      if (w > 0) setWidth(w);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

const END_LABEL = "test ends";

/**
 * The monitor's writes, the FIFO's backlog and the checker's work on one time axis, drawn on a screen (a well). The
 * drawing is laid out in CSS px at the width it is shown at: row names sit above their lanes, so the time axis takes
 * the whole width, and every label is at least 11.5 px (at 560 px and wider, the size the old drawing had there).
 * The focal part is the one the state names: the unchecked items when the test ends too early (rose, raised), else
 * the FIFO's backlog, which is what lets the monitor never wait (indigo, full strength).
 */
function FifoTimeline({ sim, endOfTest }: { sim: ReturnType<typeof simulateAnalysisFifo>; endOfTest: number }) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const W = useDrawnWidth(box);
  const tMax = 120;
  // Text: the old sizes scaled with a 560-unit drawing; never below 11.5 px, never below what they were.
  const k = W / 560;
  const big = Math.max(11.5, 10 * k);
  const small = Math.max(11.5, 9 * k);
  const x0 = 14;
  const x1 = W - 14;
  const x = (t: number) => x0 + ((x1 - x0) * t) / tMax;
  const label = `Timeline 0 to ${tMax} ns. Monitor writes at ${WRITES.join(", ")} ns. Checker busy ${sim.items
    .map((it) => `#${it.id} ${it.startedAt}-${it.doneAt} ns`)
    .join(", ")}. FIFO peaks at ${sim.maxUsed}. Test ends at ${endOfTest} ns.`;
  const steps = sim.occupancy;
  const unchecked = sim.uncheckedAtEnd.length > 0;
  const step = 14 * Math.max(1, k * 0.9);

  // Vertical layout, top to bottom: the write lane, the FIFO lane, the chk lane, the axis.
  const writeName = big + 4;
  const writeIds = writeName + small + 6;
  const diamondY = writeIds + 4;
  const writeLane = { top: writeIds - small - 2, bottom: diamondY + 16 };
  const fifoName = writeLane.bottom + big + 12;
  const fifoBase = fifoName + 6 + small + 4 + sim.maxUsed * step;
  const fifoLane = { top: fifoName + 6, bottom: fifoBase + 4 };
  const chkName = fifoLane.bottom + big + 12;
  const boxH = small + 12;
  const boxY = chkName + 8;
  const chkLane = { top: boxY - 4, bottom: boxY + boxH + 4 };
  const gridBottom = chkLane.bottom + 2;
  const tickY = gridBottom + small + 4;
  const axisY = tickY + small + 4;
  const H = Math.ceil(axisY + 5);
  const lanes = [writeLane, fifoLane, chkLane];
  const endX = x(endOfTest);
  // "test ends" sits right of its line, or left of it where it would leave the drawing.
  const endLabelLeft = endX + 4 + END_LABEL.length * small * 0.58 > W;
  const lastDone = sim.items[sim.items.length - 1].doneAt;
  const fifoFocus = !unchecked;
  // Every lane label, placed once: drawn in its lane, and cut out of the end-of-test line so the line breaks around it.
  const laneLabels: { key: string; x: number; y: number; text: string; anchor?: "middle" }[] = [
    ...sim.items.map((it) => ({ key: `w${it.id}`, x: x(it.writtenAt), y: writeIds, text: `#${it.id}`, anchor: "middle" as const })),
    ...steps
      .filter((o) => o.used > 0)
      .map((o) => ({ key: `o${o.t}`, x: x(o.t) + 4, y: fifoBase - o.used * step - 4, text: String(o.used) })),
    ...sim.items.map((it) => ({
      key: `c${it.id}`,
      x: x(it.startedAt) + 5,
      y: boxY + boxH / 2 + small * 0.35,
      text: `#${it.id} ${sim.uncheckedAtEnd.includes(it.id) ? "✕" : "✓"}`,
    })),
  ];
  const endMask = `${id}-end-mask`;

  return (
    <figure className={cn("fig-stage rounded-xl border border-fig-generic", well)}>
      <div ref={box} className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label}>
          <defs>
            <FigureDepthDefs id={id} hues={["indigo", "emerald", "rose"]} width={W} height={H} />
            {/* Luminance mask (not painted): the line shows where white, and is cut where a lane label sits. */}
            <mask id={endMask} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
              <rect x={0} y={0} width={W} height={H} fill="white" />
              {laneLabels.map((l) => (
                <text key={l.key} x={l.x} y={l.y} textAnchor={l.anchor} fontSize={small} fill="black" stroke="black" strokeWidth={6} strokeLinejoin="round">
                  {l.text}
                </text>
              ))}
            </mask>
          </defs>
          {/* Each lane is a recessed strip, so the three rows read as one screen. */}
          <g aria-hidden className="fig-fx">
            {lanes.map((lane) => (
              <rect key={lane.top} x={x0 - 6} y={lane.top} width={x1 - x0 + 12} height={lane.bottom - lane.top} rx={6} className="fig-well" />
            ))}
          </g>
          {[0, 20, 40, 60, 80, 100, 120].map((t) => (
            <g key={t}>
              {lanes.map((lane) => (
                <line key={lane.top} x1={x(t)} x2={x(t)} y1={lane.top} y2={lane.bottom} className="stroke-border" strokeWidth={0.6} />
              ))}
              <text x={x(t)} y={tickY} textAnchor="middle" className="fill-muted-foreground" fontSize={small}>
                {t}
              </text>
            </g>
          ))}
          <text x={x1} y={axisY} textAnchor="end" className="fill-muted-foreground" fontSize={small}>
            simulation time, ns
          </text>

          <text x={x0 - 4} y={writeName} className="fill-foreground font-semibold" fontSize={big}>mon write()</text>
          {sim.items.map((it) => (
            <g key={`w${it.id}`}>
              <path d={`M${x(it.writtenAt)},${diamondY} l6,6 l-6,6 l-6,-6 z`} className="fill-fig-cyan" />
              <text x={x(it.writtenAt)} y={writeIds} textAnchor="middle" className="fill-foreground" fontSize={small}>
                #{it.id}
              </text>
            </g>
          ))}

          <text x={x0 - 4} y={fifoName} className="fill-foreground font-semibold" fontSize={big}>FIFO used()</text>
          {/* The backlog is data waiting (indigo): a lit object, at full strength and raised when it is the focal part. */}
          <g aria-hidden className="fig-fx fig-fx-blur" filter={shadowFilter(id)}>
            {steps.map((o, i) => {
              const next = steps[i + 1]?.t ?? lastDone;
              const w = Math.max(0, x(next) - x(o.t));
              return o.used > 0 ? <ObjectShadow key={o.t} x={x(o.t)} y={fifoBase - o.used * step} w={w} h={o.used * step} rx={1} rise={fifoFocus ? 5 : 2} /> : null;
            })}
          </g>
          <g data-fig-focus={fifoFocus ? "fifo-backlog" : undefined}>
            {steps.map((o, i) => {
              const next = steps[i + 1]?.t ?? lastDone;
              const w = Math.max(0, x(next) - x(o.t));
              const y = fifoBase - o.used * step;
              return (
                <g key={`o${o.t}`}>
                  {o.used > 0 ? <ObjectBody id={id} hue="indigo" x={x(o.t)} y={y} w={w} h={o.used * step} rx={1} level={fifoFocus ? "full" : "rest"} /> : null}
                  <rect x={x(o.t)} y={y} width={w} height={o.used * step} className="fill-none stroke-fig-indigo" strokeWidth={fifoFocus ? 1.6 : 1} />
                  {o.used > 0 ? <ObjectRim id={id} x={x(o.t)} y={y} w={w} h={o.used * step} rx={1} /> : null}
                  {o.used > 0 ? (
                    <text x={x(o.t) + 4} y={y - 4} className="fill-foreground" fontSize={small}>
                      {o.used}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>

          <text x={x0 - 4} y={chkName} className="fill-foreground font-semibold" fontSize={big}>chk busy</text>
          <g aria-hidden className="fig-fx fig-fx-blur" filter={shadowFilter(id)}>
            {sim.items.map((it) => (
              <ObjectShadow key={it.id} x={x(it.startedAt)} y={boxY} w={x(it.doneAt) - x(it.startedAt) - 2} h={boxH} rx={4} rise={sim.uncheckedAtEnd.includes(it.id) ? 7 : 3} />
            ))}
          </g>
          {unchecked ? (
            <g aria-hidden className="fig-fx fig-fx-blur" filter={glowFilter(id)}>
              {sim.items
                .filter((it) => sim.uncheckedAtEnd.includes(it.id))
                .map((it) => (
                  <ObjectGlow key={it.id} hue="rose" x={x(it.startedAt)} y={boxY} w={x(it.doneAt) - x(it.startedAt) - 2} h={boxH} rx={4} soft />
                ))}
            </g>
          ) : null}
          {/* A checked item is an emerald object at rest; an item the test ends before is rose at full strength, dashed. */}
          {[false, true].map((late) => (
            <g key={String(late)} data-fig-focus={late && unchecked ? "unchecked-items" : undefined}>
              {sim.items
                .filter((it) => sim.uncheckedAtEnd.includes(it.id) === late)
                .map((it) => {
                  const w = x(it.doneAt) - x(it.startedAt) - 2;
                  return (
                    <g key={`c${it.id}`}>
                      <ObjectBody id={id} hue={late ? "rose" : "emerald"} x={x(it.startedAt)} y={boxY} w={w} h={boxH} rx={4} level={late ? "full" : "rest"} />
                      <rect
                        x={x(it.startedAt)}
                        y={boxY}
                        width={w}
                        height={boxH}
                        rx={4}
                        className={late ? "fill-none stroke-fig-rose" : "fill-none stroke-fig-emerald"}
                        strokeWidth={late ? 2 : 1.2}
                        strokeDasharray={late ? "4 3" : undefined}
                      />
                      <ObjectRim id={id} x={x(it.startedAt)} y={boxY} w={w} h={boxH} rx={4} />
                      <text x={x(it.startedAt) + 5} y={boxY + boxH / 2 + small * 0.35} className="fill-foreground" fontSize={small}>
                        #{it.id} {late ? "✕" : "✓"}
                      </text>
                    </g>
                  );
                })}
            </g>
          ))}

          {/* The end of the test is a testbench decision (amber), a dashed line across every lane. */}
          <line
            x1={endX}
            x2={endX}
            y1={writeLane.top - 2}
            y2={gridBottom}
            className="stroke-fig-amber"
            strokeWidth={1.6}
            strokeDasharray="6 4"
            mask={`url(#${endMask})`}
          />
          <text
            x={endLabelLeft ? endX - 4 : endX + 4}
            y={writeName}
            textAnchor={endLabelLeft ? "end" : "start"}
            className="fill-fig-amber-text font-semibold"
            fontSize={small}
          >
            {END_LABEL}
          </text>
        </svg>
      </div>
      <figcaption className="mt-1 text-xs text-muted-foreground">
        ◆ write() (zero time) · shaded steps: items waiting in the FIFO · boxes: chk checking an item (✓ done before the end, ✕ dashed: unfinished)
      </figcaption>
    </figure>
  );
}
