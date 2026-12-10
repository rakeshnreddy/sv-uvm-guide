"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import { CodeTrace, type CodeTraceLine } from "@/components/visual-system/CodeTrace";
import { PlaybackControls } from "@/components/visual-system/PlaybackControls";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { ValueChip } from "@/components/visual-system/ValueChip";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import { usePlayback, type PlaybackApi } from "@/components/visual-system/usePlayback";
import { RegionLadder } from "@/components/visuals/scheduler/RegionLadder";
import { TraceNarration } from "@/components/visuals/scheduler/TraceNarration";
import { regionGuideById } from "@/components/visuals/scheduler/region-guide";
import { REACTIVE_SET, REGION_LABELS, REGION_ORDER, simulateTimeSlot, slotTimeLabel, type RegionId, type TraceStep } from "@/lib/sv-scheduler-model";
import {
  DELTA_DEFINITION,
  DELTA_LABEL,
  REGION_CLAUSES,
  decisionFeedback,
  decisionQuestion,
  decisionRecap,
  groupLandingsByRegion,
  isDecisionAnswer,
  nextRegionOptions,
  predictionCommitNote,
  predictionDiagnoses,
  predictionVerdict,
  regionDecisions,
  regionLandings,
  regionMapSource,
  type RegionLanding,
} from "@/lib/sv-region-map-model";
import { allRegionMapScenarioPresets, getAnyRegionMapPreset, type AnyRegionMapScenarioId } from "@/lib/sv-region-map-scenarios-extra";
import { cn } from "@/lib/utils";

const ASSUMPTION_SLOT = `One time slot at a rising clock edge (t = 10 ns unless the scenario states another slot time), following the region loop of IEEE 1800-2023 §4.5. Steps count scheduler work, not nanoseconds; Δ is the model's own count, defined under the region map (the standard defines no delta count).`;
const ASSUMPTION_COMB = "Continuous assignments are modelled as processes sensitive to their right-hand side (§4.9.1); always_comb likewise (§9.2.2.2).";
const ASSUMPTION_PROCESSES = "Processes are small structured programs generated from the code shown, not parsed SystemVerilog.";
const ASSUMPTION_NEXT_REGION = "Next-region mode pauses whenever the executing region runs dry, and when an update applied in the reactive loop leaves work in both Reactive and Active, and asks where the loop goes; the answer is read from the same trace, and the explanation paraphrases §4.5.";

export const REGION_MAP_ASSUMPTIONS = [
  ASSUMPTION_SLOT,
  "Each event is filed under the region it was scheduled in (§4.4.2). Events from Inactive, NBA, Observed, Re-Inactive and Re-NBA are moved to Active or Reactive and executed there, as §4.5 describes.",
  ASSUMPTION_COMB,
  "Program-block code runs in the reactive region set and its `<=` updates land in Re-NBA (§24.3.1). The program/endprogram lines are generated from the model's context flag.",
  "Clocking blocks use the defaults (§14.3): #1step input skew samples in Preponed (§14.13, §4.4.2.1), the @(cb) event triggers in Observed (§14.10) and #0 output skew drives in Re-NBA (§14.16).",
  "Clocking limits: the model treats every cb.sig <= v as coincident with its clocking event and every cb.sig read as this slot's Preponed sample. A drive away from the clocking event acts at the next one (§14.16), and a read after @(posedge clk) rather than @(cb) may see the old or the new sample (§14.13); no scenario here does either.",
  ASSUMPTION_PROCESSES,
  "These scenarios have one legal order each, so no scheduler choice appears.",
  ASSUMPTION_NEXT_REGION,
];

/** The others say where events land or that no order choice exists, which would answer a prediction, so they wait for the reveal. */
export const REGION_MAP_ASSUMPTIONS_BEFORE_REVEAL = [
  ASSUMPTION_SLOT,
  ASSUMPTION_COMB,
  ASSUMPTION_PROCESSES,
  ASSUMPTION_NEXT_REGION,
  "The assumptions that say where events land appear once you commit your prediction.",
];

export type SchedulerRegionMode = "log" | "next-region";

/** Calls `onReveal(index)` once, when the prediction prompt renders its revealed content. */
function RevealSignal({ index, onReveal }: { index: number; onReveal: (index: number) => void }) {
  useEffect(() => {
    onReveal(index);
  }, [index, onReveal]);
  return null;
}

/** Tells the parent whether the open gate has been answered: mounted only inside PredictionPrompt's revealed content. */
function GateRevealSignal({ onChange }: { onChange: (revealed: boolean) => void }) {
  useEffect(() => {
    onChange(true);
    return () => onChange(false);
  }, [onChange]);
  return null;
}

/** Mounted only when a gate was revealed without an answer, so a later answer at that gate cannot score. */
function GateSkipSignal({ decision, onSkip }: { decision: number; onSkip: (decision: number, result: null) => void }) {
  useEffect(() => {
    onSkip(decision, null);
  }, [decision, onSkip]);
  return null;
}

/** Shown instead of the step's explanation while a decision is open, because the explanation can name the answer. */
const GATE_HIDDEN_WHY = "Answer the decision below first; the explanation of this step appears once you commit.";

/** At 390 px the nine options sit in two compact columns, so the queues and the question stay on one screen. */
const COMPACT_GATE_OPTIONS = "max-sm:p-3 max-sm:[&_fieldset>div]:grid-cols-2 max-sm:[&_fieldset>div]:gap-1.5 max-sm:[&_label]:min-h-10 max-sm:[&_label]:p-2 max-sm:[&_label]:text-xs";

/** Moves focus to the Next button of the transport, or to the scrubber when Next is disabled. */
function focusTransport(group: HTMLElement | null) {
  const nextButton = group?.querySelector<HTMLButtonElement>('button[aria-label^="Next"]');
  (nextButton && !nextButton.disabled ? nextButton : group?.querySelector<HTMLInputElement>('input[type="range"]'))?.focus();
}

/** Renders `code` spans of a prompt as inline code. */
function PromptText({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded bg-muted px-1 font-mono text-[0.95em] [font-variant-ligatures:none]">
            {part}
          </code>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

/*
 * Figure look (DESIGN.md sections 13 and 14). The region families keep the hues of the lesson's own picture and of
 * the ladder: the active set cyan ("to Active"), the reactive set violet ("to Reactive"), Observed, between the
 * two, the info hue, and the read-only rungs dashed and hollow. Their words ("active set", "reactive set",
 * "read-only") say the same thing, so colour is never the only cue.
 */
/** A part at rest: its hue at 40% (rule 1), lit rim and a soft shadow (offset 3). */
const REST_SHADOW = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
const restBody = (hue: "cyan" | "violet") =>
  `bg-[linear-gradient(180deg,hsl(var(--fig-${hue}-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-${hue}-body)/calc(var(--fig-obj-bottom)*0.4)))]`;
const CYAN_REST_BODY = restBody("cyan");
const VIOLET_REST_BODY = restBody("violet");
/** A lit object at full strength in the active hue. */
const CYAN_BODY = "bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))]";
/** The same in the reactive set's hue, for a focal Reactive, Re-Inactive or Re-NBA row. */
const VIOLET_BODY = "bg-[linear-gradient(180deg,hsl(var(--fig-violet-body)/var(--fig-obj-top)),hsl(var(--fig-violet-body)/var(--fig-obj-bottom)))]";
/** Neutral glass for a part with no protected meaning. */
const QUIET_BODY = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A recessed well, drawn without a border so no box changes size: a 1 px inset hairline and an inner shadow. */
const WELL = "bg-[hsl(var(--fig-well))] shadow-[inset_0_0_0_1px_hsl(var(--border)),inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)]";
/** The same well on a box that already has its border. */
const WELL_BORDERED = "bg-[hsl(var(--fig-well))] shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)]";

const FAMILY_NAME_CLASS: Record<string, string> = {
  readOnly: "border-dashed border-fig-generic text-foreground",
  activeSet: cn("border-fig-cyan text-fig-cyan-text", CYAN_REST_BODY, REST_SHADOW),
  observed: cn("border-info bg-fig-info-fill text-foreground", REST_SHADOW),
  reactiveSet: cn("border-fig-violet text-fig-violet-text", VIOLET_REST_BODY, REST_SHADOW),
};

/** The same families as a 3 px leading edge on a row of the region map, drawn as an inset shadow so nothing moves. */
const FAMILY_ROW_EDGE: Record<string, string> = {
  readOnly: "",
  activeSet: "shadow-[inset_3px_0_hsl(var(--fig-cyan)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
  observed: "shadow-[inset_3px_0_hsl(var(--info)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
  reactiveSet: "shadow-[inset_3px_0_hsl(var(--fig-violet)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
};

/**
 * The focal row, the one that holds the step on screen, in its own family's hue (rule 1: a focal part keeps its
 * own colour): the family outline and body at full strength, the same 3 px family edge, raised (offset 7) and a
 * soft glow in that hue. A Reactive row stays violet; a read-only row stays dashed neutral glass with a neutral glow.
 */
const FOCAL_ROW: Record<string, string> = {
  readOnly: cn(
    "border-dashed border-fig-generic",
    QUIET_BODY,
    "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--muted-foreground)/var(--fig-glow))]",
  ),
  activeSet: cn(
    "border-fig-cyan",
    CYAN_BODY,
    "shadow-[inset_3px_0_hsl(var(--fig-cyan)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--fig-cyan)/var(--fig-glow))]",
  ),
  observed: cn(
    "border-info",
    "bg-[linear-gradient(180deg,hsl(var(--fig-info-fill)),hsl(var(--fig-info-fill)))]",
    "shadow-[inset_3px_0_hsl(var(--info)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--info)/var(--fig-glow))]",
  ),
  reactiveSet: cn(
    "border-fig-violet",
    VIOLET_BODY,
    "shadow-[inset_3px_0_hsl(var(--fig-violet)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-4px_hsl(var(--fig-obj-shadow)),0_0_14px_-2px_hsl(var(--fig-violet)/var(--fig-glow))]",
  ),
};

/** The entry of the step on screen, inside the focal row: outlined, and its Δ written, in that row's family hue. */
const CURRENT_ENTRY: Record<string, { chip: string; delta: string }> = {
  readOnly: { chip: "border-foreground/70", delta: "text-foreground" },
  activeSet: { chip: "border-fig-cyan", delta: "text-fig-cyan-text" },
  observed: { chip: "border-info", delta: "text-foreground" },
  reactiveSet: { chip: "border-fig-violet", delta: "text-fig-violet-text" },
};

/**
 * The regions by name, in order, for use before the reveal. The full ladder tags
 * each rung with what lands there ("clocking drives · program <="), which would
 * answer a prediction, and at 390 px it would part the code from the question.
 */
function RegionNames() {
  return (
    <ol aria-label="Regions of one time slot, in order" className="flex flex-wrap gap-1.5">
      {REGION_ORDER.map((region) => (
        <li key={region} className={cn("rounded-md border px-2 py-1 text-xs font-semibold", FAMILY_NAME_CLASS[regionGuideById[region].family])}>
          {REGION_LABELS[region]}
        </li>
      ))}
    </ol>
  );
}

const familyCue: Record<string, string> = {
  readOnly: "read-only",
  activeSet: "active set",
  observed: "between the sets",
  reactiveSet: "reactive set",
};

function LandingMap({
  grouped,
  currentStep,
  onSeek,
  shownThrough,
}: {
  grouped: Record<RegionId, RegionLanding[]>;
  currentStep: number;
  onSeek: (index: number) => void;
  /** While a next-region decision is pending, landings after this step stay hidden: they would give the answer away. */
  shownThrough?: number;
}) {
  return (
    <ol aria-label="Where each event landed" className="space-y-1.5">
      {REGION_ORDER.map((region) => {
        const items = shownThrough === undefined ? grouped[region] : grouped[region].filter((l) => l.stepIndex <= shownThrough);
        const guide = regionGuideById[region];
        const readOnly = guide.family === "readOnly";
        // The focal part: the rung that holds the step on screen, i.e. the region where that event was filed.
        const holdsCurrent = items.some((l) => l.stepIndex === currentStep);
        return (
          <li
            key={region}
            data-fig-focus={holdsCurrent ? "current-region" : undefined}
            className={cn(
              "flex flex-wrap items-start gap-x-3 gap-y-1.5 rounded-lg border px-2.5 py-2",
              holdsCurrent
                ? cn("bg-card", FOCAL_ROW[guide.family])
                : readOnly
                ? "border-dashed border-fig-generic"
                : items.length === 0
                  ? cn("border-border/60", FAMILY_ROW_EDGE[guide.family])
                  : cn("border-border/70", QUIET_BODY, FAMILY_ROW_EDGE[guide.family]),
            )}
          >
            <div className="w-32 shrink-0">
              <p className="text-sm font-semibold text-foreground">{REGION_LABELS[region]}</p>
              <p className="text-xs text-muted-foreground">
                {familyCue[guide.family]} · {REGION_CLAUSES[region]}
              </p>
            </div>
            <div className="flex min-w-0 flex-1 basis-40 flex-wrap items-start gap-1.5">
              {items.length === 0 ? (
                <span className="text-xs text-muted-foreground">
                  <span aria-hidden>—</span>
                  <span className="sr-only">{shownThrough === undefined ? "nothing landed here" : "nothing landed here yet"}</span>
                </span>
              ) : (
                items.map((l) => {
                  const isCurrent = l.stepIndex === currentStep;
                  const isFuture = l.stepIndex > currentStep;
                  return (
                    <button
                      key={l.stepIndex}
                      type="button"
                      onClick={() => onSeek(l.stepIndex)}
                      aria-current={isCurrent ? "step" : undefined}
                      aria-label={`Go to step ${l.stepIndex + 1}: ${l.label}, delta ${l.delta}${isFuture ? ", not executed yet" : ""}`}
                      className={cn(
                        "inline-flex min-h-10 max-w-full items-center gap-1 rounded-md border px-2 py-1 text-left font-mono text-xs transition-colors motion-reduce:transition-none [font-variant-ligatures:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCurrent
                          ? cn("bg-card text-foreground", CURRENT_ENTRY[guide.family].chip, REST_SHADOW)
                          : isFuture
                            ? "border-dashed border-fig-generic text-muted-foreground"
                            : cn("border-fig-generic bg-card text-foreground hover:bg-muted", QUIET_BODY, REST_SHADOW),
                      )}
                    >
                      {isCurrent ? <span aria-hidden>▶</span> : null}
                      {/* Model time is written "Δ 2" (visual-language §3). */}
                      <span className={cn("shrink-0 rounded px-1 text-xs", isCurrent ? cn("bg-card/80", CURRENT_ENTRY[guide.family].delta) : "bg-muted text-muted-foreground")}>Δ {l.delta}</span>
                      <span className="min-w-0 break-words">{l.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** What is queued on every rung at the current step: the facts a learner needs to say where the loop goes next. */
function QueueChips({ step, className }: { step: TraceStep; className?: string }) {
  return (
    <ol aria-label="Queued events by region" className={cn("space-y-1 rounded-lg border border-border/70 p-2 text-xs", WELL_BORDERED, className)}>
      {REGION_ORDER.filter((r) => r !== "preponed").map((region) => {
        const items = step.queues[region];
        return (
          <li key={region} className="flex flex-wrap items-center gap-1">
            <span className="w-20 shrink-0 font-semibold text-muted-foreground">
              {REGION_LABELS[region]}
              <span className="sr-only"> queue:</span>
            </span>
            {items.length === 0 ? (
              <span className="text-muted-foreground">
                <span aria-hidden>—</span>
                <span className="sr-only">empty</span>
              </span>
            ) : (
              items.map((q, i) => (
                <span key={`${i}-${q.label}`} className={cn("rounded border border-fig-generic bg-card px-1.5 py-0.5 font-mono text-foreground [font-variant-ligatures:none]", QUIET_BODY, REST_SHADOW)}>
                  {q.label}
                </span>
              ))
            )}
          </li>
        );
      })}
    </ol>
  );
}

interface SVSchedulerRegionVisualizerProps {
  scenario?: AnyRegionMapScenarioId;
  /** Restrict the scenario picker; defaults to every region-map preset. */
  scenarios?: AnyRegionMapScenarioId[];
  /**
   * 'log' (default): predict, then step through the slot and its log.
   * 'next-region': playback also pauses whenever the executing region runs
   * dry and asks where the loop of §4.5 goes next.
   */
  mode?: SchedulerRegionMode;
}

/**
 * F3B region map: for one time slot, which events land in which region.
 * Everything shown is read from `simulateTimeSlot`; the learner predicts
 * before the trace and the map are revealed. In next-region mode the trace
 * also stops at every point where the loop had to pick its next region.
 */
export const SVSchedulerRegionVisualizer = ({ scenario: initial = "comb-after-nba", scenarios, mode = "log" }: SVSchedulerRegionVisualizerProps) => {
  const presets = scenarios ? allRegionMapScenarioPresets.filter((p) => scenarios.includes(p.id)) : allRegionMapScenarioPresets;
  const [scenarioId, setScenarioId] = useState<AnyRegionMapScenarioId>(initial);
  const [committed, setCommitted] = useState<number[]>([]);
  const [answered, setAnswered] = useState(0);
  /** First outcome of each decision, by decision number: right, wrong, or null for "Reveal without predicting". The first one stands, so an answer given after a reveal scores nothing. */
  const [decisionResults, setDecisionResults] = useState<Record<number, boolean | null>>({});
  const [gateRevealed, setGateRevealed] = useState(false);
  const [showLockedPredictions, setShowLockedPredictions] = useState(false);
  /** The option each committed prediction picked, by prediction number. "Reveal without predicting" records nothing. */
  const [predictionChoices, setPredictionChoices] = useState<Record<number, string>>({});
  const preset = getAnyRegionMapPreset(scenarioId);
  const scenario = useMemo(() => preset.build(), [preset]);
  const run = useMemo(() => simulateTimeSlot(scenario), [scenario]);
  const landings = useMemo(() => regionLandings(scenario, run), [scenario, run]);
  const grouped = useMemo(() => groupLandingsByRegion(landings), [landings]);
  const predictions = useMemo(() => preset.predictions(scenario, run), [preset, scenario, run]);
  const source = useMemo(() => regionMapSource(scenario), [scenario]);
  const lines: CodeTraceLine[] = useMemo(() => source.map((l) => ({ text: l.text, key: l.key, owner: l.owner })), [source]);
  const decisions = useMemo(() => (mode === "next-region" ? regionDecisions(run) : []), [mode, run]);
  const revealed = committed.length >= predictions.length;
  const predictionResults = useMemo(
    () => Object.fromEntries(Object.entries(predictionChoices).map(([i, id]) => [i, Boolean(predictions[Number(i)]?.options.find((o) => o.id === id)?.correct)])),
    [predictionChoices, predictions],
  );

  // Next-region gate: playback may not pass the step before the pending decision.
  const pending = decisions[answered];
  const limit = pending ? Math.max(0, pending.index - 1) : run.trace.length - 1;
  const playback = usePlayback(run.trace.length, scenarioId);
  const shownIndex = Math.min(playback.index, limit);
  const step = run.trace[shownIndex];
  const atGate = Boolean(pending) && playback.index >= limit;

  useEffect(() => {
    if (playback.index > limit) {
      playback.pause();
      playback.seek(limit);
    } else if (playback.isPlaying && playback.index >= limit) {
      playback.pause();
    }
  }, [playback, limit]);

  // A decision disables the Next button the learner just used, and Continue
  // unmounts itself, so both moves take keyboard focus somewhere useful.
  const gateRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<HTMLDivElement>(null);
  const focusAfterContinue = useRef(false);
  const gateQuestionId = useId();
  const predictionsId = useId();
  const gateVerdictId = useId();
  const predictionsRef = useRef<HTMLDivElement>(null);
  const openGateKey = revealed && atGate && pending ? `${scenarioId}:${answered}` : null;

  useEffect(() => {
    if (openGateKey !== null) gateRef.current?.focus();
  }, [openGateKey]);

  useEffect(() => {
    if (!focusAfterContinue.current) return;
    focusAfterContinue.current = false;
    if (gateRef.current) return;
    focusTransport(playbackRef.current);
  }, [answered]);

  // Committing a prediction (or skipping it) unmounts the button that had focus: go on to the next open prompt, or to the transport the last one reveals.
  const committedCount = committed.length;
  useEffect(() => {
    if (committedCount === 0) return;
    if (revealed) {
      if (!gateRef.current) focusTransport(playbackRef.current);
    } else {
      predictionsRef.current?.querySelector<HTMLInputElement>('fieldset:not([disabled]) input[type="radio"]')?.focus();
    }
  }, [committedCount, revealed]);

  // Reaching the last step or Reset disables the button that had focus, and a disabled button takes no keys. After the gate's effect, so an opening gate wins.
  useEffect(() => {
    const group = playbackRef.current;
    const focused = document.activeElement;
    if (group && focused instanceof HTMLButtonElement && focused.disabled && group.contains(focused)) focusTransport(group);
  }, [shownIndex, limit, playback.isPlaying]);

  const onReveal = useCallback((index: number) => setCommitted((prev) => (prev.includes(index) ? prev : [...prev, index])), []);

  // Locking in an answer (or revealing without one) unmounts the button that had focus. Continue mounts in the same commit, so it takes over.
  const focusOnMount = useCallback((button: HTMLButtonElement | null) => button?.focus(), []);

  const recordDecision = useCallback((decision: number, result: boolean | null) => setDecisionResults((prev) => (decision in prev ? prev : { ...prev, [decision]: result })), []);

  const changeScenario = (id: AnyRegionMapScenarioId) => {
    setScenarioId(id);
    setCommitted([]);
    setAnswered(0);
    setDecisionResults({});
    setShowLockedPredictions(false);
    setPredictionChoices({});
    // In the same batch as the scenario, or the clamp above would seek the new scenario to the old index.
    playback.reset();
  };

  const retryDecisions = () => {
    focusAfterContinue.current = true;
    setAnswered(0);
    setDecisionResults({});
    playback.reset();
  };

  const continueStepping = () => {
    const next = decisions[answered + 1];
    const nextLimit = next ? Math.max(0, next.index - 1) : run.trace.length - 1;
    focusAfterContinue.current = true;
    setAnswered((a) => a + 1);
    if (nextLimit > playback.index) playback.stepForward();
  };

  const gated: PlaybackApi = {
    ...playback,
    index: shownIndex,
    isLast: playback.index >= limit,
    stepForward: () => {
      if (playback.index < limit) playback.stepForward();
    },
    seek: (index: number) => playback.seek(Math.min(index, limit)),
    play: () => {
      if (playback.index < limit) playback.play();
    },
    toggle: () => {
      if (playback.isPlaying) playback.pause();
      else if (playback.index < limit) playback.play();
    },
  };

  const counts = useMemo(() => {
    const out: Partial<Record<RegionId, number>> = {};
    REGION_ORDER.forEach((r) => (out[r] = step.queues[r].length));
    return out;
  }, [step]);

  const contextKeys = revealed && step.processId ? source.filter((l) => l.processId === step.processId && l.key).map((l) => l.key as string) : [];
  const currentRegion: RegionId | undefined = !revealed
    ? undefined
    : step.kind === "slot-start" || step.kind === "sample"
      ? "preponed"
      : step.kind === "slot-end"
        ? step.endedBy
          ? step.region
          : "postponed"
        : step.region;
  const deltaPasses = Math.max(...run.trace.map((s) => s.delta));
  const timeLabel = slotTimeLabel(scenario);
  const nextRegion = mode === "next-region";
  const gateOpen = revealed && atGate && Boolean(pending);
  const narratedStep = gateOpen && !gateRevealed ? { ...step, why: GATE_HIDDEN_WHY } : step;
  const decisionsDone = nextRegion && revealed && decisions.length > 0 && !pending;
  const correctDecisions = Object.values(decisionResults).filter((r) => r === true).length;
  const answeredDecisions = Object.values(decisionResults).filter((r) => r !== null).length;
  const predictionWord = predictions.length === 1 ? "prediction" : "predictions";
  // The locked cards step aside once the learner has moved on; before that they hold the feedback being read.
  const movedOn = revealed && (playback.index > 0 || gateOpen);
  const predictionsCollapsed = movedOn && !showLockedPredictions;
  // An open gate can ask what a prediction already asked, so the answers step aside until it is settled.
  const verdictShown = revealed && !(gateOpen && !gateRevealed);
  const lastCommitted = committed[committed.length - 1];

  const decisionOptions = pending
    ? nextRegionOptions(run, pending).map((o) => ({ id: o.id, label: o.label, correct: isDecisionAnswer(pending, o.id), feedback: decisionFeedback(pending, o.id, run) }))
    : [];
  /** What the gate's feedback says, as the description of the Continue button that takes focus: its live region mounts with its content, so it may not be announced. */
  const gateVerdict = (committedOption: string | null) => {
    const chosen = decisionOptions.find((o) => o.id === committedOption);
    if (chosen?.correct) return `Correct. ${chosen.feedback}`;
    const answer = decisionOptions.find((o) => o.correct)?.feedback ?? "";
    return chosen ? `Not quite. ${chosen.feedback} ${answer}` : answer;
  };

  return (
    <VisualFrame
      label="Scheduler region map"
      eyebrow={nextRegion ? "Mental picture · the loop of §4.5" : "Mental picture · experiment"}
      title={nextRegion ? "Where does the scheduler loop go next?" : "Where does each event land in one time slot?"}
      summary={
        nextRegion ? (
          <>
            Read the code, predict, then step through the slot. Whenever the executing region runs dry, playback pauses: read the queues on every rung and say where the loop
            goes before it moves.
          </>
        ) : (
          <>
            Read the code, predict, then step through the slot. Every event is filed under the region it was <em>scheduled</em> in
            {revealed ? "; watch the ladder return to Active whenever a later region creates new work." : "."}
          </>
        )
      }
      fidelity="model"
      className="fig-panel"
      assumptions={revealed ? REGION_MAP_ASSUMPTIONS : REGION_MAP_ASSUMPTIONS_BEFORE_REVEAL}
    >
      <div data-testid="scheduler-visualizer" className="space-y-4">
        {presets.length > 1 ? (
          <SegmentedControl
            label="Scenario"
            mono
            options={presets.map((p) => ({ value: p.id, label: p.label }))}
            value={scenarioId}
            onChange={changeScenario}
          />
        ) : null}
        <p className="text-sm text-muted-foreground">{revealed ? preset.summary : (preset.setup ?? preset.summary)}</p>

        <div className="grid items-start gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]">
          <div className="min-w-0">
            <CodeTrace label={scenario.title} lines={lines} activeKey={revealed ? step.stmtId : undefined} contextKeys={contextKeys} />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            {revealed ? (
              <div className={cn("w-full overflow-x-auto rounded-xl", WELL)}>
                <RegionLadder currentRegion={currentRegion} sourceRegion={step.sourceRegion} counts={counts} className="mx-auto" />
              </div>
            ) : (
              <RegionNames />
            )}
            <p className={cn("text-xs text-muted-foreground", revealed && "text-center")}>
              {!revealed
                ? "Solid boxes repeat until empty; dashed boxes are read-only. Predict first, then step through."
                : step.kind === "move"
                  ? `The queues show the moment before this move. ▶ marks ${REGION_LABELS[step.region]}, whose events are moving up to ${REACTIVE_SET.includes(step.region) ? "Reactive" : "Active"}.`
                  : `Badges count queued events. ▶ marks the region executing now${step.sourceRegion ? `; ↺ marks ${REGION_LABELS[step.sourceRegion]}, where this event was scheduled` : ""}.`}
            </p>
            {/* Between decisions the ladder's badges carry the counts; below sm the full chips wait for the gate, so the rung, narration and transport fit one screen. */}
            {revealed && nextRegion && !gateOpen ? <QueueChips step={step} className="max-sm:hidden" /> : null}
          </div>
        </div>

        {/* Stays mounted so the reveal is announced, and sits where the prompt was, because the transport below pushes the prompt's own feedback down. */}
        <div role="status" className="empty:absolute">
          {!revealed && lastCommitted !== undefined ? <p className="sr-only">{predictionCommitNote(predictions, lastCommitted, predictionChoices[lastCommitted])}</p> : null}
          {verdictShown ? (
            <>
              <p className="text-sm font-medium text-foreground">{predictionVerdict(predictions, predictionResults)}</p>
              {predictionDiagnoses(predictions, predictionChoices).map((diagnosis) => (
                <p key={diagnosis} className="mt-1 text-sm text-muted-foreground">
                  {diagnosis}
                </p>
              ))}
            </>
          ) : null}
        </div>

        {/* Narration, values and the transport stay together under the ladder, so Next never changes content out of view. */}
        {revealed ? (
          <div className="space-y-3">
            <TraceNarration step={narratedStep} simTimeLabel={`${timeLabel} (fixed)`} />
            <div>
              <p className="mb-2 text-label text-muted-foreground">Values after this step</p>
              <div className="flex flex-wrap gap-2">
                {scenario.watch.map((s) => (
                  <ValueChip key={s} name={s} value={step.values[s]} changed={step.changed.includes(s)} />
                ))}
              </div>
            </div>
            <div ref={playbackRef}>
              <PlaybackControls playback={gated} stepCount={run.trace.length} stepNoun="Scheduler step" describeStep={(i) => run.trace[i]?.what ?? ""} />
            </div>
            {!nextRegion ? (
              <p className="text-sm text-muted-foreground">{`In this slot a later region's events moved up into Active or Reactive ${deltaPasses} time${deltaPasses === 1 ? "" : "s"} (Δ ${deltaPasses}) ${run.finished ? "before the run ended" : "before Postponed"}.`}</p>
            ) : pending && !gateOpen ? (
              <p className="text-sm text-muted-foreground">{`Playback pauses at each point where the loop has to choose its next region (${decisions.length} decision${decisions.length === 1 ? "" : "s"} in this slot); predict where it goes, then continue.`}</p>
            ) : null}
            {nextRegion ? (
              <div role="status">{decisionsDone ? <p className="text-sm font-medium text-foreground">{decisionRecap(decisions, correctDecisions, answeredDecisions)}</p> : null}</div>
            ) : null}
            {decisionsDone ? (
              <button
                type="button"
                onClick={retryDecisions}
                className={cn(
                  "inline-flex h-10 items-center rounded-lg border border-fig-generic bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                  QUIET_BODY,
                  REST_SHADOW,
                )}
              >
                Try the decisions again
              </button>
            ) : null}
          </div>
        ) : null}

        {movedOn ? (
          <button
            type="button"
            aria-expanded={!predictionsCollapsed}
            aria-controls={predictionsId}
            onClick={() => setShowLockedPredictions((shown) => !shown)}
            className="inline-flex min-h-10 items-center text-sm text-muted-foreground underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {predictionsCollapsed ? `Show your ${predictionWord}` : `Hide your ${predictionWord}`}
          </button>
        ) : null}
        {/* Below the transport, so collapsing the cards on the first step never moves Next from under the learner. */}
        <div ref={predictionsRef} id={predictionsId} hidden={predictionsCollapsed} className="space-y-4">
          {predictions.map((prediction, i) => (
            <PredictionPrompt
              key={`${scenarioId}:${i}`}
              resetKey={`${scenarioId}:${i}`}
              question={<PromptText text={prediction.question} />}
              options={prediction.options}
              onCommit={(optionId) => setPredictionChoices((prev) => ({ ...prev, [i]: optionId }))}
            >
              <RevealSignal index={i} onReveal={onReveal} />
            </PredictionPrompt>
          ))}
        </div>

        {gateOpen && pending ? (
          <div
            ref={gateRef}
            data-testid="next-region-gate"
            role="region"
            aria-labelledby={gateQuestionId}
            tabIndex={-1}
            className="space-y-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <QueueChips step={step} />
            <PredictionPrompt
              resetKey={`${scenarioId}:decision:${answered}`}
              className={COMPACT_GATE_OPTIONS}
              question={<span id={gateQuestionId}>{`Decision ${answered + 1} of ${decisions.length}: ${decisionQuestion(pending, run)}`}</span>}
              options={decisionOptions}
              onCommit={(_, correct) => recordDecision(answered, correct)}
            >
              {({ committed: committedOption }) => (
                <>
                  <GateRevealSignal onChange={setGateRevealed} />
                  {committedOption === null ? <GateSkipSignal decision={answered} onSkip={recordDecision} /> : null}
                  <p className="text-xs text-muted-foreground">{DELTA_LABEL}</p>
                  <span id={gateVerdictId} hidden>
                    {gateVerdict(committedOption)}
                  </span>
                  <button
                    ref={focusOnMount}
                    type="button"
                    aria-describedby={gateVerdictId}
                    onClick={continueStepping}
                    className={cn(
                      "mt-2 inline-flex h-10 items-center rounded-lg border border-fig-cyan bg-card px-4 text-sm font-semibold text-foreground transition-[filter] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                      CYAN_BODY,
                      REST_SHADOW,
                    )}
                  >
                    Continue stepping
                  </button>
                </>
              )}
            </PredictionPrompt>
          </div>
        ) : null}

        {revealed && run.log.length > 0 ? (
          <div role="group" className="rounded-lg border border-fig-generic bg-code-surface p-3 font-mono text-xs text-code-foreground shadow-[inset_0_2px_6px_hsl(var(--fig-obj-shadow)/0.5)] [font-variant-ligatures:none]" aria-label="Simulation log">
            {step.log.length === 0 ? <span className="text-code-muted">(no output yet)</span> : step.log.map((l, i) => <div key={i}>{l}</div>)}
          </div>
        ) : null}

        {revealed ? (
          <div>
            <p className="mb-2 text-label text-muted-foreground">Region map of this slot</p>
            <LandingMap grouped={grouped} currentStep={shownIndex} onSeek={gated.seek} shownThrough={pending ? limit : undefined} />
            <p className="mt-2 text-xs text-muted-foreground">
              Δ is {DELTA_DEFINITION}, within this time slot (IEEE 1800-2023 defines no delta count). Select an entry to jump to that step; dashed entries have not executed
              yet.{pending ? " Later landings stay hidden until you answer the pending decision." : ""}
            </p>
          </div>
        ) : null}
      </div>
    </VisualFrame>
  );
};

export default SVSchedulerRegionVisualizer;
