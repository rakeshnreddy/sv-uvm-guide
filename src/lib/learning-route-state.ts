/**
 * The learner's chosen route and where they are on it.
 *
 * Client-safe and small: no curriculum data and no route definitions, so the
 * overview's client components can import it cheaply. The routes themselves
 * live in src/lib/learning-paths.ts.
 *
 * The choice is a per-browser convenience (localStorage). Nothing depends on
 * it: without storage the choice lasts until the page reloads.
 */

import type { LessonLogLike } from '@/lib/continue-lesson';

export type RouteId = 'junior' | 'practitioner' | 'expert';

export const ROUTE_IDS: readonly RouteId[] = ['junior', 'practitioner', 'expert'];

export function isRouteId(value: unknown): value is RouteId {
  return value === 'junior' || value === 'practitioner' || value === 'expert';
}

/** Anchor of a route on /curriculum: "/curriculum#route-junior" opens the Junior route. */
export function routeAnchor(id: RouteId): string {
  return `route-${id}`;
}

export function routeIdFromHash(hash: string): RouteId | null {
  const match = /^#?route-([a-z]+)$/.exec(hash);
  return match && isRouteId(match[1]) ? match[1] : null;
}

// ---------------------------------------------------------------------------
// Visits (the shape useCurriculumProgress stores under "curriculumProgress")
// ---------------------------------------------------------------------------

export interface ModuleVisit {
  /** Slugs of the module's lessons marked done. */
  completedLessons?: readonly string[];
  lastVisitedAt?: number;
  lastVisitedLesson?: string;
}

export type ProgressLike = Readonly<Record<string, ModuleVisit | undefined>>;

export interface Visit {
  moduleId: string;
  lessonSlug: string;
  at: number;
}

/** The most recent visits, newest first: one per module, because progress keeps the last lesson per module. */
export function recentVisits(progress: ProgressLike, limit = 3): Visit[] {
  const visits: Visit[] = [];
  for (const [moduleId, entry] of Object.entries(progress)) {
    if (!entry?.lastVisitedAt) continue;
    visits.push({ moduleId, lessonSlug: entry.lastVisitedLesson ?? 'index', at: entry.lastVisitedAt });
  }
  return visits.sort((a, b) => b.at - a.at).slice(0, Math.max(0, limit));
}

export function lastVisit(progress: ProgressLike): Visit | null {
  return recentVisits(progress, 1)[0] ?? null;
}

// ---------------------------------------------------------------------------
// Position on a route
// ---------------------------------------------------------------------------

/** A lesson on a route, as the client needs it. */
export interface RouteLessonRef {
  moduleId: string;
  lessonSlug: string;
  /** Zero-based index of the route step that contains the lesson. */
  stepIndex: number;
}

/** A lesson on a route, with the route step that holds it ("Step 2 of 6: ..."). */
export interface RouteLessonLink {
  href: string;
  label: string;
  step: string;
}

/**
 * Where a route goes after one lesson, as the lesson page hands it to the
 * client (src/lib/curriculum/lesson-route-next.ts). `next` is null when the
 * lesson is the route's last. `prev` is the route's lesson before this one.
 * `between` names the steps that come before `next` and have practice but no
 * lessons (for example the Expert route's interview step).
 */
export interface RouteNextOption {
  routeId: RouteId;
  routeName: string;
  next: RouteLessonLink | null;
  prev?: RouteLessonLink;
  between?: string[];
}

/** 'not-started': the lesson the learner starts at is still the next one (a later lesson may have been opened). */
export type RouteProgress =
  | { status: 'not-started'; index: number }
  | { status: 'next'; index: number }
  | { status: 'complete' };

/**
 * The route lessons this browser has opened, as indexes into `sequence`.
 *
 * The lesson log names every lesson opened. A module with no lesson in the log
 * was last opened before the log existed; its progress entry keeps only the
 * last lesson, so the module's earlier lessons on the route count as opened too.
 */
function openedOnRoute(sequence: readonly RouteLessonRef[], progress: ProgressLike, lessonLog: LessonLogLike): Set<number> {
  const logged = new Set<string>();
  const loggedModules = new Set<string>();
  for (const path of Object.keys(lessonLog.lessons)) {
    const [moduleId, lessonSlug] = path.split('/').slice(-2);
    logged.add(`${moduleId}/${lessonSlug}`);
    loggedModules.add(moduleId);
  }

  const opened = new Set<number>();
  sequence.forEach(({ moduleId, lessonSlug }, index) => {
    if (logged.has(`${moduleId}/${lessonSlug}`)) opened.add(index);
    const entry = progress[moduleId];
    if (!entry?.lastVisitedAt || (entry.lastVisitedLesson ?? 'index') !== lessonSlug) return;
    opened.add(index);
    if (loggedModules.has(moduleId)) return;
    for (let i = 0; i < index; i += 1) {
      if (sequence[i].moduleId === moduleId) opened.add(i);
    }
  });
  return opened;
}

/** The part of a saved placement attempt the route position reads (PlacementAttempt in the learner store). */
export interface PlacementLike {
  tier: number;
  routeId: RouteId;
}

/**
 * Where each placement result starts: the route and the zero-based index of
 * the route step. A saved attempt keeps only its tier and route, and the
 * recommendations live beside the quiz questions
 * (placementTierRecommendations), which these pages do not load. So the steps
 * are repeated here; tests/lib/learning-paths.test.ts fails when the two differ.
 */
export const PLACEMENT_START_STEPS: Readonly<Record<number, { routeId: RouteId; stepIndex: number } | undefined>> = {
  1: { routeId: 'junior', stepIndex: 0 },
  2: { routeId: 'junior', stepIndex: 3 },
  3: { routeId: 'practitioner', stepIndex: 3 },
  4: { routeId: 'expert', stepIndex: 0 },
};

/**
 * The index of the lesson a placement result starts at on this route: 0
 * without a result, or when the result is for another route. A result from an
 * earlier version of the quiz counts too: its tier still names the starting
 * step, and the pages that show it say the quiz has changed.
 */
export function placementStartIndex(
  route: { id: RouteId; sequence: readonly RouteLessonRef[] },
  placement: PlacementLike | null,
): number {
  const start = placement ? PLACEMENT_START_STEPS[placement.tier] : undefined;
  if (!placement || !start || start.routeId !== route.id || placement.routeId !== route.id) return 0;
  return Math.max(0, route.sequence.findIndex((lesson) => lesson.stepIndex === start.stepIndex));
}

/**
 * The next lesson on a route.
 *
 * The position is the furthest route lesson marked done. When none is, it is
 * the start: `startIndex`, the lesson the learner's placement result names
 * (placementStartIndex), or the first lesson of the route. The next lesson is the first one after that position
 * (the start itself included) that is neither done nor opened; when there is none, the first such lesson
 * anywhere on the route. So opening a later lesson to look at it does not move
 * the learner forward, and going back to review an earlier one does not move
 * them back. The route is complete only when every lesson is done or opened.
 */
export function nextOnRoute(
  sequence: readonly RouteLessonRef[],
  progress: ProgressLike,
  lessonLog: LessonLogLike,
  startIndex = 0,
): RouteProgress {
  const opened = openedOnRoute(sequence, progress, lessonLog);
  let furthestDone = -1;
  const left: number[] = [];
  sequence.forEach(({ moduleId, lessonSlug }, index) => {
    if (progress[moduleId]?.completedLessons?.includes(lessonSlug)) furthestDone = index;
    else if (!opened.has(index)) left.push(index);
  });

  if (left.length === 0) return { status: 'complete' };
  const started = furthestDone >= 0;
  const from = started ? furthestDone + 1 : startIndex;
  const index = left.find((i) => i >= from) ?? left[0];
  return !started && index === startIndex ? { status: 'not-started', index } : { status: 'next', index };
}

// ---------------------------------------------------------------------------
// The chosen route (per browser)
// ---------------------------------------------------------------------------

export const ROUTE_STORAGE_KEY = 'svuvm.learningRoute';
const ROUTE_CHANGE_EVENT = 'svuvm:learning-route-change';

// When storage is unavailable (private mode, blocked site data) the choice
// lives in memory, so it still holds until the page is reloaded.
let memoryChoice: RouteId | null = null;
let storageUnavailable = false;

export function readSelectedRoute(): RouteId | null {
  if (typeof window === 'undefined') return null;
  if (storageUnavailable) return memoryChoice;
  try {
    const value = window.localStorage.getItem(ROUTE_STORAGE_KEY);
    return isRouteId(value) ? value : null;
  } catch {
    storageUnavailable = true;
    return memoryChoice;
  }
}

export function writeSelectedRoute(id: RouteId | null): void {
  if (typeof window === 'undefined') return;
  memoryChoice = id;
  try {
    if (id) window.localStorage.setItem(ROUTE_STORAGE_KEY, id);
    else window.localStorage.removeItem(ROUTE_STORAGE_KEY);
  } catch {
    storageUnavailable = true;
  }
  window.dispatchEvent(new CustomEvent(ROUTE_CHANGE_EVENT, { detail: id }));
}

/** Subscribes to route changes from this tab and from other tabs. Returns the unsubscribe function. */
export function subscribeSelectedRoute(onChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ROUTE_STORAGE_KEY) onChange();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(ROUTE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(ROUTE_CHANGE_EVENT, onChange);
  };
}
