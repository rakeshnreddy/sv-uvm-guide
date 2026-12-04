"use client";

import Link from "next/link";
import React, { useSyncExternalStore } from "react";

import { nextLessonLine, type CoreNextLesson, type NextLessonLine as NextLessonLineData } from "@/lib/curriculum/next-lesson-line";
import {
  readSelectedRoute,
  routeAnchor,
  subscribeSelectedRoute,
  type RouteId,
  type RouteNextOption,
} from "@/lib/learning-route-state";
import { CURRICULUM_HREF } from "@/lib/site-links";

/** The server render has no chosen route, so it names the core path's next lesson and hydration matches. */
const serverRoute = (): RouteId | null => null;

export interface NextLessonLineProps {
  /** The core path's next lesson, or null after the last one. */
  core: CoreNextLesson | null;
  /** The lesson's track: after the last core lesson the line says "core path", else "curriculum". */
  track: "core" | "elective";
  /** From routeNextOptions(): where each route that takes this lesson goes next. */
  routes: readonly RouteNextOption[];
  className?: string;
}

function CoreLink({ core }: { core: CoreNextLesson }) {
  return (
    <>
      <Link href={core.href}>{core.label}</Link> ({core.note})
    </>
  );
}

/** " Before it, your route has Step 5 of 6: Interview preparation (practice only, no lessons)." */
function Between({ steps, lead }: { steps: readonly string[]; lead: string }) {
  if (steps.length === 0) return null;
  return (
    <>
      {" "}
      {lead} {steps.join(", then ")} (practice only, no lessons).
    </>
  );
}

/** " The core path goes on to <lesson> (next module)." when the route and the core path part. */
function CoreToo({ core }: { core: CoreNextLesson | null }) {
  if (!core) return null;
  return (
    <>
      {" "}
      The core path goes on to <CoreLink core={core} />.
    </>
  );
}

function LineBody({ line, track, overview }: { line: NextLessonLineData; track: NextLessonLineProps["track"]; overview: React.ReactNode }) {
  switch (line.kind) {
    case "core":
      return (
        <>
          <strong>Next:</strong> <CoreLink core={line.next} />.
        </>
      );
    case "core-end":
      return (
        <>
          <strong>Next:</strong>{" "}
          {track === "core" ? "this is the last lesson on the core path. " : "this is the last lesson in the curriculum. "}
          Choose an elective or a module to review on the {overview}.
        </>
      );
    case "route":
      return (
        <>
          <strong>Next on your {line.routeName} route:</strong>{" "}
          <Link href={line.next.href}>{line.next.label}</Link> ({line.next.step}).
          <Between steps={line.between} lead="Before it, your route has" />
          {line.between.length > 0 ? <> See the route on the {overview}.</> : null}
          <CoreToo core={line.core} />
        </>
      );
    case "route-end":
      return (
        <>
          <strong>Next:</strong> this is the last lesson on your {line.routeName} route.
          <Between steps={line.between} lead="Your route ends with" /> See the route on the {overview}.
          <CoreToo core={line.core} />
        </>
      );
  }
}

/**
 * The "Next:" line itself (see NextLesson). The server render, and a browser
 * with no route chosen, name the core path's next lesson. A browser that
 * follows a route re-renders it after hydration with the route's next lesson
 * (the same useSyncExternalStore mechanism as RouteNextLink), so the printed
 * page names where the learner's route goes.
 */
export default function NextLessonLine({ core, track, routes, className }: NextLessonLineProps) {
  const selected = useSyncExternalStore(subscribeSelectedRoute, readSelectedRoute, serverRoute);
  const line = nextLessonLine(core, routes, selected);
  const routeId = line.kind === "route" || line.kind === "route-end" ? line.routeId : undefined;
  const overview = (
    <Link href={routeId ? `${CURRICULUM_HREF}#${routeAnchor(routeId)}` : CURRICULUM_HREF}>curriculum overview</Link>
  );

  return (
    <span className={className} data-testid="next-lesson" data-route={routeId}>
      <LineBody line={line} track={track} overview={overview} />
    </span>
  );
}
