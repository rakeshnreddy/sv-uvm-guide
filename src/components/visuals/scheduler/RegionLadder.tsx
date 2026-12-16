"use client";

import React, { useId } from "react";

import { FigureDepthDefs, ObjectGlow, ObjectShadow, depthFill, glowFilter, rimStroke, shadowFilter } from "@/components/visual-system/figure-depth";
import { REGION_LABELS, REGION_ORDER, type RegionId } from "@/lib/sv-scheduler-model";
import { cn } from "@/lib/utils";

import { regionGuideById, type RegionGuideEntry } from "./region-guide";

interface RegionLadderProps {
  /** Region whose events are executing now. */
  currentRegion?: RegionId;
  /** Region the executing event was originally scheduled in. */
  sourceRegion?: RegionId;
  /** Queued events per region (shown as badges). */
  counts?: Partial<Record<RegionId, number>>;
  selectedRegion?: RegionId;
  onSelectRegion?: (region: RegionId) => void;
  title?: string;
  className?: string;
}

/*
 * The box is the base drawing's box (368 × 450 user units, the same classes on the <svg>), so the ladder is as tall
 * as before at every width and the reserved heights of the four interactives that embed it hold. Inside the box the
 * text is set for a phone: the <svg> never draws narrower than its 300 px floor (min-w-[300px], scale 0.815), and
 * at that scale 13.75 units is 11.2 px and 14 units 11.4 px. TimeSlotTraceVisualizer draws it at the floor at 390 px.
 */
const WIDTH = 368;
const HEIGHT = 450;
const TOP = 6;
const RUNG_H = 38;
const GAP = 7;
const SET_GAP = 18;
const X0 = 72;
const RUNG_W = 288;
const TEXT_X = X0 + 20;
const END_X = X0 + RUNG_W - 8;
const NAME_Y = 15.5;
const TAG_Y = 31.5;
/** Where the loop arrows stop: clear of a rung's selection ring (3 units outside it). */
const ARROW_X = X0 - 7;
/** The rails of the loops: the outer one beside its label, the inner ones beside theirs. */
const OUTER_RAIL = 21.5;
const INNER_RAIL = 56;

type Layout = { id: RegionId; y: number };

function layoutRungs(): Layout[] {
  const rungs: Layout[] = [];
  let y = TOP;
  REGION_ORDER.forEach((id) => {
    if (id === "active" || id === "reactive" || id === "postponed") y += SET_GAP - GAP;
    rungs.push({ id, y });
    y += RUNG_H + GAP;
  });
  return rungs;
}

const rungs = layoutRungs();
const yOf = (id: RegionId) => rungs.find((r) => r.id === id)?.y ?? 0;

type Family = RegionGuideEntry["family"];

/**
 * Each family keeps the hue it had (and the hue F3B's own ladder figure gives it): the active region set cyan,
 * Observed the info blue, the reactive region set violet, the read-only regions a dashed slate outline on a well.
 * Executing now is the active state, so the current rung is cyan whatever its family.
 */
const familyPaint: Record<Family, { outline: string; hue: "cyan" | "violet" | "info" | null; dash?: string }> = {
  readOnly: { outline: "stroke-fig-slate", hue: null, dash: "5 4" },
  activeSet: { outline: "stroke-fig-cyan", hue: "cyan" },
  observed: { outline: "stroke-info", hue: "info" },
  reactiveSet: { outline: "stroke-fig-violet", hue: "violet" },
};

const arrowInk = { cyan: "stroke-fig-cyan", violet: "stroke-fig-violet", neutral: "stroke-foreground/75" } as const;

/** A loop drawn as a bracket: from (end, from) left to the rail, up the rail, and right to (end, to), where its arrow is. */
function bracket(rail: number, from: number, to: number, end: number, r: number) {
  return `M${end},${from} H${rail + r} A${r},${r} 0 0 1 ${rail},${from - r} V${to + r} A${r},${r} 0 0 1 ${rail + r},${to} H${end}`;
}

/**
 * The time-slot "ladder": one simulation time, nine regions, two loops.
 * The first loop drains the active region set and then Observed (§4.5);
 * Observed itself belongs to neither region set (§4.4.1).
 * Visual anchor for every scheduling lesson. Solid rungs iterate; dashed
 * rungs are read-only. Dashed arrows are execution order (causal), per the
 * shared visual language.
 *
 * Figure look (DESIGN.md section 14): the rungs are lit objects in their family's hue at rest (40%); the rung
 * executing now is the one at full strength, raised, with a cyan glow; a selected rung is raised at full strength
 * in its own hue and carries the neutral selection ring. The read-only rungs sit in wells. The embedding
 * interactive owns the panel, the well around the ladder and the focal declaration.
 */
export function RegionLadder({ currentRegion, sourceRegion, counts = {}, selectedRegion, onSelectRegion, title = "One time slot", className }: RegionLadderProps) {
  const id = `ladder-${useId().replace(/:/g, "")}`;
  const activeTop = yOf("active");
  const activeBottom = yOf("observed") + RUNG_H;
  const reactiveTop = yOf("reactive");
  const reactiveBottom = yOf("reNba") + RUNG_H;
  const activeMid = (activeTop + activeBottom) / 2;
  const reactiveMid = (reactiveTop + reactiveBottom) / 2;
  const outerMid = (activeBottom + reactiveTop) / 2;
  const interactive = Boolean(onSelectRegion);

  const look = (regionId: RegionId) => {
    const family = regionGuideById[regionId].family;
    const paint = familyPaint[family];
    const isCurrent = currentRegion === regionId;
    const isSelected = selectedRegion === regionId;
    const raised = isCurrent || isSelected;
    // The body: a well for a read-only rung at rest, else an object (the opaque card base, then the gradient).
    const well = paint.hue === null && !raised;
    const fill = isCurrent
      ? depthFill(id, "cyan")
      : paint.hue === null
        ? isSelected
          ? depthFill(id, "tier")
          : undefined
        : isSelected
          ? `url(#${id}-${paint.hue === "info" ? "obj-info" : `obj-${paint.hue}`})`
          : paint.hue === "info"
            ? `url(#${id}-rest-info)`
            : depthFill(id, paint.hue, "rest");
    return { family, paint, isCurrent, isSelected, raised, well, fill, outline: isCurrent ? "stroke-fig-cyan" : paint.outline };
  };

  return (
    <svg
      data-figure-part="RegionLadder"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn("block h-auto w-full min-w-[300px] max-w-[420px]", className)}
      role="group"
      aria-label={`${title}: scheduler regions in order. ${currentRegion ? `Executing ${REGION_LABELS[currentRegion]}.` : ""}`}
    >
      <defs>
        <FigureDepthDefs id={id} hues={["cyan", "violet", "tier"]} width={WIDTH} height={HEIGHT} />
        {/*
          Observed's body in the info hue. Info has no deep body token: in dark mode it is a light sky, so at the object
          strengths it would be the brightest rung and put light text on a light fill. On screen in dark mode it is
          taken at 30% of those strengths, which brings it to the depth of the cyan and violet bodies; light mode and
          print use the strengths as they are.
        */}
        <linearGradient id={`${id}-obj-info`} x1="0" y1="0" x2="0" y2="1" className="text-info">
          <stop offset="0" stopColor="currentColor" className="[stop-opacity:var(--fig-obj-top)] dark:[stop-opacity:calc(var(--fig-obj-top)*0.3)]" />
          <stop offset="1" stopColor="currentColor" className="[stop-opacity:var(--fig-obj-bottom)] dark:[stop-opacity:calc(var(--fig-obj-bottom)*0.3)]" />
        </linearGradient>
        <linearGradient id={`${id}-rest-info`} x1="0" y1="0" x2="0" y2="1" className="text-info">
          <stop offset="0" stopColor="currentColor" className="[stop-opacity:calc(var(--fig-obj-top)*0.4)] dark:[stop-opacity:calc(var(--fig-obj-top)*0.12)]" />
          <stop offset="1" stopColor="currentColor" className="[stop-opacity:calc(var(--fig-obj-bottom)*0.4)] dark:[stop-opacity:calc(var(--fig-obj-bottom)*0.12)]" />
        </linearGradient>
        {(Object.keys(arrowInk) as (keyof typeof arrowInk)[]).map((hue) => (
          <marker key={hue} id={`${id}-arrow-${hue}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M1,1 L9,5 L1,9" fill="none" className={arrowInk[hue]} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        ))}
      </defs>

      {/* Depth: one blurred pass for every shadow and one for the glow of the rung executing now. */}
      <g className="fig-fx fig-fx-blur" filter={shadowFilter(id)}>
        {rungs.map(({ id: regionId, y }) => {
          const l = look(regionId);
          return l.well ? null : <ObjectShadow key={regionId} x={X0} y={y} w={RUNG_W} h={RUNG_H} rx={9} rise={l.raised ? 7 : 3} />;
        })}
      </g>
      {currentRegion ? (
        <g className="fig-fx fig-fx-blur" filter={glowFilter(id)}>
          <ObjectGlow hue="cyan" x={X0} y={yOf(currentRegion)} w={RUNG_W} h={RUNG_H} rx={9} />
        </g>
      ) : null}

      {/* Active-set loop */}
      <path
        d={bracket(INNER_RAIL, activeBottom - 12, activeTop + 14, ARROW_X, 4)}
        fill="none"
        className="stroke-fig-cyan"
        strokeWidth={1.5}
        strokeDasharray="6 4"
        markerEnd={`url(#${id}-arrow-cyan)`}
      />
      <text x={INNER_RAIL - 13} y={activeMid - 7.5} textAnchor="middle" className="fill-fig-cyan-text text-[13.75px] font-semibold" transform={`rotate(-90 ${INNER_RAIL - 13} ${activeMid})`}>
        <tspan x={INNER_RAIL - 13}>active set + </tspan>
        <tspan x={INNER_RAIL - 13} dy={15}>Observed · loop</tspan>
      </text>

      {/* Reactive-set loop */}
      <path
        d={bracket(INNER_RAIL, reactiveBottom - 12, reactiveTop + 14, ARROW_X, 4)}
        fill="none"
        className="stroke-fig-violet"
        strokeWidth={1.5}
        strokeDasharray="6 4"
        markerEnd={`url(#${id}-arrow-violet)`}
      />
      <text x={INNER_RAIL - 13} y={reactiveMid - 7.5} textAnchor="middle" className="fill-fig-violet-text text-[13.75px] font-semibold" transform={`rotate(-90 ${INNER_RAIL - 13} ${reactiveMid})`}>
        <tspan x={INNER_RAIL - 13}>reactive set · </tspan>
        <tspan x={INNER_RAIL - 13} dy={15}>repeat</tspan>
      </text>

      {/* Outer loop: reactive writes can restart the active set */}
      <path
        d={bracket(OUTER_RAIL, reactiveBottom - 5, activeTop + 5, ARROW_X, 6)}
        fill="none"
        className="stroke-foreground/75"
        strokeWidth={1.2}
        strokeDasharray="3 4"
        markerEnd={`url(#${id}-arrow-neutral)`}
      />
      <text x={14} y={outerMid} className="fill-foreground/80 text-[13.75px]" transform={`rotate(-90 14 ${outerMid})`} textAnchor="middle">
        new design events → Active
      </text>

      {rungs.map(({ id: regionId, y }) => {
        const guide = regionGuideById[regionId];
        const l = look(regionId);
        const isCurrent = l.isCurrent;
        const isSource = sourceRegion === regionId && sourceRegion !== currentRegion;
        const isSelected = l.isSelected;
        const count = counts[regionId] ?? 0;
        const rx = l.paint.hue === null ? 4 : 9;
        return (
          <g
            key={regionId}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-pressed={interactive ? isSelected : undefined}
            aria-label={`${REGION_LABELS[regionId]}: ${guide.tag}${count ? `, ${count} queued` : ""}${isCurrent ? ", executing now" : ""}${isSource ? ", events came from here" : ""}`}
            onClick={interactive ? () => onSelectRegion?.(regionId) : undefined}
            onKeyDown={
              interactive
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectRegion?.(regionId);
                    }
                  }
                : undefined
            }
            className={cn(interactive && "cursor-pointer focus:outline-none [&:focus-visible>[data-fig-indicator]]:stroke-ring")}
          >
            {interactive ? (
              // The selection ring (the kit's neutral ring, DESIGN.md section 13): the foreground colour 3 units outside
              // the rung, so it is never taken for the active cyan; keyboard focus draws it in the focus colour.
              <rect
                data-fig-indicator=""
                x={X0 - 3}
                y={y - 3}
                width={RUNG_W + 6}
                height={RUNG_H + 6}
                rx={rx + 3}
                fill="none"
                stroke={isSelected ? undefined : "none"}
                className={cn("pointer-events-none", isSelected && "stroke-foreground")}
                strokeWidth={1.75}
              />
            ) : null}
            {l.well ? null : <rect x={X0} y={y} width={RUNG_W} height={RUNG_H} rx={rx} className="fig-fx fill-card" stroke="none" />}
            <rect
              x={X0}
              y={y}
              width={RUNG_W}
              height={RUNG_H}
              rx={rx}
              fill={l.fill}
              className={cn(l.outline, l.well && "fig-well")}
              strokeWidth={l.raised ? 2.5 : 1.5}
              strokeDasharray={l.paint.dash}
            />
            {l.well ? null : (
              <rect
                x={X0 + 1.25}
                y={y + 1.25}
                width={RUNG_W - 2.5}
                height={RUNG_H - 2.5}
                rx={rx - 1.25}
                fill="none"
                stroke={rimStroke(id)}
                strokeWidth={1}
                className="fig-fx pointer-events-none"
              />
            )}
            {isCurrent ? (
              <text x={X0 + 7} y={y + NAME_Y} className="fill-fig-cyan-text text-[12px] font-bold">
                ▶
              </text>
            ) : null}
            <text x={TEXT_X} y={y + NAME_Y} className="fill-foreground text-[14px] font-semibold">
              {REGION_LABELS[regionId]}
            </text>
            <text x={TEXT_X} y={y + TAG_Y} className="fill-foreground/80 text-[13.75px]">
              {guide.tag}
            </text>
            {isSource ? (
              <text x={END_X} y={y + NAME_Y} textAnchor="end" className="fill-fig-amber-text text-[13.75px] font-semibold">
                ↺ came from here
              </text>
            ) : null}
            {count > 0 ? (
              <g>
                <rect x={END_X - 76} y={y + 20.5} width={76} height={15} rx={7.5} className="fill-card" stroke="none" />
                <rect x={END_X - 76} y={y + 20.5} width={76} height={15} rx={7.5} fill="none" className="fig-fx stroke-foreground/30" strokeWidth={1} />
                <text x={END_X - 38} y={y + TAG_Y} textAnchor="middle" className="fill-foreground font-mono text-[13.75px]">
                  {count} queued
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
