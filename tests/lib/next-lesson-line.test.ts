import { describe, expect, it } from "vitest";

import { curriculumData } from "@/lib/curriculum-data";
import { getLessonContext } from "@/lib/curriculum/lesson-context";
import { routeNextOptions } from "@/lib/curriculum/lesson-route-next";
import { coreNextLesson, coreStepNote, nextLessonLine, type CoreNextLesson } from "@/lib/curriculum/next-lesson-line";
import { resolveRoutes } from "@/lib/learning-paths";
import type { RouteNextOption } from "@/lib/learning-route-state";

const ISV2A = "I-SV-2A_Constrained_Randomization_Fundamentals";
const ISV2B = "I-SV-2B_Advanced_Constrained_Randomization";
const ISV3A_HREF = "/curriculum/T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/index";

const core: CoreNextLesson = { href: "/core-next", label: "Core next", note: "next module" };
const routeNext = { href: "/route-next", label: "Route next", step: "Step 3 of 6: Coverage" };

function tierOf(moduleId: string): string {
  return curriculumData.find((tier) => tier.sections.some((section) => section.slug === moduleId))!.slug;
}

function coreOf(moduleId: string, lessonSlug: string): CoreNextLesson | null {
  return coreNextLesson(getLessonContext([tierOf(moduleId), moduleId, lessonSlug])!.next);
}

describe("nextLessonLine", () => {
  it("names the core path's next lesson when no route is chosen (and in the server render)", () => {
    const routes: RouteNextOption[] = [{ routeId: "junior", routeName: "Junior", next: routeNext }];
    expect(nextLessonLine(core, routes, null)).toEqual({ kind: "core", next: core });
    expect(nextLessonLine(null, routes, null)).toEqual({ kind: "core-end" });
  });

  it("names the chosen route's next lesson, and the core path's when it differs", () => {
    const routes: RouteNextOption[] = [
      { routeId: "junior", routeName: "Junior", next: routeNext },
      { routeId: "expert", routeName: "Expert", next: { ...routeNext, href: "/other" } },
    ];
    expect(nextLessonLine(core, routes, "junior")).toEqual({
      kind: "route",
      routeId: "junior",
      routeName: "Junior",
      next: routeNext,
      between: [],
      core,
    });
    // After the last core lesson the route can still go on.
    expect(nextLessonLine(null, routes, "junior")).toMatchObject({ kind: "route", next: routeNext, core: null });
  });

  it("keeps the core line when the chosen route goes to the same lesson", () => {
    const routes: RouteNextOption[] = [{ routeId: "junior", routeName: "Junior", next: { ...routeNext, href: core.href } }];
    expect(nextLessonLine(core, routes, "junior")).toEqual({ kind: "core", next: core });
  });

  it("names practice-only route steps before the next lesson, even when the next lesson is the core path's", () => {
    const between = ["Step 5 of 6: Interview preparation"];
    const routes: RouteNextOption[] = [{ routeId: "expert", routeName: "Expert", next: { ...routeNext, href: core.href }, between }];
    expect(nextLessonLine(core, routes, "expert")).toMatchObject({ kind: "route", routeId: "expert", between, core: null });
  });

  it("says when the lesson is the last on the chosen route, and keeps where the core path goes", () => {
    const routes: RouteNextOption[] = [{ routeId: "practitioner", routeName: "Practitioner", next: null }];
    expect(nextLessonLine(core, routes, "practitioner")).toEqual({
      kind: "route-end",
      routeId: "practitioner",
      routeName: "Practitioner",
      between: [],
      core,
    });
    expect(nextLessonLine(null, routes, "practitioner")).toMatchObject({ kind: "route-end", core: null });
  });

  it("falls back to the core path when the lesson is not on the chosen route", () => {
    const routes: RouteNextOption[] = [{ routeId: "expert", routeName: "Expert", next: routeNext }];
    expect(nextLessonLine(core, routes, "junior")).toEqual({ kind: "core", next: core });
    expect(nextLessonLine(core, [], "junior")).toEqual({ kind: "core", next: core });
    expect(nextLessonLine(null, [], "practitioner")).toEqual({ kind: "core-end" });
  });
});

describe("nextLessonLine on the curriculum's routes", () => {
  it("sends a Junior learner from I-SV-2A to I-SV-3A, where the core path goes to I-SV-2B", () => {
    const coreNext = coreOf(ISV2A, "constraint-blocks");
    expect(coreNext?.href).toContain(ISV2B);
    const line = nextLessonLine(coreNext, routeNextOptions(ISV2A, "constraint-blocks"), "junior");
    expect(line).toMatchObject({ kind: "route", routeName: "Junior", next: { href: ISV3A_HREF }, core: { href: coreNext!.href } });
  });

  it("keeps the core path on I-SV-2B for a Junior learner: the Junior route does not take it", () => {
    const coreNext = coreOf(ISV2B, "solver-debug");
    expect(nextLessonLine(coreNext, routeNextOptions(ISV2B, "solver-debug"), "junior")).toEqual(
      coreNext ? { kind: "core", next: coreNext } : { kind: "core-end" },
    );
  });

  it("ends every route on its last lesson", () => {
    for (const route of resolveRoutes(curriculumData)) {
      const last = route.sequence.at(-1)!;
      const line = nextLessonLine(coreOf(last.moduleId, last.lessonSlug), routeNextOptions(last.moduleId, last.lessonSlug), route.id);
      expect(line, route.id).toMatchObject({ kind: "route-end", routeId: route.id, routeName: route.name });
    }
  });

  it("follows every route's sequence lesson by lesson", () => {
    for (const route of resolveRoutes(curriculumData)) {
      route.sequence.slice(0, -1).forEach((lesson, i) => {
        const coreNext = coreOf(lesson.moduleId, lesson.lessonSlug);
        const line = nextLessonLine(coreNext, routeNextOptions(lesson.moduleId, lesson.lessonSlug), route.id);
        const href = line.kind === "route" ? line.next.href : line.kind === "core" ? line.next.href : undefined;
        expect(href, `${route.id} after ${lesson.key}`).toBe(route.sequence[i + 1].href);
      });
    }
  });
});

describe("coreStepNote", () => {
  const base = { step: "lesson" as const, tierTitle: "Tier 3: Advanced", returnsToCore: false, track: "core" as const, position: 4, count: 9 };

  it("describes the step to the core path's next lesson", () => {
    expect(coreStepNote(base)).toBe("lesson 4 of 9 in this module");
    expect(coreStepNote({ ...base, step: "module" })).toBe("next module");
    expect(coreStepNote({ ...base, step: "module", track: "elective" })).toBe("next module, an elective");
    expect(coreStepNote({ ...base, step: "module", returnsToCore: true })).toBe("back on the core path");
    expect(coreStepNote({ ...base, step: "tier" })).toBe("starts Tier 3: Advanced");
  });
});
