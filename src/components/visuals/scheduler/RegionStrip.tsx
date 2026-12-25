import React from "react";

import { REGION_LABELS, REGION_ORDER, type RegionId } from "@/lib/sv-scheduler-model";
import { cn } from "@/lib/utils";

const SHORT: Record<RegionId, string> = {
  preponed: "Prep",
  active: "Act",
  inactive: "Inact",
  nba: "NBA",
  observed: "Obs",
  reactive: "React",
  reInactive: "ReIn",
  reNba: "ReNBA",
  postponed: "Post",
};

export interface RegionMark {
  region: RegionId;
  kind: "read" | "write";
  label: string;
}

// Figure look (DESIGN.md section 14). The slot is a rail of nine segments, one per region, left to right. A mark
// stands on its region's segment: the DUT read (▼) in violet (design), the testbench write (◆) in amber (testbench),
// each with its label above the rail; the segment under a mark is lit in the same hue. Where a read and a write share a
// region the state wins (rose, error): the segment glows and a rose box holds both marks, which take the foreground
// colour there (their glyphs and labels tell them apart); the region's name, the cause of the race, takes the error text
// hue. That region is the strip's one point. Region names sit under the rail in two staggered rows, so a five-letter name never meets its neighbour
// in a column 25 px wide. Preponed and Postponed keep their dashed outline. Every paint is a pseudo-element, a
// transform or a token colour: no word moves out of its list item and the strip keeps its height (64 px, 90 px with
// two marks in one region).
const SEGMENT = "before:absolute before:inset-x-0 before:bottom-[25px] before:h-1.5 before:rounded-[3px]";
const segmentLook = {
  plain:
    "before:bg-[linear-gradient(180deg,hsl(var(--muted-foreground)/0.2),hsl(var(--muted-foreground)/0.34))] before:shadow-[inset_0_0_0_1px_hsl(var(--muted-foreground)/0.4)]",
  sampling: "before:border before:border-dashed before:border-fig-generic",
  read: "before:bg-fig-violet before:shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]",
  write: "before:bg-fig-amber before:shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]",
  collide:
    "before:bg-fig-rose before:shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_2px_5px_0_hsl(var(--fig-rose)/var(--fig-glow))]",
} as const;
/** The box that holds a read and a write in one region: the rose soft fill with a rose outline, above the rail. */
const COLLIDE_BOX =
  "after:absolute after:-inset-x-2.5 after:top-0 after:bottom-[32px] after:-z-10 after:rounded-md after:border after:border-fig-rose after:bg-fig-rose-fill after:shadow-[inset_0_1px_hsl(var(--fig-obj-highlight))]";
const markInk = { read: "text-fig-violet-text", write: "text-fig-amber-text", collide: "text-foreground" } as const;

/**
 * Horizontal ladder in miniature: where a read (▼) and a write (◆) land
 * within one time slot. Same-region read and write means order decides.
 */
export function RegionStrip({ marks, className }: { marks: RegionMark[]; className?: string }) {
  return (
    <div data-figure-part="RegionStrip" className={cn("w-full", className)}>
      <ol className="grid grid-cols-9 gap-0.5" aria-label="Where reads and writes land in the time slot">
        {REGION_ORDER.map((region, index) => {
          const here = marks.filter((m) => m.region === region);
          const read = here.some((m) => m.kind === "read");
          const write = here.some((m) => m.kind === "write");
          const collide = read && write;
          const sampling = region === "preponed" || region === "postponed";
          const segment = collide ? "collide" : read ? "read" : write ? "write" : sampling ? "sampling" : "plain";
          return (
            <li
              key={region}
              className={cn(
                "relative isolate flex min-h-[64px] flex-col items-center justify-end px-0.5 pb-3 pt-1 text-center",
                SEGMENT,
                segmentLook[segment],
                collide && COLLIDE_BOX,
              )}
              aria-label={`${REGION_LABELS[region]}${here.length ? `: ${here.map((m) => `${m.kind} ${m.label}`).join(", ")}` : ""}${collide ? " — read and write in the same region" : ""}`}
            >
              <span
                className={cn(
                  "order-last mt-[10px] whitespace-nowrap text-label leading-3",
                  index % 2 === 0 && "translate-y-3",
                  collide ? "font-semibold text-fig-rose-text" : here.length ? "font-semibold text-foreground" : "text-muted-foreground",
                )}
                aria-hidden
              >
                {SHORT[region]}
              </span>
              {here.map((m) => (
                <span
                  key={`${m.kind}-${m.label}`}
                  aria-hidden
                  className={cn(
                    "mt-0.5 whitespace-nowrap text-xs font-semibold leading-3 [font-variant-ligatures:none]",
                    markInk[collide ? "collide" : m.kind],
                  )}
                >
                  {m.kind === "read" ? "▼" : "◆"}
                  <br />
                  {m.label}
                </span>
              ))}
            </li>
          );
        })}
      </ol>
      <p className="mt-1 text-xs text-muted-foreground">▼ DUT reads din · ◆ testbench write of din lands</p>
    </div>
  );
}
