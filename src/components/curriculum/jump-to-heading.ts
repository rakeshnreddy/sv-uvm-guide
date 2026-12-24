import { focusElement } from "@/components/search/focus-target";

/**
 * Moves the reader to a heading of this page: the URL names it, it scrolls to
 * its place under the sticky header, and it takes focus, so keyboard and
 * screen reader users land in that section. False when the page has no such
 * heading.
 */
export function jumpToHeading(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  window.history.pushState(null, "", `#${id}`);
  target.scrollIntoView({ block: "start" });
  focusElement(target);
  return true;
}
