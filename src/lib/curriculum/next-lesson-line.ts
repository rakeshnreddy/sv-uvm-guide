/**
 * What the "Next:" line of a lesson names (<NextLesson />, the line that is
 * hidden on screen and printed): the next lesson on the route the learner
 * follows, or the next lesson on the core path (closure round 1).
 *
 * The lesson page's Next block (LessonPager) follows the core path, and
 * RouteNextLink adds "Next on your <route> route" under it where the route
 * goes elsewhere. The Next block is not printed, so the printed line has to
 * say where the learner's route goes by itself.
 *
 * Client-safe: no curriculum data. The lesson's server render works out the
 * core-path next lesson (getLessonContext) and each route's next lesson
 * (routeNextOptions); the client picks the line for the route chosen in this
 * browser (learning-route-state.ts). With no route chosen, and in the server
 * render, the line is the core path's.
 */
import type { RouteId, RouteLessonLink, RouteNextOption } from "@/lib/learning-route-state";

import type { NeighbourLesson } from "./lesson-context";

/** The core path's next lesson, as the line names it. */
export interface CoreNextLesson {
  href: string;
  label: string;
  /** The step in words: "lesson 4 of 9 in this module", "next module", "starts Tier 3: Advanced". */
  note: string;
}

/** The step to the core path's next lesson, in words, for the parentheses after its title. */
export function coreStepNote(next: Pick<NeighbourLesson, "step" | "tierTitle" | "returnsToCore" | "track" | "position" | "count">): string {
  if (next.step === "tier") return `starts ${next.tierTitle}`;
  if (next.returnsToCore) return "back on the core path";
  if (next.step === "module") return next.track === "elective" ? "next module, an elective" : "next module";
  return `lesson ${next.position} of ${next.count} in this module`;
}

/** The core path's next lesson in the shape the line takes, or null after the last lesson. */
export function coreNextLesson(next: NeighbourLesson | undefined): CoreNextLesson | null {
  return next ? { href: next.href, label: next.label, note: coreStepNote(next) } : null;
}

export type NextLessonLine =
  /** No route is chosen, the lesson is not on the chosen route, or the route goes where the core path goes. */
  | { kind: "core"; next: CoreNextLesson }
  /** As "core", after the last lesson on the core path or in the curriculum. */
  | { kind: "core-end" }
  /**
   * The chosen route goes on to `next`. `core` is the core path's next lesson
   * when it is a different one, so the line can name both, as the screen does.
   * `between` names route steps before `next` that have practice but no lessons.
   */
  | {
      kind: "route";
      routeId: RouteId;
      routeName: string;
      next: RouteLessonLink;
      between: readonly string[];
      core: CoreNextLesson | null;
    }
  /** The lesson is the last on the chosen route. `core` is where the core path goes on to, if anywhere. */
  | {
      kind: "route-end";
      routeId: RouteId;
      routeName: string;
      between: readonly string[];
      core: CoreNextLesson | null;
    };

/**
 * The line for one lesson, given the core path's next lesson, where each route
 * that takes the lesson goes next (routeNextOptions), and the route chosen in
 * this browser (null when none is, and always null in the server render).
 */
export function nextLessonLine(
  core: CoreNextLesson | null,
  routes: readonly RouteNextOption[],
  selected: RouteId | null,
): NextLessonLine {
  const option = selected ? routes.find((entry) => entry.routeId === selected) : undefined;
  if (option) {
    const between = option.between ?? [];
    const { routeId, routeName } = option;
    if (!option.next) return { kind: "route-end", routeId, routeName, between, core };
    const sameAsCore = option.next.href === core?.href;
    if (!sameAsCore || between.length > 0) {
      return { kind: "route", routeId, routeName, next: option.next, between, core: sameAsCore ? null : core };
    }
  }
  return core ? { kind: "core", next: core } : { kind: "core-end" };
}
