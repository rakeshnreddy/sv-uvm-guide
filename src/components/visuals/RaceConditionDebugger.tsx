"use client";

import React, { useMemo, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { FidelityBadge } from "@/components/visual-system/FidelityBadge";
import { OutcomeGroups } from "@/components/visual-system/OutcomeGroups";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { StepWaveform } from "@/components/visual-system/StepWaveform";
import { ValueChip } from "@/components/visual-system/ValueChip";
import { comparisonStyles } from "@/components/visual-system/visual-language";
import {
  exploreOrderings,
  findRaceHazards,
  formatValue,
  simulateTimeSlot,
  withAssignmentOp,
  withZeroDelay,
  type ExplorationResult,
  type SvScenario,
  type SvValue,
  type TraceStep,
} from "@/lib/sv-scheduler-model";
import { nbaWritersScenario, shiftRegisterScenario, testbenchDriveScenario, traceOutcomeGroups, type NbaWritersForm } from "@/lib/sv-scheduler-scenarios";
import { cn } from "@/lib/utils";

import { codeLinesFor } from "./scheduler/scheduler-view-helpers";
import { SCHEDULER_MODEL_ASSUMPTIONS } from "./TimeSlotTraceVisualizer";

type BenchId = "shift" | "handoff" | "nba-writers";

// Figure look (DESIGN.md section 14): quiet glass around the experiment, lit objects inside it, one focal part.
/** An object at rest: the lit rim and a soft shadow (offset 3). */
const rim = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** A card with no state of its own: neutral glass, no hue. */
const quiet =
  "border-fig-generic bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))] " + rim;
/** The selected bench: a lit cyan object (cyan means active). */
const cyanLit =
  "border-fig-cyan bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] " + rim;
/** A tray that sits lower than the parts around it. Drawn with shadows, so no box grows. */
const well = "border-fig-generic bg-[hsl(var(--fig-well))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * A part in a state, at rest (40% of its hue over an opaque card base): emerald matches the hardware reference, rose
 * differs from it. The outline keeps the full stroke so it holds 3:1 in light mode.
 */
const restLook = {
  match:
    "border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))] " +
    rim,
  mismatch:
    "border-fig-rose bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] " +
    rim,
} as const;
/**
 * The focal part, the verdict the lessons' words turn on (does the result change with the order?): a lit object at
 * full strength, raised (shadow offset 7) and glowing, emerald when every order agrees, rose for a race (an error).
 */
const verdictLook = {
  deterministic:
    "border-fig-emerald bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_0_hsl(var(--fig-obj-highlight)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-emerald)/calc(var(--fig-glow)*0.6))]",
  race: "border-fig-rose bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_0_hsl(var(--fig-obj-highlight)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-rose)/calc(var(--fig-glow)*0.6))]",
} as const;

interface Bench {
  id: BenchId;
  label: string;
  base: () => SvScenario;
  /** What a real flip-flop circuit would produce (the hardware-faithful answer). Left out where hardware is not the question. */
  expected?: Record<string, SvValue>;
  expectedWhy?: string;
  question: string;
  /** Whether each assignment can be switched between = and <=, and #0 added. */
  editable: boolean;
}

const benches: Bench[] = [
  {
    id: "shift",
    label: "Two-flop shift register",
    base: () => shiftRegisterScenario("blocking"),
    expected: { q1: 1, q2: 0 },
    expectedWhy: "Real flops all sample on the same edge, so q2 captures q1's old value (0).",
    question: "With the operators below, will every legal process order give the same q1 and q2?",
    editable: true,
  },
  {
    id: "handoff",
    label: "TB drives the DUT input",
    base: () => testbenchDriveScenario("blocking"),
    expected: { q: 3 },
    expectedWhy: "A real flop captures din as it was just before the edge (3); the testbench's new value belongs to the next cycle.",
    question: "With the operators below, will every legal process order give the same q?",
    editable: true,
  },
  {
    id: "nba-writers",
    label: "Two NBAs to one variable",
    base: () => nbaWritersScenario("one-process"),
    question: "Does the standard define the final value of a?",
    editable: false,
  },
];

const NBA_FORMS: { value: NbaWritersForm; label: string }[] = [
  { value: "one-process", label: "one process: a <= 0; a <= 1; in one begin-end" },
  { value: "two-processes", label: "two processes woken by one edge: a <= 0 and a <= 1" },
];

/**
 * Prediction options for the NBA-writer bench (F3B's guarantee rows 2 and 3).
 * The correct flag comes from the exploration; every value in the feedback is
 * read from the model's runs.
 */
export function nbaWritersOptions(form: NbaWritersForm, scenario: SvScenario, exploration: ExplorationResult): PredictionOption[] {
  const finals = exploration.outcomes.map((o) => formatValue(o.finalValues.a));
  const applied = simulateTimeSlot(scenario)
    .trace.filter((s) => s.kind === "update" && s.stmtId)
    .map((s) => `a ← ${formatValue(s.values.a)}`);
  const orders = exploration.runCount === 1 ? "the single order the model can run" : `all ${exploration.runCount} orders`;
  const oneWhy = `§4.6: the statements of one begin-end run in source order, and NBAs are performed in the order they executed, so ${applied.join(", then ")} is applied. a = ${finals[0]} at the end of the slot, in ${orders}.`;
  const twoWhy = `Both processes wake on the same edge, and §4.7 lets the simulator run either first. Each order fixes the order of the two NBA updates (§4.6), so the last one differs: a = ${[...finals].sort().join(" or ")}. Writing with <= does not help: one variable needs one writer.`;
  const why = form === "one-process" ? oneWhy : twoWhy;
  const defined = exploration.deterministic;
  return [
    { id: "defined", label: "Defined: every legal order ends with the same a", correct: defined, feedback: defined ? why : `Not with this code. ${why}` },
    { id: "open", label: "Not defined: a depends on the order the scheduler picks", correct: !defined, feedback: defined ? `Not with this code. ${why}` : why },
  ];
}

const configKey = (scenario: SvScenario) =>
  scenario.processes.map((p) => p.body.map((s) => (s.kind === "assign" ? `${s.id}${s.op === "nba" ? "<=" : "="}` : s.kind)).join(",")).join("|");

/** Index of the first step whose values or description differ between two runs. */
function firstDivergence(a: TraceStep[], b: TraceStep[]): number {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i += 1) {
    if (a[i].what !== b[i].what || JSON.stringify(a[i].values) !== JSON.stringify(b[i].values)) return i;
  }
  return n;
}

export default function RaceConditionDebugger({ bench: initialBench = "shift" }: { bench?: BenchId }) {
  const [benchId, setBenchId] = useState<BenchId>(initialBench);
  const bench = benches.find((b) => b.id === benchId) ?? benches[0];
  const [scenario, setScenario] = useState<SvScenario>(() => bench.base());
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [form, setForm] = useState<NbaWritersForm>("one-process");

  const switchBench = (id: BenchId) => {
    const next = benches.find((b) => b.id === id) ?? benches[0];
    setBenchId(id);
    setForm("one-process");
    setScenario(next.base());
  };

  const exploration = useMemo(() => exploreOrderings(scenario), [scenario]);
  const hazards = useMemo(() => findRaceHazards(scenario), [scenario]);
  const lines = useMemo(() => codeLinesFor(scenario), [scenario]);
  const key = configKey(scenario);

  const runs = useMemo(() => {
    const [g1, g2] = exploration.outcomes;
    if (!g2) return null;
    const r1 = simulateTimeSlot(scenario, g1.runs[0].choices);
    const r2 = simulateTimeSlot(scenario, g2.runs[0].choices);
    return { r1, r2, diverge: firstDivergence(r1.trace, r2.trace) };
  }, [exploration, scenario]);

  const labelOf = (id: string) => scenario.processes.find((p) => p.id === id)?.label ?? id;
  const assignIds = new Set(scenario.processes.flatMap((p) => p.body.filter((s) => s.kind === "assign" && s.target !== "seen").map((s) => s.id)));
  const opOf = (stmtId: string) => {
    for (const p of scenario.processes) {
      const s = p.body.find((x) => x.id === stmtId);
      if (s && s.kind === "assign") return s.op;
    }
    return undefined;
  };

  const renderLineControl = (line: CodeTraceLine) => {
    if (!line.key || !assignIds.has(line.key)) return null;
    const op = opOf(line.key);
    return (
      <button
        type="button"
        onClick={() => setScenario((s) => withAssignmentOp(s, line.key as string, op === "nba" ? "blocking" : "nba"))}
        aria-label={`Change ${line.text.trim()} to ${op === "nba" ? "a blocking (=)" : "a nonblocking (<=)"} assignment`}
        className="inline-flex min-h-6 items-center rounded-md border border-cyan-400/50 bg-cyan-400/10 px-2 py-0.5 font-mono text-xs text-cyan-100 hover:bg-cyan-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 [font-variant-ligatures:none]"
      >
        use {op === "nba" ? "=" : "<="}
      </button>
    );
  };

  const hazardKeys = hazards.flatMap((h) => [h.writer.stmtId, h.reader.stmtId]);
  const correctIsDeterministic = exploration.deterministic;
  const expected = bench.expected ?? {};
  const outcomeMatchesExpected = (values: Record<string, SvValue>) => Object.entries(expected).every(([k, v]) => values[k] === v);
  const nbaBench = bench.id === "nba-writers";
  const groups = useMemo(() => (nbaBench ? traceOutcomeGroups(scenario, exploration) : []), [nbaBench, scenario, exploration]);

  return (
    <section aria-label="Race condition debugger" className="glass-liquid fig-panel not-prose my-8 space-y-4 p-3 sm:p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <p className="text-label text-muted-foreground">Experiment</p>
          <h3 className="text-lg font-semibold text-foreground">Race Condition Debugger</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Flip operators, predict, then let the model run <em>every</em> order the standard allows. A race is code whose result changes with that order.
          </p>
        </div>
        <FidelityBadge fidelity="model" assumptions={SCHEDULER_MODEL_ASSUMPTIONS} />
      </header>

      <div role="tablist" aria-label="Bench" className="flex flex-wrap gap-2">
        {benches.map((b) => (
          <button
            key={b.id}
            role="tab"
            type="button"
            aria-selected={b.id === benchId}
            onClick={() => switchBench(b.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              b.id === benchId ? cn(cyanLit, "text-foreground") : "border-fig-generic text-muted-foreground hover:bg-muted",
            )}
          >
            {b.label}
          </button>
        ))}
      </div>

      {nbaBench ? (
        <SegmentedControl
          label="Code"
          options={NBA_FORMS}
          value={form}
          mono
          onChange={(next) => {
            setForm(next);
            setScenario(nbaWritersScenario(next));
          }}
        />
      ) : null}

      <CodeTrace
        label={bench.editable ? "Edit the code — every assignment can be switched" : "The code"}
        lines={lines}
        contextKeys={[]}
        renderLineControl={bench.editable ? renderLineControl : undefined}
      />

      <div hidden={!bench.editable}>
        <button
          type="button"
          onClick={() => setShowAdvanced((v) => !v)}
          aria-expanded={showAdvanced}
          className="inline-flex min-h-10 items-center text-xs font-medium text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {showAdvanced ? "Hide" : "Show"} advanced experiment: #0 delays
        </button>
        {showAdvanced ? (
          <div className={cn("mt-2 flex flex-wrap gap-3 rounded-lg border p-3 text-sm", well)}>
            {scenario.processes.map((p) => (
              <label key={p.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-[hsl(var(--fig-cyan))]"
                  checked={p.body[0]?.kind === "delay0"}
                  onChange={(e) => setScenario((s) => withZeroDelay(s, p.id, e.target.checked))}
                />
                <span className="font-mono [font-variant-ligatures:none]">#0</span> at start of {p.label}
              </label>
            ))}
          </div>
        ) : null}
      </div>

      <PredictionPrompt
        resetKey={`${benchId}:${key}`}
        question={bench.question}
        options={
          nbaBench
            ? nbaWritersOptions(form, scenario, exploration)
            : [
              {
                id: "same",
                label: "Yes — the result is the same in every order",
                correct: correctIsDeterministic,
                feedback: correctIsDeterministic
                  ? "No process reads a value another process writes with = on the same event, so order cannot leak into the result."
                  : `Not here: ${hazards[0]?.explanation ?? "one process can observe another's update depending on order."}`,
              },
              {
                id: "differs",
                label: "No — some orders give a different result",
                correct: !correctIsDeterministic,
                feedback: !correctIsDeterministic
                  ? hazards[0]?.explanation ?? "The result depends on which ready process runs first."
                  : "Reads happen in Active before any <= update lands in NBA (or Re-NBA for clocking drives), so every order reads the same values.",
              },
              ]
        }
      >
        {nbaBench ? (
          <OutcomeGroups
            groups={groups.map(({ id, title, runCount, lines: groupLines, endState }) => ({ id, title, runCount, lines: groupLines, endState }))}
            runCount={exploration.runCount}
            label="Outcomes across the orders of the ready processes"
            note={
              form === "one-process"
                ? "Interleaving cannot change this: §4.6 keeps the statements of a begin-end in source order and performs the NBAs in the order they executed."
                : "Interleaving adds nothing here: each process holds one statement, so the only freedom is which runs first."
            }
          />
        ) : (
          <div className="space-y-4">
            <div
              data-fig-focus="verdict"
              className={cn("rounded-lg border px-3 py-2 text-sm font-medium text-foreground", exploration.deterministic ? verdictLook.deterministic : verdictLook.race)}
            >
              {exploration.deterministic
                ? `✓ Deterministic: all ${exploration.runCount} legal orderings agree.`
                : `⚠ Race: ${exploration.outcomes.length} different results from ${exploration.runCount} legal orderings.`}
            </div>

            <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
              {exploration.outcomes.map((o, i) => {
                const faithful = outcomeMatchesExpected(o.finalValues);
                return (
                  <div key={o.signature} className={cn("rounded-xl border p-3", faithful ? restLook.match : restLook.mismatch)}>
                    <p className="text-label text-muted-foreground">Outcome {i + 1}</p>
                    <p className="mt-1 text-sm text-foreground">
                      {o.runs.map((r) => r.executionOrder.map(labelOf).join(" → ")).join(" · ")}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {scenario.watch.filter((s) => s !== "clk").map((s) => (
                        <ValueChip key={s} name={s} value={o.finalValues[s]} />
                      ))}
                    </div>
                    <p className={cn("mt-2 text-xs font-medium", faithful ? "text-fig-emerald-text" : "text-fig-rose-text")}>
                      {faithful ? comparisonStyles.match.glyph : comparisonStyles.mismatch.glyph}{" "}
                      {faithful ? "Matches real flip-flop hardware" : "Differs from real flip-flop hardware"} ({comparisonStyles.expected.tag}{" "}
                      {Object.entries(expected).map(([k, v]) => `${k}=${formatValue(v)}`).join(", ")})
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              <strong className="text-fig-teal-text">Hardware reference: </strong>
              {bench.expectedWhy}
            </p>

            {hazards.length > 0 ? (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-foreground">Where the race lives</p>
                <CodeTrace label="Racing write → read" lines={lines} contextKeys={hazardKeys} activeKey={hazards[0].reader.stmtId} />
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {hazards.map((h) => (
                    <li key={`${h.writer.stmtId}-${h.reader.stmtId}`}>{h.explanation}</li>
                  ))}
                </ul>
              </div>
            ) : exploration.deterministic && !exploration.outcomes.every((o) => outcomeMatchesExpected(o.finalValues)) ? (
              <p className={cn("rounded-lg border px-3 py-2 text-sm text-foreground", restLook.mismatch)}>
                Deterministic is not the same as correct: every order agrees, but the result does not match what real flops would do. #0 changed <em>when</em> a process
                reads, not whether the code models hardware.
              </p>
            ) : null}

            {runs ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">Compare two executions — they split at step {runs.diverge + 1}</p>
                <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]">
                  {[runs.r1, runs.r2].map((r, idx) => (
                    <div key={idx} className={cn("space-y-2 rounded-xl border p-3", quiet)}>
                      <p className="text-label text-muted-foreground">
                        Run {idx + 1}: {r.executionOrder.map(labelOf).join(" → ")}
                      </p>
                      <ol className="space-y-1 text-xs">
                        {r.trace.slice(runs.diverge, runs.diverge + 3).map((s) => (
                          <li key={s.index} className={cn("rounded px-2 py-1 [font-variant-ligatures:none]", s.index === runs.diverge ? "bg-fig-cyan-fill text-foreground shadow-[inset_2px_0_hsl(var(--fig-cyan))]" : "text-muted-foreground")}>
                            <span className="font-mono">#{s.index + 1}</span> {s.what}
                          </li>
                        ))}
                      </ol>
                      <StepWaveform
                        signals={scenario.watch.filter((s) => s !== "clk")}
                        bitSignals={["d", "q1", "q2"]}
                        snapshots={r.trace.map((s) => s.values)}
                        currentIndex={runs.diverge}
                        axisLabel="Cursor marks the first step where the runs differ. All steps are at t = 10 ns."
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </PredictionPrompt>
    </section>
  );
}
