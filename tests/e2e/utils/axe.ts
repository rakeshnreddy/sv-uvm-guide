import path from 'node:path';

import type { Page } from '@playwright/test';
import type { AxeResults, NodeResult, Result } from 'axe-core';

/**
 * Runs axe-core inside the page. The package is a direct devDependency, so no
 * wrapper such as @axe-core/playwright is needed.
 */
const AXE_SCRIPT = path.resolve(__dirname, '../../../node_modules/axe-core/axe.min.js');

const BLOCKING_IMPACTS: readonly (string | null | undefined)[] = ['serious', 'critical'];

/** An accepted result: one rule on one page, with the reason it stays. */
export type AxeException = { page: string; rule: string; reason: string };

type AxeRun = { run: (context: object, options: object) => Promise<AxeResults> };

/** nextjs-portal is the dev server's own error badge, which no learner sees. */
const runAxe = (page: Page, options: object = {}) =>
  page.evaluate(
    (extra) =>
      (window as unknown as { axe: AxeRun }).axe.run(
        { exclude: ['nextjs-portal'] },
        { resultTypes: ['violations'], iframes: false, ...extra },
      ),
    options,
  );

/**
 * Every serious or critical violation on the page as it stands now. The last
 * step changes the page's look, so call this once per page load.
 *
 * axe does not judge contrast over a gradient or beside a decorated
 * pseudo-element, and most glass surfaces here have one. So contrast is checked
 * twice: as drawn, then against the flat colours with the decoration removed.
 */
export async function findBlockingViolations(page: Page): Promise<Result[]> {
  await page.addScriptTag({ path: AXE_SCRIPT });
  const drawn = await runAxe(page);
  // A run that checked nothing must not count as a pass.
  if (drawn.passes.length === 0) throw new Error(`axe checked nothing on ${page.url()}`);
  await page.addStyleTag({
    content: `* { background-image: none !important; transition: none !important; }
      *::before, *::after { content: none !important; }`,
  });
  const flat = await runAxe(page, { runOnly: ['color-contrast'] });
  return [...drawn.violations, ...flat.violations].filter((violation) => BLOCKING_IMPACTS.includes(violation.impact));
}

/** Leaves out the results listed as exceptions for this page. */
export function withoutExceptions(violations: Result[], pageName: string, exceptions: readonly AxeException[]): Result[] {
  return violations.filter(({ id }) => !exceptions.some((entry) => entry.page === pageName && entry.rule === id));
}

const describeNode = (node: NodeResult) =>
  `    ${node.target.join(' ')}\n      ${node.html.slice(0, 200)}\n      ${(node.failureSummary ?? '').replace(/\s*\n\s*/g, ' ')}`;

/** One line per rule, then each element with what axe says about it. Empty when there is nothing to report. */
export function describeViolations(violations: Result[]): string {
  return violations
    .map(({ id, impact, help, nodes }) => `${id} (${impact}): ${help}, ${nodes.length} element(s)\n${nodes.map(describeNode).join('\n')}`)
    .join('\n');
}
