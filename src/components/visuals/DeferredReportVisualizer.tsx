"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { OutcomeGroups, type OutcomeGroup } from "@/components/visual-system/OutcomeGroups";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { ValueChip } from "@/components/visual-system/ValueChip";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { usePlayback, usePrefersReducedMotion } from "@/components/visual-system/usePlayback";
import { ownerStyles } from "@/components/visual-system/visual-language";
import {
  ASSERT_FORM_LABELS,
  DEFERRED_ASSUMPTIONS,
  DEFERRED_PRESETS,
  STRIP_LABELS,
  STRIP_SHORT_LABELS,
  STRIP_STAGES,
  buildDeferredScenario,
  buildPrediction,
  countLines,
  countText,
  exploreDeferred,
  findPresetMeta,
  reportCount,
  richestRun,
  runSummary,
  valueText,
  type DeferredPresetId,
  type DeferredRun,
  type DeferredScenario,
  type ReportStep,
  type StripStage,
  type TicketStatus,
  type TicketView,
} from "@/lib/sv-deferred-report-model";
import { slotTimeLabel } from "@/lib/sv-scheduler-model";
import { cn } from "@/lib/utils";

export interface DeferredReportVisualizerProps {
  /** The lesson use: one preset per embed. */
  preset?: DeferredPresetId;
  /** Presets offered in the scenario picker. Default: the presets of the same lesson as `preset`. Pass one id to hide the picker. */
  presets?: DeferredPresetId[];
  className?: string;
}

/* ========================================================================= */
/* Figure look (DESIGN.md section 14)                                         */
/* ========================================================================= */

// Quiet glass around the visualizer, lit objects inside it, one focal part: the pending-report queues (the lanes and
// their trays), which both lessons ask the reader to watch ("Watch the queue", "watch each queued report get flushed
// or mature"). Depth is drawn with gradients and shadows only. The two new frames, the scenario controls tray and the
// queues tray, stand on the column's edges, in line with the parts above and below them; their 1 px border and 5 px
// padding take 6 px of the gaps above and below (negative margins at the top and bottom only), so no box grows, and
// the focal outline is drawn inside the queues tray. Everything that sits on the amber prediction card is opaque
// (bg-card or bg-background under its paint), so the card's hue never shows through it. The source and the log of
// printed reports are the dark code screen in both themes. A report is a violation or failure report, so its hue is
// rose (error): a report still on a queue is dashed at 40%, a matured one (it is printed) is solid at full strength, a
// flushed one is neutral.
/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no role, the foreground over the card at the quiet alphas. */
const QUIET = "bg-card bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** The active hue (cyan) at rest: 40% of the body. Not raised and not glowing: the queues are the focal part. */
const CYAN_REST =
  "bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-cyan-body)/calc(var(--fig-obj-bottom)*0.4)))]";
/** A report on a queue: rose (error) at rest, 40% of the body. */
const ROSE_REST =
  "bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))]";
/** A matured report (it is printed): rose at full strength, still at rest height (one raised part per figure). */
const ROSE_FULL = "bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))]";
/**
 * The scenario controls: a recessed tray that groups the controls on the panel's field (opaque, the well tint, an inset
 * shade, a soft hairline, since it holds controls and not the drawing). It stands on the column's edges, so its sides
 * line up with the code screen below. Its 1 px border and 5 px padding take 6 px of the gaps above and below: the
 * frame's space-y-4 sets the top margin, so it is marked important (10 px of the 16 px gap), and the -6 px bottom margin
 * collapses with the 16 px above the next part. At the sides the padding is 2 px, so the scenario buttons wrap into the
 * same rows as before at 390.
 */
const CONTROLS_TRAY =
  "!mt-2.5 !-mb-1.5 rounded-xl border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] px-[2px] py-[5px] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * The focal part: the tray that holds the processes and their report queues. It sits lower than the lanes on it (an
 * opaque page-colour floor and an inset shade), with a heavier neutral outline (the 1 px border and a 1.5 px ring in
 * the foreground colour drawn inside it, the strongest outline in the figure) and a soft glow; neutral, because a queue
 * has no role. It stands on the column's edges, in line with the
 * narration above and the log below; its 1 px border and 5 px padding take 6 px of the gaps above and below. At the
 * sides its padding is 3 px, and below sm each lane's side padding is 4 px (it was 8), so a lane's content keeps its
 * width on a phone and no lane header wraps where it did not.
 */
const QUEUES_TRAY =
  "!mt-1.5 !-mb-1.5 rounded-xl border border-fig-generic bg-background px-[3px] py-[5px] shadow-[inset_0_0_0_1.5px_hsl(var(--foreground)),inset_0_3.5px_4px_-2px_hsl(var(--fig-obj-shadow)),0_0_16px_-2px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]";

const TICKET_STYLES: Record<TicketStatus, { glyph: string; word: string; className: string; wordClassName: string }> = {
  queued: { glyph: "＋", word: "queued", className: cn("border-dashed border-fig-rose text-foreground", ROSE_REST, AT_REST), wordClassName: "text-fig-rose-text" },
  pending: { glyph: "⏳", word: "pending", className: cn("border-dashed border-fig-rose text-foreground", ROSE_REST, AT_REST), wordClassName: "text-fig-rose-text" },
  flushed: {
    glyph: "✕",
    word: "flushed",
    className: cn("border-fig-generic text-muted-foreground line-through decoration-2", QUIET, AT_REST),
    wordClassName: "text-muted-foreground",
  },
  killed: {
    glyph: "✕",
    word: "flushed by Kill",
    className: cn("border-fig-generic text-muted-foreground line-through decoration-2", QUIET, AT_REST),
    wordClassName: "text-muted-foreground",
  },
  matured: { glyph: "✓", word: "matured", className: cn("border-2 border-fig-rose font-semibold text-foreground", ROSE_FULL, AT_REST), wordClassName: "text-fig-rose-text" },
  maybe: { glyph: "?", word: "may still mature", className: cn("border-dotted border-2 border-fig-rose text-foreground", ROSE_REST, AT_REST), wordClassName: "text-fig-rose-text" },
  blocked: { glyph: "⊘", word: "not queued", className: "border-dashed border-fig-generic bg-card text-muted-foreground", wordClassName: "text-muted-foreground" },
};

/** The testbench variant the toggle selects: a program's initial writes a with = (Reactive, §24.3.1) instead of a module's a <= 1'b1. */
const REACTIVE_TOGGLE_LABEL = "Program writes a (Reactive) instead of <=";

const ASSERTION_FOCI = ["a1", "a2", "a3"] as const;
const FORM_SHORT = { immediate: "immediate", observed: "#0", final: "final" } as const;
type AssertionFocus = (typeof ASSERTION_FOCI)[number];

function TicketChip({ ticket, reduced }: { ticket: TicketView; reduced: boolean }) {
  const style = TICKET_STYLES[ticket.status];
  return (
    <li
      className={cn(
        "flex min-w-0 flex-wrap items-baseline gap-x-1.5 rounded-md border px-2 py-1 text-xs [font-variant-ligatures:none]",
        !reduced && "transition-colors duration-300",
        style.className,
      )}
      data-status={ticket.status}
    >
      <span aria-hidden className="font-bold">
        {style.glyph}
      </span>
      <span className="font-mono">{ticket.label}</span>
      <span className="sr-only">, </span>
      <span className="text-muted-foreground">{ticket.detail}</span>
      <span className="sr-only">: </span>
      <span className={cn("ml-auto text-label no-underline", style.wordClassName)}>{style.word}</span>
    </li>
  );
}

function RegionStrip({ stage, reported }: { stage: StripStage | null; reported: Set<StripStage> }) {
  return (
    <ol aria-label="Regions of the time slot" className="grid grid-cols-5 gap-1">
      {STRIP_STAGES.map((s) => {
        const current = s === stage;
        return (
          <li
            key={s}
            aria-current={current ? "step" : undefined}
            className={cn(
              "min-w-0 rounded-md border px-1 py-1.5 text-center text-xs sm:text-xs",
              s === "postponed" ? "border-dashed" : "",
              // The region the step is in: the active hue at rest. The others: neutral glass with a soft hairline.
              current ? cn("border-2 border-fig-cyan font-semibold text-foreground", CYAN_REST, AT_REST) : cn("border-border text-muted-foreground", QUIET, AT_REST),
            )}
          >
            <span className="block truncate" title={STRIP_LABELS[s]}>
              {/* The border and aria-current mark the current region; the glyph is extra room only from sm up. */}
              {current ? (
                <span aria-hidden className="hidden sm:inline">
                  ▶{" "}
                </span>
              ) : null}
              <span aria-hidden className="sm:hidden">
                {STRIP_SHORT_LABELS[s]}
              </span>
              <span className="sr-only sm:not-sr-only">{STRIP_LABELS[s]}</span>
            </span>
            {reported.has(s) ? (
              <span className="block text-xs text-fig-rose-text">
                <span aria-hidden>✉ </span>report
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

function Lanes({ scenario, step, reduced }: { scenario: DeferredScenario; step: ReportStep; reduced: boolean }) {
  return (
    <ul
      aria-label="Processes and their pending-report trays"
      data-fig-art="report-queues"
      data-fig-focus="report-queues"
      className={cn("grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]", QUEUES_TRAY)}
    >
      {scenario.procedures.map((proc) => {
        const running = step.procedureId === proc.id;
        const tray = step.trays[proc.id] ?? [];
        const owner = ownerStyles[proc.owner];
        const hasChecks = proc.schedulerIds.some((id) => scenario.scheduler.processes.find((p) => p.id === id)?.body.some((s) => s.kind === "check"));
        return (
          <li
            key={proc.id}
            data-procedure={proc.id}
            className={cn("min-w-0 rounded-lg border px-1 py-2 sm:px-2", running ? cn("border-2 border-fig-cyan", CYAN_REST, AT_REST) : cn("border-border", QUIET, AT_REST))}
          >
            <div className="flex flex-wrap items-center gap-2">
              {/* 11 px (it was 9 px, under the floor); 2 px side padding instead of 4, so the tag keeps about its width and the header wraps as before. */}
              <span className={cn("border px-0.5 text-[11px] font-bold leading-4", owner.className)}>{owner.tag}</span>
              <span className="font-mono text-sm font-semibold text-foreground">{proc.label}</span>
              {running ? (
                <span className="text-xs font-medium text-fig-cyan-text">
                  <span aria-hidden>▶ </span>
                  <span className="sr-only">, </span>running now
                </span>
              ) : null}
            </div>
            {hasChecks ? (
              <div className="mt-2">
                <p className="text-label text-muted-foreground">Pending reports</p>
                {tray.length ? (
                  <ul className="mt-1 space-y-1" aria-label={`${proc.label}'s report queue`}>
                    {tray.map((t) => (
                      <TicketChip key={t.id} ticket={t} reduced={reduced} />
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 rounded-md border border-dashed border-fig-generic bg-card px-2 py-1 text-xs text-muted-foreground">empty</p>
                )}
              </div>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">No checks: no report queue to show.</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Stepper({ scenario, run, onStep }: { scenario: DeferredScenario; run: DeferredRun; onStep: (step: ReportStep) => void }) {
  const reduced = usePrefersReducedMotion();
  const playback = usePlayback(run.steps.length, run);
  const step = run.steps[Math.min(playback.index, run.steps.length - 1)];
  useEffect(() => onStep(step), [onStep, step]);
  const reported = new Set(step.reports.map((r) => r.stage));
  const changed = (name: string) => {
    const prev = run.steps[step.index - 1];
    return Boolean(prev) && prev.values[name] !== step.values[name];
  };
  const shownReports = step.reports;

  return (
    <div className="space-y-3">
      <PlaybackControls playback={playback} stepCount={run.steps.length} stepNoun="Step" describeStep={(i) => run.steps[i]?.text ?? ""} />
      <RegionStrip stage={step.stage} reported={reported} />
      <p aria-live="polite" data-testid="deferred-narration" className={cn("min-h-[3rem] rounded-lg border border-border px-3 py-2 text-sm text-foreground", QUIET, AT_REST)}>
        {step.text}
        {step.clauses.length ? <span className="ml-1 text-xs text-muted-foreground">[{step.clauses.join(", ")}]</span> : null}
      </p>
      <div role="group" aria-label="Values now" className="flex flex-wrap gap-1.5">
        {scenario.watch.map((name) => (
          <ValueChip key={name} name={name} value={valueText(scenario, name, step.values[name])} changed={changed(name)} />
        ))}
      </div>
      <Lanes scenario={scenario} step={step} reduced={reduced} />
      {/* The log of what was printed: the dark code screen in both themes (S5), no glass or gradient over its lines. A
          certain report is the screen's text and a possible one its muted text; the ✉ and ? glyphs carry the difference. */}
      <div className="rounded-lg border border-code-border bg-code-surface p-2 text-code-foreground">
        <p className="text-label text-code-muted">Printed so far</p>
        {shownReports.length ? (
          <ul aria-label="Reports printed so far" className="mt-1 space-y-1 font-mono text-xs [font-variant-ligatures:none]">
            {shownReports.map((r) => (
              <li key={r.id} className={cn("break-words", r.certain ? "text-code-foreground" : "text-code-muted")}>
                <span aria-hidden>{r.certain ? "✉ " : "? "}</span>
                {r.certain ? null : <span className="sr-only">possibly: </span>}
                [{STRIP_LABELS[r.stage]}] {r.text}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-xs text-code-muted">Nothing printed yet.</p>
        )}
      </div>
    </div>
  );
}

/** Mounted only inside the revealed part of a prompt, so the parent knows when the answer is on screen. */
function RevealSignal({ onChange }: { onChange: (revealed: boolean) => void }) {
  useEffect(() => {
    onChange(true);
    return () => onChange(false);
  }, [onChange]);
  return null;
}

export default function DeferredReportVisualizer({ preset = "reset-nba-flush", presets, className }: DeferredReportVisualizerProps) {
  const lesson = findPresetMeta(preset).lesson;
  const offered = presets ?? DEFERRED_PRESETS.filter((p) => p.lesson === lesson).map((p) => p.id);
  const [presetId, setPresetId] = useState<DeferredPresetId>(preset);
  const [controlType, setControlType] = useState<4 | 5>(4);
  const [reactive, setReactive] = useState(false);
  const [focus, setFocus] = useState<AssertionFocus>("a2");
  const [selected, setSelected] = useState<string | undefined>(undefined);
  const [order, setOrder] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [current, setCurrent] = useState<ReportStep | null>(null);
  const onReveal = useCallback((v: boolean) => setRevealed(v), []);
  const onStep = useCallback((s: ReportStep) => setCurrent(s), []);

  const meta = findPresetMeta(presetId);
  const scenario = useMemo(() => buildDeferredScenario(presetId, { controlType, reactiveWritesA: reactive }), [presetId, controlType, reactive]);
  const exploration = useMemo(() => exploreDeferred(scenario), [scenario]);
  const isForms = presetId === "assert-forms-glitch";
  const focusId = isForms ? focus : undefined;
  const prediction = useMemo(() => buildPrediction(scenario, exploration, focusId), [scenario, exploration, focusId]);
  const resetKey = `${presetId}|${controlType}|${reactive}|${focusId ?? ""}`;

  const [lastKey, setLastKey] = useState(resetKey);
  if (lastKey !== resetKey) {
    setLastKey(resetKey);
    setSelected(undefined);
    setOrder(undefined);
    setCurrent(null);
  }

  const outcome = exploration.outcomes.find((o) => o.id === selected) ?? exploration.outcomes[0];
  const orderKey = (r: DeferredRun) => r.choices.join(",") || "only";
  const run = outcome.runs.find((r) => orderKey(r) === order) ?? richestRun(outcome.runs, focusId);
  const noun = focusId ? "failure report" : "violation report";

  const groups: OutcomeGroup[] = exploration.outcomes.map((o) => {
    const r = richestRun(o.runs, focusId);
    const lines = isForms ? countLines(scenario, r).map((l) => ({ text: l.text })) : r.reports.length ? r.reports.map((rep) => ({ text: `${rep.certain ? "" : "may print: "}${rep.text}` })) : [{ text: "No report printed" }];
    return {
      id: o.id,
      title: countText(reportCount(scenario, r, focusId), noun),
      runCount: o.runs.length,
      lines: [...lines, { text: `Order: ${r.picks.join("; ") || "only one order"}` }],
    };
  });

  const codeLines: CodeTraceLine[] = scenario.source.map((l) => ({ text: l.text, key: l.key, owner: l.owner }));
  const activeProc = current && revealed ? scenario.procedures.find((p) => p.id === current.procedureId) : undefined;

  const options: PredictionOption[] = prediction.options.map((o) => ({ id: o.id, label: o.label, correct: o.correct, feedback: o.feedback }));
  const eyebrow = lesson === "F2C" ? "F3B preview · Deferred reports" : "Experiment · Deferred reports";

  return (
    <VisualFrame
      label="Deferred report visualizer: when a violation or assertion report is printed"
      eyebrow={eyebrow}
      title={scenario.title}
      summary={meta.summary}
      fidelity="model"
      assumptions={[...DEFERRED_ASSUMPTIONS, ...scenario.notes]}
      className={cn("fig-panel", className)}
    >
      {offered.length > 1 ? (
        <SegmentedControl
          label="Scenario"
          // In the tray the scenario buttons sit 4 px apart side by side (8 px between rows, as before), so a bold
          // selected label still fits the rows it had when the picker spanned the tray's padding.
          className={cn(CONTROLS_TRAY, "gap-x-1")}
          value={presetId}
          onChange={(v) => setPresetId(v)}
          options={offered.map((id) => ({ value: id, label: findPresetMeta(id).label }))}
        />
      ) : null}

      {presetId === "assertcontrol-race" ? (
        <SegmentedControl
          label="control_type of the $assertcontrol call"
          mono
          value={String(controlType) as "4" | "5"}
          onChange={(v) => setControlType(v === "5" ? 5 : 4)}
          options={[
            { value: "4", label: "4 · Off" },
            { value: "5", label: "5 · Kill" },
          ]}
        />
      ) : null}

      {isForms ? (
        <div className={cn("flex flex-wrap items-center gap-3", CONTROLS_TRAY)}>
          <SegmentedControl
            label="Assertion to predict"
            mono
            value={focus}
            onChange={(v) => setFocus(v)}
            options={ASSERTION_FOCI.map((id) => {
              const check = scenario.checks[id];
              const form = check.kind === "assertion" ? check.form : "immediate";
              return { value: id, label: `${id} · ${FORM_SHORT[form]}`, ariaLabel: `${id}: ${ASSERT_FORM_LABELS[form]}` };
            })}
          />
          <button
            type="button"
            aria-pressed={reactive}
            onClick={() => setReactive((r) => !r)}
            className={cn(
              "min-h-9 rounded-full border px-3 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              // The pressed look of the segmented control beside it, from the tokens (a control, not a figure object).
              reactive ? "border-fig-cyan bg-fig-cyan-fill font-semibold text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted",
            )}
          >
            <span aria-hidden>{reactive ? "☑" : "☐"} </span>
            {REACTIVE_TOGGLE_LABEL}
          </button>
        </div>
      ) : null}

      <CodeTrace
        label={`Source · time slot ${slotTimeLabel(scenario.scheduler)}`}
        lines={codeLines}
        activeKey={revealed ? current?.lineKey : undefined}
        contextKeys={activeProc?.lineKeys ?? []}
      />

      <PredictionPrompt question={prediction.question} options={options} resetKey={resetKey}>
        <RevealSignal onChange={onReveal} />
        <div className="space-y-4">
          {exploration.outcomes.length > 1 ? <p className="text-sm text-muted-foreground">Choose an outcome below to step through one of its orders.</p> : null}
          {outcome.runs.length > 1 ? (
            <SegmentedControl
              label="Order to step through"
              value={orderKey(run)}
              onChange={(v) => setOrder(v)}
              options={outcome.runs.map((r) => ({ value: orderKey(r), label: r.picks.join("; ") }))}
            />
          ) : null}
          <Stepper key={`${resetKey}|${outcome.id}|${orderKey(run)}`} scenario={scenario} run={run} onStep={onStep} />
          <p className="text-sm text-muted-foreground" data-testid="deferred-run-summary">
            {runSummary(scenario, run, focusId)}
          </p>
          <OutcomeGroups
            groups={groups}
            runCount={exploration.runCount}
            capped={exploration.capped}
            onSelect={(id) => {
              setSelected(id);
              setOrder(undefined);
            }}
            selectedId={outcome.id}
            label="Outcomes across the orders the model ran"
          />
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
