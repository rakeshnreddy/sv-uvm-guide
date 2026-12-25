"use client";

import React, { useMemo } from "react";

import { CodeTrace } from "@/components/visual-system/CodeTrace";
import { FidelityBadge } from "@/components/visual-system/FidelityBadge";
import { PredictionPrompt } from "@/components/visual-system/PredictionPrompt";
import { ValueChip } from "@/components/visual-system/ValueChip";
import { exploreOrderings, simulateTimeSlot, type RegionId } from "@/lib/sv-scheduler-model";
import { testbenchDriveScenario } from "@/lib/sv-scheduler-scenarios";
import { cn } from "@/lib/utils";

import { RegionStrip, type RegionMark } from "./scheduler/RegionStrip";
import { codeLinesFor } from "./scheduler/scheduler-view-helpers";
import { SCHEDULER_MODEL_ASSUMPTIONS } from "./TimeSlotTraceVisualizer";

const styles = [
  { id: "blocking" as const, title: "din = 7", note: "Writes in Active, the same region where the DUT flop reads din." },
  { id: "nba" as const, title: "din <= 7", note: "Reads in Active, write lands in NBA — after every flop has read." },
  { id: "clocking" as const, title: "cb.din <= 7", note: "The driver waits on @(cb), which triggers in Observed — after the flop's NBA update. Its write lands in Re-NBA; cb.q still returns the Preponed sample." },
];

// Figure look (DESIGN.md section 14): quiet glass around the comparison, lit objects inside it, one focal part.
// The focal part is the card that races (din = 7): both lessons lead with it ("din = 7 is a race"). It is a lit rose
// object at full strength (rose means error), raised (shadow offset 7) and glowing; the deterministic cards rest
// as emerald objects (a match) at 40% of their body, flat (shadow offset 3). Paint only: no box changes size.
const cardLook = {
  race:
    "border-fig-rose ring-1 ring-fig-rose bg-[linear-gradient(180deg,hsl(var(--fig-rose-body)/var(--fig-obj-top)),hsl(var(--fig-rose-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_0_hsl(var(--fig-obj-highlight)),0_7px_16px_-6px_hsl(var(--fig-obj-shadow)),0_0_18px_-4px_hsl(var(--fig-rose)/var(--fig-glow))]",
  deterministic:
    "border-fig-emerald bg-[linear-gradient(180deg,hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-emerald-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_0_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]",
} as const;
/** The verdict chip: a solid chip in the card's state hue; the race chip is at full strength. */
const verdictChip = {
  race: "bg-[hsl(var(--fig-rose-body)/var(--fig-obj-top))] text-fig-rose-text shadow-[inset_0_0_0_1px_hsl(var(--fig-rose)),0_0_10px_-2px_hsl(var(--fig-rose)/var(--fig-glow))]",
  deterministic: "bg-[hsl(var(--fig-emerald-body)/calc(var(--fig-obj-top)*0.6))] text-fig-emerald-text shadow-[inset_0_0_0_1px_hsl(var(--fig-emerald)/0.6)]",
} as const;
/**
 * The strip of scheduler regions sits lower than the card (a well), drawn with shadows so nothing grows. It is opaque
 * (the card colour under the well tint), so the rose or emerald of its card does not show behind the strip. The 4 px at
 * each side keep the rail and its end names off the well's edge; no vertical padding, so the height is unchanged.
 */
const well = "rounded-lg bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] px-1 shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/** The code stays the dark code screen in both themes, set into the card with an inset shadow. */
const codeScreen = "shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow)),0_2px_6px_-4px_hsl(var(--fig-obj-shadow))]";
/**
 * The readout of values: neutral glass on the card base, so the value chips keep their contrast on the lit rose card.
 * Negative margins cancel the padding, so the block keeps its size and place.
 */
const readout =
  "-mx-2 -my-1.5 rounded-lg px-2 py-1.5 bg-[hsl(var(--card)/0.85)] shadow-[inset_0_0_0_1px_hsl(var(--glass-border)),inset_0_1px_0_hsl(var(--fig-obj-highlight))]";
/** A captured value other than the pre-edge din (the 7 a race lets in one cycle early): an error ring on its chip. */
const earlyValue = "ring-2 ring-fig-rose ring-offset-1 ring-offset-transparent";

function analyse(style: (typeof styles)[number]["id"]) {
  const scenario = testbenchDriveScenario(style);
  const exploration = exploreOrderings(scenario);
  const run = simulateTimeSlot(scenario, [0]);
  const readStep = run.trace.find((s) => s.stmtId === "dut1");
  const writeStep = run.trace.find((s) => s.changed.includes("din"));
  const marks: RegionMark[] = [];
  if (readStep) marks.push({ region: readStep.region, kind: "read", label: "q<=din" });
  if (writeStep) marks.push({ region: (writeStep.sourceRegion ?? writeStep.region) as RegionId, kind: "write", label: "din" });
  return { scenario, exploration, marks, lines: codeLinesFor(scenario) };
}

/**
 * Three ways a testbench can drive a DUT input on the clock edge, each run
 * through every legal process order by the scheduler model.
 */
export default function TestbenchDriveComparison() {
  const results = useMemo(() => styles.map((s) => ({ ...s, ...analyse(s.id) })), []);

  return (
    <section aria-label="Testbench drive comparison" className="glass-liquid fig-panel not-prose my-8 space-y-4 p-3 sm:p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <p className="text-label text-muted-foreground">Compare</p>
          <h3 className="text-lg font-semibold text-foreground">Three ways to drive a DUT input at the clock edge</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Before the edge, <code className="font-mono">din = 3</code> and <code className="font-mono">q = 1</code>. On the edge the DUT runs{" "}
            <code className="font-mono">q &lt;= din</code> while the testbench drives 7 and reads <code className="font-mono">q</code> into{" "}
            <code className="font-mono">seen</code>.
          </p>
        </div>
        <FidelityBadge fidelity="model" assumptions={SCHEDULER_MODEL_ASSUMPTIONS} />
      </header>

      <PredictionPrompt
        question="Which driving styles make the flop capture 3 (the pre-edge value) in every legal process order?"
        options={[
          {
            id: "cb-only",
            label: "Only the clocking block",
            correct: false,
            feedback: "A plain <= from the testbench also works: its write lands in NBA, after the DUT has already read din in Active. Clocking blocks add more (Preponed sampling for monitors, skew control, one place to define timing).",
          },
          {
            id: "nba-cb",
            label: (
              <>
                <code className="font-mono [font-variant-ligatures:none]">&lt;=</code> and the clocking block
              </>
            ),
            correct: true,
            feedback: "Both defer the write past the Active region where the DUT reads din, so no order can let the flop see 7 early.",
          },
          {
            id: "all",
            label: "All three",
            correct: false,
            feedback: "din = 7 writes in Active, the same region where the flop reads din. If the testbench happens to run first, the flop captures 7 — a race.",
          },
          {
            id: "blocking",
            label: (
              <>
                Only <code className="font-mono">din = 7</code>
              </>
            ),
            correct: false,
            feedback: "Blocking writes are the problem, not the fix: they become visible immediately to any process that runs later in the same region.",
          },
        ]}
      >
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]">
          {results.map((r) => {
            const qValues = r.exploration.outcomes.map((o) => o.finalValues.q);
            const seenValues = Array.from(new Set(r.exploration.outcomes.map((o) => o.finalValues.seen)));
            return (
              <article
                key={r.id}
                data-fig-focus={r.exploration.deterministic ? undefined : "race"}
                className={cn("flex flex-col gap-3 rounded-xl border p-3", r.exploration.deterministic ? cardLook.deterministic : cardLook.race)}
              >
                <header className="flex items-center justify-between gap-2">
                  <h4 className="font-mono text-sm font-semibold text-foreground [font-variant-ligatures:none]">{r.title}</h4>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-bold",
                      r.exploration.deterministic ? verdictChip.deterministic : verdictChip.race,
                    )}
                  >
                    {r.exploration.deterministic ? "✓ deterministic" : "⚠ race"}
                  </span>
                </header>
                <CodeTrace label={`${r.title} bench`} lines={r.lines} contextKeys={["tb1", "dut1"]} className={cn("text-[12px]", codeScreen)} />
                <RegionStrip marks={r.marks} className={well} />
                <div className={cn("text-sm", readout)}>
                  <p className="text-label text-muted-foreground">Flop captures</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {qValues.map((v, i) => (
                      <ValueChip key={i} name="q" value={v} className={v !== r.scenario.initial.din ? earlyValue : undefined} />
                    ))}
                  </div>
                  <p className="mt-2 text-label text-muted-foreground">Testbench read of q</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {seenValues.map((v, i) => (
                      <ValueChip key={i} name="seen" value={v} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{r.note}</p>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Notice the testbench read: with plain <code className="font-mono">q</code> it reads in Active before the DUT's NBA update, so it sees the{" "}
          <em>old</em> q — deterministic here only because the DUT uses <code className="font-mono">&lt;=</code>. Through{" "}
          <code className="font-mono">cb.q</code> it reads the Preponed sample, which stays correct even if the design were written with blocking assignments.
        </p>
      </PredictionPrompt>
    </section>
  );
}
