"use client";

import React, { useEffect, useState } from "react";

import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  AMBA_PROTOCOLS,
  CAPABILITY_LABELS,
  FACT_KEYS,
  FACT_LABELS,
  FIT_SCENARIOS,
  SUPPORT_CUES,
  assessFit,
  bestFit,
  getFitScenario,
  getProtocol,
  type AmbaProtocol,
  type AmbaProtocolId,
  type Capability,
  type FitScenario,
  type Support,
} from "@/lib/amba-family-model";
import { cn } from "@/lib/utils";

export const AMBA_FAMILY_ASSUMPTIONS = [
  "Facts are checked against Arm IHI0024C (APB; IHI0024E for optional PSTRB), IHI0033B.b (AHB-Lite and AHB5), IHI0022E (AXI3, AXI4, AXI4-Lite, ACE, ACE-Lite), IHI0051A (AXI4-Stream) and IHI0050E.b (CHI). Each row cites its section.",
  "Later issues add features not covered here (for example AXI5 atomics and newer CHI revisions).",
  "The fit check compares what a block needs with what each protocol offers. Real choices also weigh existing IP, the interconnect, clocking and verification effort.",
  "'Typical use' lines are engineering practice, not specification text. Older issues say master/slave; newer Arm issues say manager/subordinate or requester/completer.",
];

// ---------------------------------------------------------------------------
// Figure look (DESIGN.md sections 13 and 14)
// The focal part is the channel strip of the picked protocol until a prediction is revealed, then the best-fit card.
// Its outline is an absolute overlay, so no box changes size. Everything that sits on the prediction card is opaque.
// ---------------------------------------------------------------------------

/** The lit rim and the soft shadow of an object at rest (offset 3). */
const AT_REST = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The lit rim and the deeper shadow of the focal object (offset 7). */
const RAISED = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-6px_hsl(var(--fig-obj-shadow))]";
/** Neutral glass: a part with no role, the foreground over the card at the quiet alphas. */
const QUIET_BODY = "bg-[linear-gradient(180deg,hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
/** A readout with no role (the protocol profile, the comparison, a fit option that works): opaque neutral glass. */
const READOUT = cn("border-border bg-card", QUIET_BODY, AT_REST);
/** A recessed, opaque well; its border is the parts' own hairline. */
const WELL = "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * A channel: interface traffic, indigo. Full strength while the strip is the focal part. After it rests in full: the
 * body at 40%, the indigo rim at 70% (the lowest that keeps 3:1 in light) and its words in the secondary text colour.
 */
const LANE_FOCAL =
  "border-fig-indigo bg-card bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/var(--fig-obj-top)),hsl(var(--fig-indigo-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
const LANE_REST =
  "border-fig-indigo/70 bg-card bg-[linear-gradient(180deg,hsl(var(--fig-indigo-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-indigo-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
/** The best fit: ok (emerald), at full strength and raised, since it is the focal part once revealed. */
const FIT_BEST = cn(
  "border-fig-emerald bg-card bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/var(--fig-obj-top)),hsl(var(--fig-emerald-body)/var(--fig-obj-bottom)))]",
  RAISED,
);
/**
 * An option ruled out because it lacks a need: error (rose), at rest in full: the body at 40% and the rose rim at 70%
 * (the lowest that keeps 3:1 in light). Its "Lacks" line keeps the rose text, since that line is the error.
 */
const FIT_LACKS =
  "border-fig-rose/70 bg-card bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-rose-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";

/**
 * The figure's focal part: an empty overlay with a 2.5 px outline in the secondary neutral, fig-generic (the strongest outline in
 * the figure), raised with a soft glow. It takes no layout and holds no text.
 */
function FocalRing({ id, className }: { id: string; className: string }) {
  return (
    <span
      aria-hidden
      data-fig-focus={id}
      className={cn(
        "pointer-events-none absolute border-[2.5px] border-fig-generic shadow-[0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_16px_-2px_hsl(var(--muted-foreground)/calc(var(--fig-glow)*0.6))]",
        className,
      )}
    />
  );
}

/** Tells the explorer that the prediction was revealed (draws nothing), so the focal ring can move to the best fit. */
function RevealSignal({ onReveal }: { onReveal: (revealed: boolean) => void }) {
  useEffect(() => {
    onReveal(true);
    return () => onReveal(false);
  }, [onReveal]);
  return null;
}

/** Support chips: yes is a match (emerald), no is logic 0 (slate); optional and limited have no protected hue. */
const supportTone: Record<Support, string> = {
  yes: "border-fig-emerald bg-fig-emerald-fill text-fig-emerald-text",
  no: "border-fig-slate bg-fig-slate-fill text-fig-slate-text",
  optional: "border-border bg-card text-foreground",
  limited: "border-border bg-card text-foreground",
  "n/a": "border-dashed border-fig-slate text-muted-foreground",
};

function SupportBadge({ support, compact = false }: { support: Support; compact?: boolean }) {
  const cue = SUPPORT_CUES[support];
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold", supportTone[support])}>
      <span aria-hidden>{cue.glyph}</span>
      {compact ? <span>{support === "n/a" ? "n/a" : cue.word.toLowerCase()}</span> : cue.word}
    </span>
  );
}

function LaneStrip({ protocol, focal }: { protocol: AmbaProtocol; focal: boolean }) {
  return (
    <div className="relative">
      {focal ? <FocalRing id="channel-strip" className="-inset-1.5 rounded-xl" /> : null}
      <p className="text-label text-muted-foreground">Channels and phases, initiator view</p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label={`${protocol.name} channels and phases`}>
        {protocol.lanes.map((lane) => (
          <li
            key={lane.name}
            className={cn(
              "min-w-0 rounded-lg border px-2.5 py-1.5 text-xs",
              focal ? cn(LANE_FOCAL, "text-fig-indigo-text") : cn(LANE_REST, "text-muted-foreground"),
              lane.dir === "in" && "border-dashed",
            )}
          >
            <span className="font-mono font-semibold [font-variant-ligatures:none]">
              {lane.dir === "out" ? `${lane.name} →` : `← ${lane.name}`}
            </span>
            <span className="sr-only">{lane.dir === "out" ? ", initiator to completer: " : ", towards the initiator: "}</span>
            <span className={cn("ml-1.5", focal ? "text-foreground/80" : "text-muted-foreground")}>{lane.carries}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProtocolCard({ protocol, focal }: { protocol: AmbaProtocol; focal: boolean }) {
  return (
    <article className={cn("space-y-4 rounded-xl border p-3 sm:p-4", READOUT)} aria-label={`${protocol.name} profile`}>
      <header>
        <h4 className="text-base font-semibold text-foreground">
          {protocol.name} <span className="font-normal text-muted-foreground">· {protocol.fullName}</span>
        </h4>
        <p className="font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">{protocol.spec}</p>
        <p className="mt-2 text-sm text-foreground">{protocol.summary}</p>
      </header>

      <LaneStrip protocol={protocol} focal={focal} />

      <dl className={cn("divide-y divide-border rounded-lg border", WELL)}>
        {FACT_KEYS.map((key) => {
          const fact = protocol.facts[key];
          return (
            <div key={key} className="flex flex-wrap gap-x-4 gap-y-1 p-3">
              <dt className="w-44 shrink-0 text-xs font-semibold text-foreground">{FACT_LABELS[key]}</dt>
              <dd className="min-w-0 flex-1 basis-56 text-sm text-foreground">
                <div className="flex flex-wrap items-start gap-2">
                  {fact.support ? <SupportBadge support={fact.support} /> : null}
                  <span className="min-w-0 flex-1">{fact.text}</span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">{fact.source}</p>
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="text-sm text-foreground">
        <span className="font-semibold">Typical use</span> <span className="text-xs text-muted-foreground">(engineering practice, not spec text)</span>: {protocol.typicalUse}
      </p>
      {protocol.caveat ? (
        <p className={cn("rounded-lg border p-3 text-sm text-foreground", WELL)}>
          <span className="font-semibold">Note: </span>
          {protocol.caveat}
        </p>
      ) : null}
    </article>
  );
}

function CompareTable() {
  const keys = FACT_KEYS.filter((k) => k !== "channels");
  return (
    <details className={cn("rounded-xl border p-3", READOUT)}>
      <summary className="cursor-pointer text-sm font-semibold text-foreground">Compare all {AMBA_PROTOCOLS.length} protocols side by side</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-xs">
          <caption className="sr-only">Capability comparison of AMBA protocols</caption>
          <thead>
            <tr>
              <th scope="col" className="p-2 text-left font-semibold text-muted-foreground">
                Capability
              </th>
              {AMBA_PROTOCOLS.map((p) => (
                <th key={p.id} scope="col" className="p-2 text-left font-semibold text-foreground">
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keys.map((key) => (
              <tr key={key} className="border-t border-border">
                <th scope="row" className="p-2 text-left font-medium text-foreground">
                  {FACT_LABELS[key]}
                </th>
                {AMBA_PROTOCOLS.map((p) => {
                  const support = p.facts[key].support;
                  return <td key={p.id} className="p-2">{support ? <SupportBadge support={support} compact /> : null}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function capabilityList(items: Capability[]): string {
  return items.map((c) => CAPABILITY_LABELS[c]).join("; ");
}

function FitResults({
  scenario,
  onOpen,
  onReveal,
}: {
  scenario: FitScenario;
  onOpen: (id: AmbaProtocolId) => void;
  onReveal: (revealed: boolean) => void;
}) {
  const best = bestFit(scenario);
  return (
    <div className="space-y-3" aria-live="polite">
      <RevealSignal onReveal={onReveal} />
      <p className="text-sm text-foreground">
        <span className="font-semibold">Why: </span>
        {scenario.why}
      </p>
      <p className="text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">The block needs: </span>
        {capabilityList(scenario.needs)}.
      </p>
      <ul className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]" aria-label="Fit check for each option">
        {scenario.options.map((option) => {
          const protocol = getProtocol(option.protocol);
          const fit = assessFit(option.protocol, scenario);
          const isBest = option.protocol === best;
          return (
            <li
              key={option.protocol}
              className={cn(
                "relative flex min-w-0 flex-col gap-2 rounded-lg border p-3 text-sm",
                isBest ? FIT_BEST : fit.missing.length > 0 ? FIT_LACKS : READOUT,
              )}
            >
              {/* The ring stands 3 px out, clear of the card's emerald rim; the grid spaces the cards 12 px apart, so it keeps a 9 px band. */}
              {isBest ? <FocalRing id="best-fit" className="-inset-[3px] rounded-[11px]" /> : null}
              <p className={cn("font-semibold", isBest ? "text-foreground" : "text-muted-foreground")}>{protocol.name}</p>
              {isBest ? (
                <p className="text-fig-emerald-text">
                  <span aria-hidden>✓ </span>Best fit: has everything the block needs and nothing it would waste.
                </p>
              ) : null}
              {fit.missing.length > 0 ? (
                <p className="text-fig-rose-text">
                  <span aria-hidden>✕ </span>Lacks: {capabilityList(fit.missing)}.
                </p>
              ) : null}
              {!isBest && fit.missing.length === 0 ? (
                <p className="text-muted-foreground">
                  <span aria-hidden>◐ </span>Works, but pays for: {capabilityList(fit.extras)}.
                </p>
              ) : null}
              <button
                type="button"
                onClick={() => onOpen(option.protocol)}
                className="mt-auto inline-flex min-h-10 items-center self-start rounded-lg border border-border/70 px-3 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Show the {protocol.name} profile
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function AmbaFamilyExplorer() {
  const [protocolId, setProtocolId] = useState<AmbaProtocolId>("axi4");
  const [scenarioId, setScenarioId] = useState(FIT_SCENARIOS[0].id);
  const protocol = getProtocol(protocolId);
  const scenario = getFitScenario(scenarioId);
  const best = bestFit(scenario);
  const [revealed, setRevealed] = useState(false);

  const predictionOptions: PredictionOption[] = scenario.options.map((option) => {
    const p = getProtocol(option.protocol);
    return {
      id: option.protocol,
      label: (
        <span>
          <strong>{p.name}</strong>: {p.tagline}
        </span>
      ),
      correct: option.protocol === best,
      feedback: option.feedback,
    };
  });

  return (
    <div data-testid="amba-family-explorer">
      <VisualFrame
        label="AMBA protocol family explorer"
        eyebrow="Mental picture + prediction"
        title="The AMBA family: what each protocol can and cannot do"
        summary="Pick a protocol to see its channels and capabilities, each with the spec section it comes from. Then predict which protocol fits a real block."
        fidelity="model"
        assumptions={AMBA_FAMILY_ASSUMPTIONS}
        className="fig-panel"
      >
        <div className="space-y-3">
          <SegmentedControl
            label="Protocol"
            options={AMBA_PROTOCOLS.map((p) => ({ value: p.id, label: p.name }))}
            value={protocolId}
            onChange={setProtocolId}
          />
          <ProtocolCard protocol={protocol} focal={!revealed} />
          <CompareTable />
        </div>

        <div className="space-y-3 border-t border-border/60 pt-4">
          <div>
            <p className="text-label text-muted-foreground">Transfer</p>
            <h4 className="text-base font-semibold text-foreground">Which protocol fits this block?</h4>
          </div>
          <SegmentedControl
            label="Block"
            options={FIT_SCENARIOS.map((s) => ({ value: s.id, label: s.label }))}
            value={scenarioId}
            onChange={setScenarioId}
          />
          <p className={cn("rounded-lg border p-3 text-sm text-foreground", WELL)}>{scenario.block}</p>
          <PredictionPrompt question="Which protocol fits this block best?" options={predictionOptions} resetKey={scenario.id}>
            <FitResults scenario={scenario} onOpen={setProtocolId} onReveal={setRevealed} />
          </PredictionPrompt>
        </div>
      </VisualFrame>
    </div>
  );
}
