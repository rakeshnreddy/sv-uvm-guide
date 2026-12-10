import React from "react";

import { REGION_LABELS, type TraceStep } from "@/lib/sv-scheduler-model";
import { cn } from "@/lib/utils";

import { regionGuideById } from "./region-guide";

const kindLabels: Record<TraceStep["kind"], string> = {
  "slot-start": "Initial state",
  sample: "Sample",
  update: "Value changes",
  statement: "Executes",
  suspend: "Suspends",
  wake: "Wakes",
  move: "Region advance",
  choice: "Scheduler choice",
  print: "Output",
  "slot-end": "Result",
};

// Figure look (DESIGN.md section 14). Every outline is an inset shadow, so no box changes size.
/** The card: a lit rim and a soft shadow under it, as the detail card of the folded view. */
const CARD = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The step on screen: a cyan object (cyan means active) at full strength, at rest height so the figure's focal part stays the only raised one. */
const KIND_STEP =
  "bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] text-fig-cyan-text shadow-[inset_0_0_0_1px_hsl(var(--fig-cyan)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** A scheduler choice keeps the warning hue, with the same depth. */
const KIND_CHOICE =
  "bg-warning-subtle text-warning shadow-[inset_0_0_0_1px_hsl(var(--warning)),inset_0_2px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/**
 * Region and Δ: neutral glass (no protected meaning). They keep their soft outline, so they read as tags that
 * hold their own text, not as buttons, and the step chip stays the one lit object in the row.
 */
const QUIET =
  "border-border/70 bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** The lit rim alone. */
const RIM = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]";
/**
 * The executing region's family as a 3 px leading edge, the same hues as the ladder and the region map
 * (active set cyan, Observed the info hue, reactive set violet; none for the read-only regions).
 */
const FAMILY_EDGE: Record<string, string> = {
  readOnly: RIM,
  activeSet: "shadow-[inset_3px_0_hsl(var(--fig-cyan)),inset_0_1px_hsl(var(--fig-obj-highlight))]",
  observed: "shadow-[inset_3px_0_hsl(var(--info)),inset_0_1px_hsl(var(--fig-obj-highlight))]",
  reactiveSet: "shadow-[inset_3px_0_hsl(var(--fig-violet)),inset_0_1px_hsl(var(--fig-obj-highlight))]",
};

/** What happened / why / where, for the current trace step. */
export function TraceNarration({ step, simTimeLabel }: { step: TraceStep; simTimeLabel: string }) {
  const regionText = step.sourceRegion
    ? `${REGION_LABELS[step.sourceRegion]} event, executing in ${REGION_LABELS[step.region]}`
    : REGION_LABELS[step.region];
  const family = regionGuideById[step.region]?.family ?? "readOnly";
  return (
    <div aria-live="polite" className={cn("rounded-xl border border-border bg-card p-4", CARD)}>
      <div className="flex flex-wrap items-center gap-2 text-label">
        <span className={cn("rounded px-1.5 py-0.5", step.kind === "choice" ? KIND_CHOICE : KIND_STEP)}>
          {kindLabels[step.kind]}
        </span>
        <span className={cn("rounded border px-1.5 py-0.5 text-foreground", QUIET, FAMILY_EDGE[family])}>{regionText}</span>
        <span className={cn("rounded border px-1.5 py-0.5 font-mono text-muted-foreground", QUIET, RIM)}>Δ {step.delta}</span>
        <span className="ml-auto font-mono text-muted-foreground">{simTimeLabel}</span>
      </div>
      <p className="mt-3 text-[15px] font-medium leading-snug text-foreground [font-variant-ligatures:none]">{step.what}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground [font-variant-ligatures:none]">
        <strong className="text-foreground">Why: </strong>
        {step.why}
      </p>
    </div>
  );
}
