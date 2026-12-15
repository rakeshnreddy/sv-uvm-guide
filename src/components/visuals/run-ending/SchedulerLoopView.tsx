"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { usePlayback, type PlaybackApi } from "@/components/visual-system/usePlayback";
import {
  LOOP_BOXES,
  LOOP_VARIANTS,
  RUN_ENDING_ASSUMPTIONS,
  bookedList,
  endDiagnosticNote,
  endingDetails,
  endingHeadline,
  jumpGates,
  jumpOptions,
  lessonSource,
  loopBoxNote,
  loopBoxOf,
  loopBoxPassed,
  loopEndOptions,
  runSchedulerLoop,
  runStepBadges,
  runStepWhy,
  severityPrefix,
  slotEvents,
  type LoopVariant,
} from "@/lib/run-ending-scenarios";
import type { PreparedScenario, SimResult, TraceStep } from "@/lib/sv-process-model";
import { cn } from "@/lib/utils";

/* ========================================================================= */
/* Figure look (DESIGN.md section 14).                                        */
/* Every outline that marks a state is a ring or an inset shadow, so no box   */
/* changes size. Everything that sits on the amber prediction card is opaque  */
/* (bg-card under its tint), so the card's hue never shows through it.        */
/* ========================================================================= */

/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no role, the foreground over the card at the quiet alphas. */
const QUIET_BODY = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A readout beside the drawing: opaque neutral glass with its rim. */
const READOUT = cn("border-border bg-card", QUIET_BODY, AT_REST);

/**
 * The step's kind, at rest height so the figure's focal part stays the only raised one. Cyan for a step that runs
 * (active), rose for a disable and for the last step of a zero-delay loop, where time stops (error); the model horizon
 * (a limit of the model, not an end and not a caution) and the result at every other last step are a neutral glass
 * note (no role) with a soft outline.
 */
const KIND_CHIP: Record<"default" | "kill" | "horizon", string> = {
  default:
    "bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] text-fig-cyan-text shadow-[inset_0_0_0_1px_hsl(var(--fig-cyan)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
  kill: "bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))] text-fig-rose-text shadow-[inset_0_0_0_1px_hsl(var(--fig-rose)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
  horizon: cn(
    QUIET_BODY,
    "text-foreground shadow-[inset_0_0_0_1px_hsl(var(--border)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
  ),
};
/** A scheduler choice or a model assumption: a caution tag (the amber family of the visual language), flat. */
const CAVEAT_TAG = "bg-warning-subtle text-warning";
/** Where the step runs: a neutral glass tag that holds its own text, with a soft outline. */
const WHERE_TAG = cn("border-border/70", QUIET_BODY, "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]");

/**
 * How the run ended, a state at rest (40%, flat), always over bg-card so the amber prediction card never shows through:
 * emerald ended through $finish (ok), rose time stopped by a zero-delay loop (error). A run suspended by $stop, one
 * that ended by itself (nothing left booked) and one still running at the model horizon are neutral notes (neutral
 * glass, no hue): none is an error or a clean end, and the focal part stays the one lit part.
 */
const ENDING_TONE: Record<"emerald" | "rose" | "neutral", string> = {
  emerald:
    "border-fig-emerald bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))]",
  rose: "border-fig-rose bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))]",
  neutral: cn("border-border", QUIET_BODY),
};
const ENDING_TONE_OF: Record<SimResult["outcome"]["kind"], keyof typeof ENDING_TONE> = {
  finish: "emerald",
  "zero-delay-loop": "rose",
  stop: "neutral",
  quiet: "neutral",
  horizon: "neutral",
};

/** The flowchart's tray: a recessed, opaque well; its border is the parts' own hairline, never brighter than a part's rim. */
const TRAY =
  "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/** A loop box at rest: neutral glass (no role) with a soft outline, the box holds its own text. */
const BOX_REST = cn("border-border bg-card", QUIET_BODY, AT_REST);
/** The decision box keeps its dashed outline (its non-colour cue) in the secondary neutral, so the dashes read at rest. */
const CHECK_DASH = "border-fig-generic";
/** The check the loop passed on its way here: cyan at rest (40% of the body), 1 px outline. */
const BOX_PASSED =
  "border-fig-cyan bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-cyan-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/**
 * The box executing now, the figure's focal part (F3A: the box that "lights up"): cyan (active) at full strength, a
 * 2.5 px outline (the 1 px border and a 1.5 px ring), raised (offset 7) and glowing.
 */
const BOX_ACTIVE =
  "border-fig-cyan bg-card bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_0_0_1.5px_hsl(var(--fig-cyan)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-cyan)/calc(var(--fig-glow)*0.6))]";

/** The one action after a jump prediction: the site's filled primary button. */
const JUMP_BUTTON =
  "inline-flex h-10 items-center rounded-lg border border-transparent bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

/* ========================================================================= */
/* Pieces shared with RunEndingExplorer's lanes view.                         */
/* ========================================================================= */

/** Tells the parent that a PredictionPrompt has revealed its children. */
export function RevealSignal({ onReveal }: { onReveal: (revealed: boolean) => void }) {
  useEffect(() => {
    onReveal(true);
    return () => onReveal(false);
  }, [onReveal]);
  return null;
}

/** What happened and why at one step, with badges that never call a suspended or stuck run "ended". */
export function RunNarration({ step, result }: { step: TraceStep; result: SimResult }) {
  const badges = runStepBadges(step, result.outcome, result);
  // The last step is the result, not a step that runs: a neutral note at rest, so the focal box stays the one lit part.
  // The last step of a zero-delay loop ("Time stopped") is an error, drawn like a disable.
  const tone =
    step.kind === "end" ? (result.outcome.kind === "zero-delay-loop" ? "kill" : "horizon") : badges.tone;
  return (
    <div aria-live="polite" className={cn("rounded-xl border border-border bg-card p-4", AT_REST)}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={cn("rounded px-1.5 py-0.5 font-bold", KIND_CHIP[tone])}>{badges.kind}</span>
        <span className={cn("rounded border px-1.5 py-0.5 text-muted-foreground", WHERE_TAG)}>{badges.where}</span>
        {badges.choice ? <span className={cn("rounded px-1.5 py-0.5", CAVEAT_TAG)}>{badges.choice}</span> : null}
        {badges.assumption ? <span className={cn("rounded px-1.5 py-0.5", CAVEAT_TAG)}>Model assumption</span> : null}
        <span className="ml-auto font-mono text-muted-foreground">t = {step.time} ns</span>
      </div>
      <p className="mt-3 text-[15px] font-medium leading-snug text-foreground [font-variant-ligatures:none]">{step.what}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground [font-variant-ligatures:none]">
        <strong className="text-foreground">Why: </strong>
        {runStepWhy(step, result)}
      </p>
    </div>
  );
}

/**
 * Output so far. Severity lines carry a placeholder for the tool's own prefix
 * (§20.10). From the step that ends or suspends the run, a note names the
 * $finish diagnostic the tool also prints (§20.2 Table 20-1).
 */
export function RunLog({ step, result, prepared, index }: { step: TraceStep; result: SimResult; prepared: PreparedScenario; index: number }) {
  const hasSeverity = step.log.some((l) => l.severity);
  const diagnostic = endDiagnosticNote(result, prepared);
  return (
    <div className="rounded-lg border border-border/70 bg-code-surface p-3 font-mono text-xs text-code-foreground [font-variant-ligatures:none]">
      <p className="mb-1 font-sans text-label text-code-muted">Simulation output</p>
      {step.log.length === 0 ? (
        <span className="text-code-muted">(no output yet)</span>
      ) : (
        <ol className="space-y-0.5" aria-label="Simulation output, oldest first">
          {step.log.map((l, i) => (
            <li key={i} className={cn("flex flex-wrap gap-x-3", i === step.log.length - 1 && step.kind === "print" && "text-cyan-200")}>
              <span className="w-12 shrink-0 text-right text-code-muted">{l.time} ns</span>
              <span className="min-w-0 flex-1 break-words">
                {l.severity ? <span className="text-amber-200/90">{severityPrefix(l.severity, l.time)} </span> : null}
                {l.text}
                {l.region === "final" ? <span className="text-code-muted"> (final)</span> : null}
              </span>
            </li>
          ))}
        </ol>
      )}
      {hasSeverity ? (
        <p className="mt-2 font-sans text-xs text-code-muted">
          ‹… prefix› is a placeholder: the tool prints its own text with the severity, file and line, scope and time. That layout is tool-specific (§20.10).
        </p>
      ) : null}
      {diagnostic && index >= diagnostic.index ? <p className="mt-2 font-sans text-xs text-code-muted">{diagnostic.text}</p> : null}
    </div>
  );
}

/** How the run ended: shown only at the last step. */
export function EndingPanel({ result }: { result: SimResult }) {
  return (
    <section
      aria-label="How the run ended"
      className={cn("rounded-xl border bg-card p-4 text-sm", ENDING_TONE[ENDING_TONE_OF[result.outcome.kind]], AT_REST)}
    >
      <p className="font-semibold text-foreground">{endingHeadline(result)}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
        {endingDetails(result).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

export const codeLines = (lines: { text: string; key?: string; owner?: CodeTraceLine["owner"] }[]): CodeTraceLine[] =>
  lines.map((l) => ({ text: l.text, key: l.key, owner: l.owner }));

/* ========================================================================= */
/* The §4.5 loop view.                                                        */
/* ========================================================================= */

function LoopFlowchart({ result, index }: { result: SimResult; index: number }) {
  const active = loopBoxOf(result, index);
  const note = loopBoxNote(result, index);
  const passed = loopBoxPassed(result, index);
  return (
    <figure data-fig-art className={cn("rounded-xl border p-3", TRAY)}>
      <figcaption className="mb-2 text-label text-muted-foreground">The scheduler loop (§4.5, simplified)</figcaption>
      <ol className="space-y-1.5" aria-label="Scheduler loop boxes">
        {LOOP_BOXES.map((box, i) => {
          const isActive = box.id === active;
          const isPassed = passed?.box === box.id;
          return (
            <li key={box.id}>
              {i === 2 ? <p className="pl-3 text-xs text-muted-foreground" aria-hidden>↓ yes</p> : null}
              {i === 4 ? (
                <p className="pl-3 text-xs text-muted-foreground" aria-hidden>
                  ↺ slot empty: back to “Is any time slot nonempty?” · a process may call $finish instead ↓
                </p>
              ) : null}
              {i === 5 ? <p className="pl-3 text-xs text-muted-foreground" aria-hidden>↓ then the run is over</p> : null}
              <div
                aria-current={isActive ? "step" : undefined}
                data-fig-focus={isActive ? "loop-box" : undefined}
                className={cn(
                  "rounded-lg border px-3 py-2 transition-colors duration-200 motion-reduce:transition-none",
                  box.id === "check" && "border-dashed",
                  isActive ? BOX_ACTIVE : isPassed ? BOX_PASSED : cn(BOX_REST, box.id === "check" && CHECK_DASH),
                )}
              >
                <p className="flex items-baseline gap-2 text-sm font-semibold text-foreground">
                  <span aria-hidden className={cn("w-3 shrink-0", isActive ? "text-fig-cyan-text" : "text-transparent")}>
                    ▶
                  </span>
                  {isActive ? <span className="sr-only">Executing now: </span> : null}
                  {box.title}
                </p>
                <p className={cn("pl-5 text-xs", isActive ? "text-foreground/80" : "text-muted-foreground")}>{box.detail}</p>
                {isPassed && passed ? (
                  <p className="mt-1 pl-5 text-xs font-medium text-fig-cyan-text">
                    <span className="sr-only">Passed on the way here: </span>
                    <span aria-hidden>↳ passed just now · </span>
                    {passed.note}
                  </p>
                ) : null}
                {isActive && note ? <p className="mt-1 pl-5 text-xs font-medium text-foreground">{note}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function SlotLists({ result, index, hideOrder }: { result: SimResult; index: number; hideOrder: boolean }) {
  const slot = slotEvents(result, index);
  const booked = bookedList(result, index, hideOrder ? "booking" : "due");
  const step = result.trace[index];
  return (
    <div className="grid min-w-0 gap-3">
      <section aria-label="This time slot" className={cn("rounded-xl border p-3", READOUT)}>
        <h4 className="text-label text-muted-foreground">
          {slot.finalPhase ? "After the last time slot · final procedures" : `This time slot · t = ${slot.time} ns`}
        </h4>
        {slot.items.length === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">No events yet.</p>
        ) : (
          <ul className="mt-1 space-y-0.5 text-xs">
            {slot.items.map((item, i) => (
              <li
                key={i}
                className={cn(
                  "font-mono [font-variant-ligatures:none]",
                  item.status === "done" && "text-muted-foreground",
                  item.status === "now" && "font-semibold text-foreground",
                  item.status === "pending" && "text-info",
                )}
              >
                <span aria-hidden>{item.kind === "update" ? "◆ " : item.kind === "final" ? "■ " : "▶ "}</span>
                <span className="sr-only">{item.kind === "update" ? "Update event: " : item.kind === "final" ? "Final procedure: " : "Evaluation event: "}</span>
                {item.text}
                {item.status === "pending" ? " (pending)" : item.status === "now" ? " (now)" : ""}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          ◆ update event: a value changed · ▶ evaluation event: a process runs (§4.3)
          {slot.finalPhase ? " · ■ final procedure: runs after the last time slot, in zero time, not as a separate process (§9.2.3)" : ""}
        </p>
      </section>
      <section aria-label="Booked for later" className={cn("rounded-xl border p-3", READOUT)}>
        <h4 className="text-label text-muted-foreground">
          Booked for later {hideOrder ? "· in booking order" : "· earliest first"}
        </h4>
        {booked.length === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">Nothing booked at any later time.</p>
        ) : (
          <ul className="mt-1 space-y-0.5 font-mono text-xs [font-variant-ligatures:none]">
            {booked.map((b) => (
              <li key={`${b.pid}@${b.time}`}>
                t = {b.time} ns · {b.label} <span className="text-muted-foreground">(#{b.time - step.time} from now)</span>
              </li>
            ))}
          </ul>
        )}
        {hideOrder ? <p className="mt-2 text-xs text-muted-foreground">Sorted by due time once you have predicted the jump.</p> : null}
      </section>
    </div>
  );
}

interface SchedulerLoopViewProps {
  initialVariant?: LoopVariant;
}

/** The §4.5 loop: a flowchart synced to a model run, with a prediction before every jump of time. */
export default function SchedulerLoopView({ initialVariant = "finish" }: SchedulerLoopViewProps) {
  const [variant, setVariant] = useState<LoopVariant>(initialVariant);
  const run = useMemo(() => runSchedulerLoop(variant), [variant]);
  const { result } = run;
  const lines = useMemo(() => codeLines(lessonSource(run.prepared)), [run]);
  const playback = usePlayback(result.trace.length, variant);
  const [revealed, setRevealed] = useState(false);
  const [passed, setPassed] = useState<{ key: string; gates: number[] }>({ key: variant, gates: [] });
  const passedGates = passed.key === variant ? passed.gates : [];
  const gates = useMemo(() => jumpGates(result), [result]);
  const gate = gates.find((g) => !passedGates.includes(g));
  const last = result.trace.length - 1;
  const maxIndex = gate === undefined ? last : gate - 1;
  const index = Math.min(playback.index, maxIndex, last);
  const step = result.trace[index];
  const atGate = gate !== undefined && index === gate - 1;
  const { seek } = playback;
  const gateKey = gate !== undefined ? `${variant}:${gate}` : null;
  const [revealedGateKey, setRevealedGateKey] = useState<string | null>(null);
  const onJumpReveal = useCallback(
    (isRevealed: boolean) => {
      setRevealedGateKey((prev) => (isRevealed ? gateKey : prev === gateKey ? null : prev));
    },
    [gateKey],
  );
  const canJump = atGate && gate !== undefined && revealedGateKey === gateKey;
  const transportRef = useRef<HTMLDivElement>(null);
  const [jumpedFromButton, setJumpedFromButton] = useState(false);
  const takeJump = () => {
    if (gate === undefined) return;
    setPassed({ key: variant, gates: [...passedGates, gate] });
    playback.stepForward();
  };
  const takeJumpFromButton = (event: React.MouseEvent<HTMLButtonElement>) => {
    // The button leaves with its prediction step; keep keyboard focus by moving it to the loop's scrubber.
    setJumpedFromButton(document.activeElement === event.currentTarget);
    takeJump();
  };
  useEffect(() => {
    if (!jumpedFromButton) return;
    setJumpedFromButton(false);
    const active = document.activeElement;
    if (active && active !== document.body && active.isConnected) return;
    transportRef.current?.querySelector<HTMLInputElement>('input[type="range"]')?.focus({ preventScroll: true });
  }, [jumpedFromButton]);
  const loopPlayback: PlaybackApi = canJump
    ? {
        ...playback,
        play: takeJump,
        toggle: () => {
          if (playback.isPlaying) playback.pause();
          else takeJump();
        },
      }
    : playback;

  // A jump of time stays hidden until its prediction is made: clamp any step, play or scrub past it.
  useLayoutEffect(() => {
    if (playback.index > maxIndex) seek(maxIndex);
  }, [playback.index, maxIndex, seek]);

  const contextKeys = step.procs.filter((p) => p.state !== "done" && p.state !== "killed" && p.lineKey).map((p) => p.lineKey as string);
  const endOptions = loopEndOptions(run);

  return (
    <VisualFrame
      label="Run ending explorer: the scheduler loop"
      eyebrow="Experiment · predict then reveal"
      title="The scheduler loop: how time advances"
      summary="IEEE 1800-2023 §4.5 defines simulation as a loop: move to the first nonempty time slot, execute it, repeat while any slot is nonempty. Pick a program, predict how its run ends, then predict every jump of time before you take it."
      fidelity="model"
      assumptions={RUN_ENDING_ASSUMPTIONS}
      className="fig-panel"
    >
      <SegmentedControl label="Program" options={LOOP_VARIANTS} value={variant} onChange={setVariant} />
      <CodeTrace
        label="Code under simulation"
        lines={lines}
        activeKey={revealed ? step.lineKey : undefined}
        contextKeys={revealed ? contextKeys : []}
      />
      <PredictionPrompt
        resetKey={variant}
        question="How does this run end, and when?"
        options={endOptions.map((o) => ({ id: o.id, label: o.label, correct: o.correct, feedback: o.feedback }))}
      >
        <div className="space-y-4">
          <RevealSignal onReveal={setRevealed} />
          <RunNarration step={step} result={result} />
          {atGate && gate !== undefined ? (
            <PredictionPrompt
              resetKey={`${variant}:${gate}`}
              question={`The slot at t = ${step.time} ns is empty. Which time does the loop visit next?`}
              options={jumpOptions(result, gate)}
            >
              <>
                <RevealSignal onReveal={onJumpReveal} />
                <button
                  type="button"
                  onClick={takeJumpFromButton}
                  className={JUMP_BUTTON}
                >
                  Jump to the next time slot
                </button>
              </>
            </PredictionPrompt>
          ) : null}
          <div ref={transportRef}>
            <PlaybackControls playback={loopPlayback} stepCount={result.trace.length} stepNoun="Loop step" describeStep={(i) => result.trace[Math.min(i, maxIndex)]?.what ?? ""} />
          </div>
          {gate !== undefined && !atGate ? (
            <p className="text-xs text-muted-foreground">Stepping pauses before each jump of time and asks where the loop goes next.</p>
          ) : null}
          <div className="grid items-start gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))]">
            <LoopFlowchart result={result} index={index} />
            <SlotLists result={result} index={index} hideOrder={atGate} />
          </div>
          <RunLog step={step} result={result} prepared={run.prepared} index={index} />
          {index === last ? <EndingPanel result={result} /> : null}
        </div>
      </PredictionPrompt>
    </VisualFrame>
  );
}
