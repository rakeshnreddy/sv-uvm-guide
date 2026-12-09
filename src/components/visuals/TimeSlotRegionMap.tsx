"use client";

import React, { useState } from "react";

import { REGION_LABELS, type RegionId } from "@/lib/sv-scheduler-model";
import { FidelityBadge } from "@/components/visual-system/FidelityBadge";

import { RegionLadder } from "./scheduler/RegionLadder";
import { regionGuideById } from "./scheduler/region-guide";

// Figure look (DESIGN.md section 14): quiet glass around the map, one lit object inside it, the region card.
/**
 * A tray that sits lower than the parts around it, with no border of its own (the ladder's): its edge is an inset
 * hairline. Drawn with shadows, so no box grows.
 */
const wellRing = "bg-[hsl(var(--fig-well))] shadow-[inset_0_0_0_1px_hsl(var(--glass-border)),inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]";
/**
 * The focal part: the card for the selected rung, the one every lesson's words send the learner to ("select a rung,
 * then read its card"). A lit cyan object (cyan means active: the selected rung), raised (shadow offset 7) and glowing.
 */
const focalCard =
  "border-fig-cyan bg-[linear-gradient(180deg,hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] shadow-[inset_0_1px_0_hsl(var(--fig-obj-highlight)),0_7px_14px_-5px_hsl(var(--fig-obj-shadow)),0_0_14px_-3px_hsl(var(--fig-cyan)/calc(var(--fig-glow)*0.6))]";

/**
 * The mental picture for scheduling: a ladder of regions inside one
 * simulation time. Select a rung to see what lives there and where it
 * matters in a testbench.
 */
export default function TimeSlotRegionMap() {
  const [selected, setSelected] = useState<RegionId>("active");
  const guide = regionGuideById[selected];

  return (
    <section aria-label="Time slot region map" className="glass-liquid fig-panel not-prose my-8 p-3 sm:p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-label text-muted-foreground">Mental picture</p>
          <h3 className="text-lg font-semibold text-foreground">A time slot is a ladder, not an instant</h3>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Simulation time stands still while the scheduler climbs down these regions — looping back up whenever new events appear. Select a rung.
          </p>
        </div>
        <FidelityBadge
          fidelity="illustration"
          assumptions={[
            "Shows the IEEE 1800 Clause 4 regions that user code can reach. PLI-only regions (Pre-Active, Pre-NBA, Post-NBA, Pre-Observed, Post-Observed, Pre-Re-NBA, Post-Re-NBA, Pre-Postponed) are omitted.",
            "Region order is normative; which process runs first inside one region is not.",
          ]}
        />
      </div>
      <div className="grid items-start gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]">
        <div className={`overflow-x-auto rounded-xl ${wellRing}`}>
          <RegionLadder selectedRegion={selected} onSelectRegion={setSelected} className="mx-auto" />
        </div>
        <div aria-live="polite" data-fig-focus="region-card" className={`rounded-xl border p-4 ${focalCard}`}>
          <p className="text-label text-muted-foreground">
            {guide.family === "readOnly" ? "Read-only region" : guide.family === "activeSet" ? "Active region set" : guide.family === "observed" ? "Iterative region · drained with the active set (§4.5)" : "Reactive region set"}
          </p>
          <h4 className="mt-1 text-xl font-semibold text-foreground">{REGION_LABELS[selected]}</h4>
          <p className="mt-2 text-sm leading-relaxed text-foreground/90">{guide.holds}</p>
          <pre
            tabIndex={0}
            role="region"
            aria-label={`Example: ${REGION_LABELS[selected]}`}
            className="mt-3 overflow-x-auto rounded-lg border border-code-border bg-code-surface p-3 font-mono text-code text-code-foreground [font-variant-ligatures:none] shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <code>{guide.example}</code>
          </pre>
          <p className="mt-3 text-sm text-muted-foreground">
            <strong className="text-fig-amber-text">In a testbench: </strong>
            {guide.inTestbench}
          </p>
        </div>
      </div>
    </section>
  );
}
