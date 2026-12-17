"use client";

import React, { useEffect, useMemo, useState } from "react";

import { UvmLog } from "@/components/diagrams/AnimatedUvmSequenceDriverHandshakeDiagram";
import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { runVirtualSequence, vseqBodySource, type VseqDispatch, type VseqRun } from "@/lib/uvm-sequencer-model";
import { cn } from "@/lib/utils";

const ASSUMPTIONS = [
  "Each agent's timeline comes from the sequencer model: config items take 20 ns each (2 items), data items 10 ns each (3 items).",
  "The test raises an objection, calls vseq.start(env.vsqr), and drops the objection when start() returns. No drain time.",
  "start() is a blocking task: it returns when the child's body() has finished.",
];

const DISPATCH_LABEL: Record<VseqDispatch, string> = {
  ordered: "one after another",
  fork_join: "fork … join",
  fork_join_none: "fork … join_none",
};

type AnswerId = "zero" | "after" | "never" | "fatal";

function correctAnswer(run: VseqRun): AnswerId {
  if (run.outcome.kind === "fatal") return "fatal";
  if (run.outcome.kind === "killed") return "never";
  return run.firstDataAt === 0 ? "zero" : "after";
}

function buildOptions(dispatch: VseqDispatch, assigned: boolean, run: VseqRun): PredictionOption[] {
  const right = correctAnswer(run);
  const cfgDone = 40;
  const fb: Record<AnswerId, string> = {
    zero:
      right === "zero"
        ? "fork starts both branches at the same time; join only waits for both to finish. The data driver gets D1 at 0 ns while the configuration is still being written."
        : dispatch === "ordered"
          ? "Without fork, d.start() is not reached until c.start() returns: start() blocks until the child's body() is done."
          : "Both children would start at 0 ns, but something ends the run before D1 is driven.",
    after:
      right === "after"
        ? `c.start() blocks until cfg_seq has sent its last item (t = ${cfgDone} ns). Only then does body() reach d.start().`
        : dispatch === "ordered"
          ? "That is what this order intends, but the run never gets that far."
          : "That is the sequential version. fork does not order its branches; it runs them at the same time.",
    never:
      right === "never"
        ? "join_none returns at once, so body() and vseq.start() return at 0 ns and the test drops its objection. Use join, or wait fork before body() ends."
        : "vseq.start() blocks until body() returns, and with join (or no fork) body() waits for the children, so the test stays alive.",
    fatal:
      right === "fatal"
        ? "p_sequencer.data_sqr is null, so data_seq runs with no sequencer and its start_item() is UVM_FATAL [SEQ]. Assign the handle in env.connect_phase."
        : assigned
          ? "The env assigns vsqr.data_sqr in connect_phase, so p_sequencer.data_sqr is a valid sequencer."
          : "The handle is null, but this dispatch ends the run before data_seq calls start_item().",
  };
  return [
    { id: "zero", label: "t = 0 ns, in parallel with the first config item", correct: right === "zero", feedback: fb.zero },
    { id: "after", label: `t = ${cfgDone} ns, right after cfg_seq returns`, correct: right === "after", feedback: fb.after },
    { id: "never", label: "Never: the test ends before any data item is driven", correct: right === "never", feedback: fb.never },
    { id: "fatal", label: "Never: data_seq hits a UVM_FATAL", correct: right === "fatal", feedback: fb.fatal },
  ];
}

function envSource(assigned: boolean): CodeTraceLine[] {
  return [
    { text: "// env.connect_phase", owner: "testbench" },
    { text: "vsqr.cfg_sqr  = cfg_agt.sqr;" },
    { text: assigned ? "vsqr.data_sqr = data_agt.sqr;" : "// vsqr.data_sqr = data_agt.sqr;   <- forgotten", key: "assign" },
    { text: "" },
    { text: "// test.run_phase" },
    { text: "phase.raise_objection(this);" },
    { text: "vseq.start(env.vsqr);   // blocks until body() returns" },
    { text: "phase.drop_objection(this);" },
  ];
}

function Timeline({ run }: { run: VseqRun }) {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const phone = window.matchMedia?.("(max-width: 639px)");
    if (!phone) return;
    const update = () => setCompact(phone.matches);
    update();
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);
  // Reserve a lane for the two event names, even when both occur at 40 ns.
  const W = compact ? 300 : 560;
  const left = compact ? 96 : 112;
  const maxT = Math.max(70, run.endOfTest, run.cfgDoneAt ?? 0);
  const x = (t: number) => left + ((W - left - 14) * t) / maxT;
  const rows: { id: "vseq" | "cfg" | "data"; label: string }[] = [
    { id: "vseq", label: "soc_vseq" },
    { id: "cfg", label: "cfg_sqr/drv" },
    { id: "data", label: "data_sqr/drv" },
  ];
  const rowH = 32;
  const H = 183;
  const marker = x(run.endOfTest);
  const firstItem = run.bars.find((bar) => bar.lane === "data");
  const fault = run.outcome.kind !== "ok";
  const font = compact ? "text-[11px]" : "text-xs";
  const ticks = Array.from({ length: Math.floor(maxT / 10) + 1 }, (_, i) => i * 10);
  const endLabel = run.outcome.kind === "fatal" ? "UVM_FATAL" : "test ends";
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_5px_-3px_hsl(var(--fig-obj-shadow))]">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={cn("mx-auto block h-auto w-full min-w-[300px] max-sm:max-w-[360px]", font)}
        role="img"
        aria-label={`Timeline: ${run.bars.map((b) => `${b.label} from ${b.start} to ${b.end} ns`).join("; ") || "no items driven"}. ${run.outcome.summary}`}
      >
        {rows.map((r, i) => {
          const y = 24 + i * rowH;
          return (
            <g key={r.id}>
              <rect x={3} y={y} width={W - 6} height={rowH - 2} rx={4} className="fig-well" />
              <text x={5} y={y + 19} className="fill-foreground font-mono font-semibold">{r.label}</text>
              {r.id === "vseq" ? (
                run.vseqReturnsAt > 0 ? (
                  <rect x={x(0)} y={y + 10} width={x(run.vseqReturnsAt) - x(0)} height={10} rx={5} className="fill-fig-amber-fill stroke-fig-amber" strokeWidth={1.5} />
                ) : (
                  <text x={x(0) + 5} y={y + 19} className="fill-foreground">
                    body() returned at 0 ns
                  </text>
                )
              ) : (
                run.bars.filter((bar) => bar.lane === r.id).map((bar) => {
                  const first = bar === firstItem;
                  const start = x(bar.start);
                  const end = x(bar.end);
                  return (
                    <g key={bar.label}>
                      <rect
                        data-fig-focus={first ? "first-data-item" : undefined}
                        x={start + 2}
                        y={y + (first ? 3 : 5)}
                        width={end - start - 4}
                        height={first ? 24 : 20}
                        rx={4}
                        className={cn(
                          first
                            ? "stroke-foreground [filter:drop-shadow(0_2px_2px_hsl(var(--fig-obj-shadow)))]"
                            : "fill-fig-indigo-fill stroke-fig-indigo",
                          first && (fault ? "fill-fig-rose-fill" : "fill-fig-emerald-fill"),
                        )}
                        strokeWidth={first ? 2.5 : 1.5}
                      />
                      <text x={(start + end) / 2} y={y + 19} textAnchor="middle" className="fill-foreground font-mono font-bold">
                        {bar.label}
                      </text>
                    </g>
                  );
                })
              )}
            </g>
          );
        })}
        {run.cfgDoneAt !== undefined ? (
          <g>
            <line x1={x(run.cfgDoneAt)} x2={x(run.cfgDoneAt)} y1={86} y2={136} className="stroke-foreground" strokeDasharray="4 3" strokeWidth={1.5} />
            <text x={x(run.cfgDoneAt) + 4} y={133} className="fill-foreground">
              config done
            </text>
          </g>
        ) : null}
        <line x1={marker} x2={marker} y1={6} y2={118} className={fault ? "stroke-fig-rose" : "stroke-fig-emerald"} strokeWidth={2} />
        {!firstItem && (
          <rect data-fig-focus="stop" x={marker - 4} y={92} width={8} height={22} rx={3} strokeWidth={2} className="fill-fig-rose stroke-foreground" />
        )}
        <text
          x={marker + (marker > W - 84 ? -5 : 5)}
          textAnchor={marker > W - 84 ? "end" : "start"}
          y={16}
          className={cn("font-bold", fault ? "fill-fig-rose-text" : "fill-fig-emerald-text")}
        >
          {endLabel}
        </text>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={140} y2={145} strokeWidth={1.5} className="stroke-muted-foreground" />
            <text x={x(t)} y={157} textAnchor="middle" className="fill-muted-foreground font-mono">{t}</text>
          </g>
        ))}
        <text x={W - 14} y={H - 6} textAnchor="end" className="fill-muted-foreground">
          t (ns) · C = config item · D = data item
        </text>
      </svg>
    </div>
  );
}

/**
 * Virtual sequence dispatch on two agent sequencers: ordered vs fork…join vs
 * fork…join_none, and a missing p_sequencer handle. Timelines come from the
 * sequencer model.
 */
export default function VirtualSequencerExplorer() {
  const [dispatch, setDispatch] = useState<VseqDispatch>("fork_join");
  const [assigned, setAssigned] = useState(true);
  const run = useMemo(() => runVirtualSequence({ dispatch, dataHandleAssigned: assigned }), [dispatch, assigned]);
  const options = useMemo(() => buildOptions(dispatch, assigned, run), [dispatch, assigned, run]);
  const body: CodeTraceLine[] = useMemo(() => vseqBodySource(dispatch).map((l) => ({ ...l, owner: "testbench" as const })), [dispatch]);

  return (
    <VisualFrame
      className="fig-panel flex min-h-[1780px] flex-col justify-between space-y-2 sm:min-h-[1299px] sm:max-xl:!p-3 lg:min-h-[1251px] xl:!px-2 xl:!py-1 xl:space-y-1.5 xl:min-h-[1227px]"
      label="Virtual sequence dispatch explorer"
      eyebrow="Experiment"
      title="Ordered, fork…join, or join_none?"
      summary="The DUT must be configured (cfg_seq on the config agent) before data arrives (data_seq on the data agent). Choose how soc_vseq starts them, predict, then check the timeline."
      fidelity="model"
      assumptions={ASSUMPTIONS}
    >
      <div className="grid items-center gap-2 rounded-xl border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] p-1.5 shadow-[inset_0_2px_5px_-3px_hsl(var(--fig-obj-shadow))] sm:grid-cols-[auto_minmax(0,1fr)]">
        <SegmentedControl
          className="sm:gap-1"
          label="How soc_vseq.body() starts the two sequences"
          mono
          options={(Object.keys(DISPATCH_LABEL) as VseqDispatch[]).map((d) => ({ value: d, label: DISPATCH_LABEL[d] }))}
          value={dispatch}
          onChange={setDispatch}
        />
        <label className="flex min-h-10 items-center gap-1 text-sm">
          <input type="checkbox" className="size-5 shrink-0 accent-primary" checked={assigned} onChange={(e) => setAssigned(e.target.checked)} />
          <span>env.connect_phase assigns <code className="font-mono [font-variant-ligatures:none]">vsqr.data_sqr</code></span>
        </label>
      </div>

      <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
        <CodeTrace label="soc_vseq" lines={body} className="min-w-0" />
        <CodeTrace label="Wiring and test" lines={envSource(assigned)} activeKey={assigned ? undefined : "assign"} className="min-w-0" />
      </div>

      <PredictionPrompt question="When does the first data item (D1) reach the data driver?" options={options} resetKey={`${dispatch}:${assigned}`}>
        <div className="space-y-3">
          <p
            aria-live="polite"
            className={cn(
              "rounded-lg border px-3 py-2 text-sm font-medium",
              run.outcome.kind === "ok"
                ? "border-fig-emerald bg-card text-fig-emerald-text"
                : "border-fig-rose bg-card text-fig-rose-text",
            )}
          >
            {run.outcome.kind === "ok" ? "✓ " : "✕ "}
            {run.outcome.summary}
          </p>
          <Timeline run={run} />
          <ol className="space-y-1 rounded-lg bg-code-surface px-1.5 py-2 font-mono text-xs leading-5 text-code-foreground [font-variant-ligatures:none]" aria-label="What happens, in time order">
            {run.events.map((e, i) => (
              <li key={i} className="flex gap-1 sm:gap-2">
                <span className="w-11 shrink-0 text-code-muted">t = {e.time}</span>
                <span className="w-8 shrink-0 font-semibold text-code-muted">{e.lane}</span>
                <span className="min-w-0 [overflow-wrap:anywhere]">{e.what}</span>
              </li>
            ))}
          </ol>
          {run.log.length > 0 ? <UvmLog lines={run.log} /> : null}
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
