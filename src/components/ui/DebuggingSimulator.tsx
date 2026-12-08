"use client";

import React, { useMemo, useState } from "react";

import { CodeTrace } from "@/components/visual-system/CodeTrace";
import { HintLadder } from "@/components/visual-system/HintLadder";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  ALL_SCENARIOS,
  HANG_SCENARIOS,
  hangScenarios,
  runHang,
  type HangRun,
  type HangScenarioId,
  type LogLine,
} from "@/lib/uvm-hang-model";
import { cn } from "@/lib/utils";

export const HANG_MODEL_ASSUMPTIONS = [
  "A small deterministic scheduler runs the test, sequences, sequencer arbitration (FIFO), driver and scoreboard; every item takes 10 ns to drive.",
  "Sequencer rules follow uvm-core 2020.3.1: a second get_next_item() without item_done() reports an error and returns the same item; while a sequence holds grab()/lock(), only it is granted.",
  "The run phase ends when all objections are dropped (drain time 0, no phase_ready_to_end); a phase with no objection ends at once. The test sets a 1000 ns timeout, which raises PH_TIMEOUT.",
  "+UVM_OBJECTION_TRACE lines use the uvm_objection format; only the source line is shown, not the propagation to each parent.",
  "Log lines are abridged; identical consecutive messages are folded with a repeat count.",
];

type Probe = "processes" | "objections" | "sequencer";

const probeLabels: Record<Probe, string> = {
  processes: "Where is each process?",
  objections: "phase.get_objection().display_objections()",
  sequencer: "sqr.is_grabbed() / current_grabber()",
};

// Figure look (DESIGN.md section 14): quiet glass around the lab, lit objects inside it, one focal part.
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The focal part sits higher: shadow offset 7 instead of 3. */
const focalRim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]";
/** A plain choice with no state: neutral glass, no hue. */
const quiet =
  "border-fig-generic bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]";
/** Lit object bodies at full strength: cyan active (an opened probe, a chosen option), emerald ok, rose error. */
const cyanFull = "bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))]";
const emeraldFull = "bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))]";
const roseFull = "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
/** A well: the screens and probe read-outs sit lower than the parts around them. */
const well = "bg-[hsl(var(--fig-well))]";

/**
 * The line the symptom names: the PH_TIMEOUT fatal that ends a hang; in a run with no fatal (the 0 ns test),
 * the report summary that ends it.
 */
function symptomLine(lines: LogLine[]): number {
  for (let i = lines.length - 1; i >= 0; i--) if (lines[i].kind === "fatal") return i;
  return lines.length - 1;
}

function LogView({ lines, label, focusIndex }: { lines: LogLine[]; label: string; focusIndex?: number }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-xl border border-border/70 bg-code-surface text-code-foreground">
      <figcaption className="border-b border-code-border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-code-muted">{label}</figcaption>
      <ol className="max-h-72 overflow-auto py-2 font-mono text-xs leading-5 [font-variant-ligatures:none]" aria-label={label}>
        {lines.map((l, i) => (
          <li
            key={i}
            data-fig-focus={i === focusIndex ? "symptom" : undefined}
            className={cn(
              "whitespace-pre px-3",
              l.kind === "error" && "text-rose-300",
              l.kind === "fatal" && "font-semibold text-rose-200",
              l.kind === "trace" && "text-sky-300",
              // The focal line: a band across the screen and a 3 px rule, rose for the fatal that ends a hang; neutral for
              // the clean-looking summary of the 0 ns test, which is not an error line.
              i === focusIndex && "w-max min-w-full border-l-[3px] bg-clip-padding pl-[9px]",
              i === focusIndex && (l.kind === "fatal" ? "border-fig-rose bg-fig-rose-fill" : "border-code-foreground bg-code-foreground/10"),
            )}
          >
            {l.text}
            {/* The fold count belongs to the repeated line and takes its colour (amber would say testbench). */}
            {l.repeat ? `   ×${l.repeat} (repeats until t = ${l.lastTime})` : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ProbeResult({ probe, run }: { probe: Probe; run: HangRun }) {
  if (probe === "processes") {
    return (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[300px] text-left text-xs">
          <caption className="sr-only">Process states at t = {run.endTime}</caption>
          <thead className="text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th scope="col" className="py-1 pr-2">Process</th>
              <th scope="col" className="py-1 pr-2">State at t = {run.endTime}</th>
              <th scope="col" className="py-1">Since</th>
            </tr>
          </thead>
          <tbody>
            {run.processes.map((p) => (
              <tr key={p.name} className="border-t border-border/50 align-top">
                <td className="py-1 pr-2 font-mono [font-variant-ligatures:none]">{p.name}</td>
                <td className="py-1 pr-2">
                  <span aria-hidden>{p.blocked ? "⏸ " : p.status === "finished" ? "✓ " : "▶ "}</span>
                  {p.blocked ? "blocked in " : ""}
                  <span className="font-mono [font-variant-ligatures:none]">{p.status}</span>
                </td>
                <td className="py-1 font-mono tabular-nums">{p.since} ns</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (probe === "objections") {
    return <pre className="overflow-x-auto rounded-lg bg-code-surface p-3 font-mono text-xs leading-5 text-code-foreground [font-variant-ligatures:none]">{run.objectionTable.join("\n")}</pre>;
  }
  return (
    <pre className="overflow-x-auto rounded-lg bg-code-surface p-3 font-mono text-xs leading-5 text-code-foreground [font-variant-ligatures:none]">
      {[
        `sqr.is_grabbed()      = ${run.sequencer.grabbedBy ? 1 : 0}`,
        `sqr.current_grabber() = ${run.sequencer.grabbedBy ? `uvm_test_top.env.agt.sqr.${run.sequencer.grabbedBy}` : "null"}`,
        `item given to driver, awaiting item_done: ${run.sequencer.outstandingItem ?? "none"}`,
        `sequences waiting in start_item: ${run.sequencer.waitingRequests.length ? run.sequencer.waitingRequests.join(", ") : "none"}`,
      ].join("\n")}
    </pre>
  );
}

function runSummary(run: HangRun): string {
  if (run.ended === "timeout") return `Hang: PH_TIMEOUT fatal at t = ${run.endTime} ns after ${run.itemsCompleted} of ${run.itemsPlanned} items.`;
  if (run.itemsCompleted < run.itemsPlanned) return `Ends at t = ${run.endTime} ns with ${run.itemsCompleted} of ${run.itemsPlanned} items driven — it only looks clean.`;
  return `Ends cleanly at t = ${run.endTime} ns: ${run.itemsCompleted} of ${run.itemsPlanned} items, ${run.errors} UVM_ERROR${run.errors === 1 ? "" : "s"}.`;
}

interface DebuggingSimulatorProps {
  /** "hang" (default): the three classic hangs. "all": also the zero-time "passing" test. */
  scenario?: "hang" | "all";
}

/** Hang triage lab: read the evidence, name the component that owns the hang, then choose a fix the model reruns. */
export const DebuggingSimulator = ({ scenario = "hang" }: DebuggingSimulatorProps) => {
  const ids = scenario === "all" ? ALL_SCENARIOS : HANG_SCENARIOS;
  const [id, setId] = useState<HangScenarioId>(ids[0]);
  const [trace, setTrace] = useState(false);
  const [probes, setProbes] = useState<Probe[]>([]);
  const [suspect, setSuspect] = useState<string | null>(null);
  const [fixId, setFixId] = useState<string | null>(null);
  const s = hangScenarios[id];
  const run = useMemo(() => runHang({ scenario: id, variant: "bug", objectionTrace: trace }), [id, trace]);
  const chosen = s.suspects.find((x) => x.id === suspect);
  const found = Boolean(chosen?.correct);
  const fix = s.fixes.find((f) => f.id === fixId);
  const fixRun = useMemo(() => (fix ? runHang({ scenario: id, variant: fix.variant, objectionTrace: trace }) : null), [fix, id, trace]);

  const choose = (next: HangScenarioId) => {
    setId(next);
    setProbes([]);
    setSuspect(null);
    setFixId(null);
  };
  const toggleProbe = (p: Probe) => setProbes((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));

  // One focal part, set by the state: the log's symptom line, then the owner's faulty line once found, then the model's
  // verdict on the chosen fix.
  const focal: "symptom" | "fault-line" | "verdict" = !found ? "symptom" : fix && fixRun ? "verdict" : "fault-line";

  return (
    <VisualFrame
      className="fig-panel"
      label="UVM hang triage lab"
      eyebrow="Debug it"
      title="Hang triage: who is holding the run open?"
      summary="Each run ends badly. Read the log, probe the testbench, name the component that owns the problem, then pick a fix — the model reruns it."
      fidelity="model"
      assumptions={HANG_MODEL_ASSUMPTIONS}
    >
      <SegmentedControl
        label="Hang scenario"
        options={ids.map((x) => ({ value: x, label: hangScenarios[x].title }))}
        value={id}
        onChange={choose}
      />
      <p className="text-sm text-foreground">
        <strong>Symptom: </strong>
        {s.symptom}
      </p>

      <label className="flex w-fit cursor-pointer items-center gap-2 text-sm">
        <input type="checkbox" checked={trace} onChange={(e) => setTrace(e.target.checked)} className="size-5 shrink-0 accent-cyan-500" />
        Rerun with <span className="font-mono [font-variant-ligatures:none]">+UVM_OBJECTION_TRACE</span>
      </label>

      {/*
        The evidence: the log on its screen, recessed in a well that reaches 8 px past it on each side and 4 px above
        and below, with the margins taking the same room back, so nothing reflows.
      */}
      <div data-fig-art="" className={cn("fig-stage -mx-2 !mt-3 rounded-2xl !px-2 !py-1 [margin-bottom:-0.25rem!important]", well)}>
        <LogView
          lines={run.log}
          label={`Simulation log${trace ? " (+UVM_OBJECTION_TRACE)" : ""}`}
          focusIndex={focal === "symptom" ? symptomLine(run.log) : undefined}
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-foreground">Step 1 — probe the testbench at the end of the run</p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(probeLabels) as Probe[]).map((p) => (
            <button
              key={p}
              type="button"
              aria-expanded={probes.includes(p)}
              onClick={() => toggleProbe(p)}
              className={cn(
                "min-h-10 min-w-0 max-w-full rounded-lg border px-3 py-1.5 text-left font-mono text-xs [font-variant-ligatures:none] [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                probes.includes(p) ? cn("border-fig-cyan", cyanFull, rim) : cn(quiet, "hover:bg-muted"),
              )}
            >
              {probes.includes(p) ? "▾ " : "▸ "}
              {probeLabels[p]}
            </button>
          ))}
        </div>
        <div className="mt-2 space-y-2">
          {probes.map((p) => (
            <section key={p} aria-label={probeLabels[p]} className={cn("rounded-xl border border-fig-generic p-3", well)}>
              <ProbeResult probe={p} run={run} />
            </section>
          ))}
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-foreground">Step 2 — which component owns the problem?</legend>
        <div className="flex flex-wrap gap-2">
          {s.suspects.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={suspect === x.id}
              onClick={() => setSuspect(x.id)}
              className={cn(
                "min-h-10 rounded-lg border px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                suspect === x.id ? (x.correct ? cn("border-fig-emerald", emeraldFull, rim) : cn("border-fig-rose", roseFull, rim)) : cn(quiet, "hover:bg-muted"),
              )}
            >
              {x.label}
            </button>
          ))}
        </div>
        {chosen ? (
          <p aria-live="polite" className={cn("mt-2 text-sm", chosen.correct ? "text-fig-emerald-text" : "text-fig-rose-text")}>
            <strong>{chosen.correct ? "✓ Found it. " : "✕ Not the owner. "}</strong>
            {chosen.feedback}
          </p>
        ) : null}
        {!found ? <HintLadder hints={s.hints} resetKey={id} className="mt-2" /> : null}
      </fieldset>

      {found ? (
        <div className="space-y-3">
          {/*
            While no fix is chosen, the owner's faulty line is the focal part. The kit marks it (the active line); the
            panel that holds it takes a cyan outline in that line's colour and sits higher.
          */}
          <div data-fig-focus={focal === "fault-line" ? "fault-line" : undefined}>
            <CodeTrace
              label="The owner's code"
              lines={s.code.map((text, i) => ({ text, key: `l${i}`, owner: "testbench" }))}
              activeKey={`l${s.faultLine}`}
              className={focal === "fault-line" ? "border-fig-cyan shadow-[0_7px_14px_-4px_hsl(var(--fig-obj-shadow))]" : undefined}
            />
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-foreground">Step 3 — choose a fix; the model reruns the test</legend>
            <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
              {s.fixes.map((f) => (
                <label key={f.id} className={cn("flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm", fixId === f.id ? cn("border-fig-cyan", cyanFull, rim) : quiet)}>
                  <input type="radio" name={`hang-fix-${id}`} checked={fixId === f.id} onChange={() => setFixId(f.id)} className="size-5 shrink-0 mt-px accent-cyan-500" />
                  <span>{f.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {fix && fixRun ? (
            // The model's verdict is the focal part once a fix is chosen: a lit object raised above the rest, with a 2 px
            // outline (the padding gives the extra pixel back). Emerald when the rerun ends cleanly; rose when it still
            // hangs or only looks clean: a failed fix is an error, not the testbench (amber).
            <div
              aria-live="polite"
              data-fig-focus="verdict"
              className={cn(
                "space-y-2 rounded-xl border-2 bg-clip-padding p-[11px] text-sm",
                fix.correct ? cn("border-fig-emerald", emeraldFull) : cn("border-fig-rose", roseFull),
                focalRim,
              )}
            >
              <p className="font-medium text-foreground">
                <span aria-hidden>{fix.correct ? "✓ " : "✕ "}</span>
                Model: {runSummary(fixRun)}
              </p>
              <p className="text-foreground/90">{fixRun.narration}</p>
              <p>
                <strong>Review: </strong>
                {fix.review}
              </p>
              {fix.correct ? (
                <pre className="overflow-x-auto rounded-lg bg-code-surface p-3 font-mono text-[12px] leading-5 text-code-foreground [font-variant-ligatures:none]">{s.fixedCode.join("\n")}</pre>
              ) : null}
              <details className="text-xs">
                <summary className="cursor-pointer text-muted-foreground">Log of the rerun</summary>
                <div className="mt-2">
                  <LogView lines={fixRun.log} label="Rerun log" />
                </div>
              </details>
            </div>
          ) : null}
        </div>
      ) : null}
    </VisualFrame>
  );
};

export default DebuggingSimulator;
