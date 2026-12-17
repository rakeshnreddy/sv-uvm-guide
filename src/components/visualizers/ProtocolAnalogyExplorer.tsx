"use client";

import React, { useState } from "react";

import { PredictionPrompt, type PredictionOption } from "@/components/visual-system/PredictionPrompt";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  CHANNEL_MAP,
  HANDSHAKE_ANALOGY,
  WRITE_ORDERS,
  completedChannels,
  stepsFor,
  type AxiChannel,
  type TransactionKind,
  type WriteOrder,
} from "@/lib/protocol-analogy-model";
import { cn } from "@/lib/utils";

export const ANALOGY_ASSUMPTIONS = [
  "A picture, not a simulation. Each step names the real handshake it stands for, from Arm IHI0022E.",
  "Single-beat transactions (AxLEN = 0): the only W beat carries WLAST and the only R beat carries RLAST.",
  "One transaction at a time. Real AXI masters keep many in flight, tagged with IDs.",
];

// Keep the step and warning symbols in the text colour on emoji-first systems.
const SYMBOL_TEXT = "[font-family:var(--font-plex-sans),'DejaVu_Sans','Segoe_UI_Symbol',sans-serif] [font-variant-emoji:text]";

const LANES: Record<TransactionKind, AxiChannel[]> = { write: ["AW", "W", "B"], read: ["AR", "R"] };

const TABS: { kind: TransactionKind; label: string }[] = [
  { kind: "write", label: "Writing Data (Sending a Package)" },
  { kind: "read", label: "Reading Data (Ordering a Package)" },
];

const WRITE_PREDICTION: PredictionOption[] = [
  {
    id: "must-wait",
    label: "No. The W handshake has to wait until the AW handshake is done.",
    correct: false,
    feedback:
      "This is the misconception the label-then-box story plants. Write data can appear at an interface before its address (IHI0022E §A3.3). A master that holds WVALID low until AWREADY breaks §A3.3.1 and can deadlock against a legal slave that waits for WVALID before raising AWREADY.",
  },
  {
    id: "independent",
    label: "Yes. AW and W are independent channels; W may complete before, with, or after AW.",
    correct: true,
    feedback:
      "Apart from the handshake dependencies, the protocol defines no relationship between the channels, so write data may arrive before its address or in the same cycle (IHI0022E §A3.3). Only the receipt (B) must wait for both.",
  },
  {
    id: "wready-first",
    label: "Only if the slave raises WREADY before the master raises WVALID.",
    correct: false,
    feedback:
      "The master must not wait for WREADY or AWREADY before asserting WVALID (IHI0022E §A3.3.1). The slave may hold WREADY low until it sees AW, but that is the slave's choice and only delays the W handshake.",
  },
  {
    id: "axi3-only",
    label: "Only in AXI3, where WID tells the slave which label the box belongs to.",
    correct: false,
    feedback:
      "W before AW is allowed in AXI4 too. WID existed for write interleaving, which AXI4 removed (IHI0022E §A5.4); it was never what allowed W before AW.",
  },
];

const READ_PREDICTION: PredictionOption[] = [
  {
    id: "prefetch",
    label: "Yes, if the store guesses what you will order and ships early.",
    correct: false,
    feedback:
      "A slave may prefetch internally, but it may assert RVALID for a transaction only after both ARVALID and ARREADY (IHI0022E §A3.3.1). Data cannot be delivered against an order that has not been accepted.",
  },
  {
    id: "after-ar",
    label: "No. RVALID may rise only after the AR handshake has completed.",
    correct: true,
    feedback:
      "Read data must always follow the address it relates to (IHI0022E §A3.3), and the slave must wait for ARVALID and ARREADY before asserting RVALID (§A3.3.1).",
  },
  {
    id: "rready-high",
    label: "Yes, as long as the master is already holding RREADY high.",
    correct: false,
    feedback:
      "RREADY high only says the master can accept data. It does not create a transaction; R still has to follow its AR handshake (IHI0022E §A3.3.1).",
  },
];

const WELL =
  "border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
const QUIET = "bg-[linear-gradient(hsl(var(--foreground)/var(--fig-quiet-top)),hsl(var(--foreground)/var(--fig-quiet-bottom)))]";
const RIM = "shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]";
// The return channel is the question in both directions of the experiment.
// AW and W can be active together, but neither can stand in for B.
const RESPONSE =
  "shadow-[0_0_0_1.5px_hsl(var(--foreground)),inset_0_1px_hsl(var(--fig-obj-highlight)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-4px_hsl(var(--lane)/var(--fig-glow))]";

function Lane({ channel, state }: { channel: AxiChannel; state: "waiting" | "now" | "done" }) {
  const map = CHANNEL_MAP[channel];
  const toSlave = map.direction === "master → slave";
  return (
    <li
      data-fig-focus={!toSlave ? "return-channel" : undefined}
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-lg border bg-card px-2 py-2 text-sm sm:gap-3 sm:px-3",
        !toSlave && "flex-row-reverse",
        state === "waiting" && ["border-dashed border-fig-generic [--lane:var(--muted-foreground)]", QUIET],
        state === "done" &&
          "border-fig-emerald [--lane:var(--fig-emerald)] bg-[linear-gradient(hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))]",
        state === "now" &&
          "border-fig-cyan [--lane:var(--fig-cyan)] bg-[linear-gradient(hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))]",
        toSlave ? RIM : RESPONSE,
      )}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-card font-mono font-semibold text-foreground [font-variant-ligatures:none]">{channel}</span>
      <span className={cn("flex min-w-0 flex-col text-foreground", !toSlave && "text-right")}>
        <span className="font-medium">{map.item}</span>
        <span className="text-xs text-foreground/80">
          <span aria-hidden>{toSlave ? "customer → store" : "store → customer"}</span>
          <span className="sr-only">{map.direction}</span>
        </span>
      </span>
      <span
        className={cn(
          "relative mx-1 min-w-2 flex-1 border-t-2 border-current text-[hsl(var(--lane))] after:absolute after:-right-0.5 after:-top-[5px] after:size-2 after:rotate-45 after:border-r-2 after:border-t-2 after:border-current",
          !toSlave && "rotate-180",
          state === "waiting" && "border-dashed",
          state === "now" && "shadow-[0_0_0_2px_hsl(var(--fig-cyan)/var(--fig-trace))]",
        )}
      />
      <span
        className={cn(
          "max-w-[5.75rem] text-xs font-semibold sm:max-w-none sm:shrink-0",
          SYMBOL_TEXT,
          toSlave && "text-right",
          state === "waiting" ? "text-muted-foreground" : "text-foreground",
        )}
      >
        {state === "done" ? "✓ handshake done" : state === "now" ? "▶ handshake this step" : "○ not yet"}
      </span>
    </li>
  );
}

export function ProtocolAnalogyExplorer() {
  const [kind, setKind] = useState<TransactionKind>("write");
  const [order, setOrder] = useState<WriteOrder>("label-first");
  const [step, setStep] = useState(0);

  const steps = stepsFor(kind, order);
  const total = steps.length;
  const current = step > 0 ? steps[step - 1] : null;
  const before = completedChannels(steps, Math.max(0, step - 1));
  const done = completedChannels(steps, step);

  const chooseKind = (next: TransactionKind) => {
    setKind(next);
    setOrder("label-first");
    setStep(0);
  };
  const chooseOrder = (next: WriteOrder) => {
    setOrder(next);
    setStep(0);
  };

  const laneState = (channel: AxiChannel): "waiting" | "now" | "done" => {
    if (!done.includes(channel)) return "waiting";
    return before.includes(channel) ? "done" : "now";
  };

  return (
    <div data-testid="protocol-analogy-explorer" className="fig-panel !overflow-visible rounded-2xl">
      <VisualFrame
        className="lg:flex lg:min-h-[1142px] lg:flex-col lg:justify-between lg:max-xl:px-4 xl:min-h-[1122px] xl:max-[1440px]:space-y-2 xl:max-[1440px]:p-2"
        label="AXI mail-order analogy"
        eyebrow="Analogy"
        title="The mail-order analogy, mapped to real AXI handshakes"
        summary="Each step shows the everyday picture, the real VALID/READY handshake it stands for, and where the picture stops being true."
        fidelity="illustration"
        assumptions={ANALOGY_ASSUMPTIONS}
      >
        <div role="group" aria-label="Transaction type" className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.kind}
              type="button"
              aria-pressed={kind === tab.kind}
              onClick={() => chooseKind(tab.kind)}
              className={cn(
                "min-h-10 flex-1 basis-56 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                kind === tab.kind ? "border-primary bg-primary/10 text-foreground" : "border-border/70 text-muted-foreground hover:bg-muted",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {kind === "write" ? (
          <PredictionPrompt
            question="The store has not accepted the shipping label (AW) yet. May the box (W) be handed over first?"
            options={WRITE_PREDICTION}
            resetKey="write"
          >
            <div className="space-y-2">
              <p className="text-sm text-foreground">Try each order. All three are legal AXI; the receipt (B) still comes last.</p>
              <SegmentedControl label="Write order" options={WRITE_ORDERS} value={order} onChange={chooseOrder} />
            </div>
          </PredictionPrompt>
        ) : (
          <PredictionPrompt
            question="Can the store ship the box (R) before it has accepted your order form (AR)?"
            options={READ_PREDICTION}
            resetKey="read"
          />
        )}

        <div className={cn("rounded-xl border p-3 xl:max-[1440px]:py-2", WELL)}>
          <div className="mb-2 flex flex-wrap justify-between gap-2 text-xs font-semibold text-muted-foreground">
            <span>Master (customer)</span>
            <span>Slave (store)</span>
          </div>
          <ol className="space-y-2" aria-label={kind === "write" ? "Write channels" : "Read channels"}>
            {LANES[kind].map((channel) => (
              <Lane key={channel} channel={channel} state={laneState(channel)} />
            ))}
          </ol>
        </div>

        <div className={cn("space-y-3 rounded-xl border border-border bg-card p-3 sm:p-4 xl:max-[1440px]:py-2", QUIET, RIM)} aria-live="polite">
          {current ? (
            <>
              <p className="text-[15px] text-foreground">
                <span className="font-semibold">In the analogy: </span>
                {current.analogy}
              </p>
              <p className="text-sm text-foreground">
                <span className="font-semibold">Real AXI: </span>
                {current.real}
              </p>
              <p className="rounded-lg border border-border border-l-2 border-l-foreground bg-card p-2 text-sm text-foreground">
                <span className="font-semibold">
                  <span className={SYMBOL_TEXT} aria-hidden>⚠ </span>Where the analogy breaks:{" "}
                </span>
                {current.breaksDown}
              </p>
              <p className="font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">{current.source}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {kind === "write"
                ? `Order shown: ${WRITE_ORDERS.find((o) => o.value === order)?.label}. Press Next Step to complete the first handshake.`
                : "Press Next Step to complete the first handshake."}
            </p>
          )}
        </div>

        <div className={cn("flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 xl:max-[1440px]:py-2", WELL)}>
          <p className="text-sm font-semibold text-foreground" aria-live="polite">
            Step {step} of {total}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStep(0)}
              className="min-h-10 rounded-lg border border-border/70 px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="min-h-10 rounded-lg border border-border/70 px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(total, s + 1))}
              disabled={step >= total}
              className="min-h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Step
            </button>
          </div>
        </div>

        <aside className="rounded-xl border border-border bg-card p-3 text-sm text-foreground xl:max-[1440px]:py-2" aria-label="VALID and READY in the analogy">
          <p>
            <span className="font-semibold">VALID and READY: </span>
            {HANDSHAKE_ANALOGY.analogy}
          </p>
          <p className="mt-2">
            <span className="font-semibold">
              <span className={SYMBOL_TEXT} aria-hidden>⚠ </span>Where it breaks:{" "}
            </span>
            {HANDSHAKE_ANALOGY.breaksDown}
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">{HANDSHAKE_ANALOGY.source}</p>
        </aside>
      </VisualFrame>
    </div>
  );
}
