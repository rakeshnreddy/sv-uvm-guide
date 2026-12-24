import { expect, test, type Page } from '@playwright/test';

import { describeViolations, findBlockingViolations, withoutExceptions, type AxeException } from './utils/axe';
import { waitForShell } from './utils/navigation';

import { SITE_NAME } from '@/lib/site-links';

/**
 * Runs axe-core on one page of each main type, in light and dark, and fails on
 * any result axe rates serious or critical. Results axe cannot decide (its
 * "incomplete" list, for example text that another element overlaps) do not fail.
 */
type PageCase = { name: string; path: string; prepare?: (page: Page) => Promise<void> };

const SEARCH_FIELD = 'Search lessons, labs and practice';

/** The field in the wide header, with its list of results open. */
const openSearchResults = async (page: Page) => {
  await page.getByRole('banner').getByRole('combobox', { name: SEARCH_FIELD }).fill('mailbox');
  await expect(page.getByRole('option').first()).toBeVisible({ timeout: 60_000 });
};

/** The dialog behind the search button: on the landing page at every width, and on narrow screens elsewhere. */
const openSearchDialog = async (page: Page) => {
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: `Search ${SITE_NAME}` });
  await dialog.getByRole('combobox', { name: SEARCH_FIELD }).fill('mailbox');
  await expect(dialog.getByRole('option').first()).toBeVisible({ timeout: 60_000 });
};

const PAGES: readonly PageCase[] = [
  { name: 'home', path: '/' },
  { name: 'curriculum map', path: '/curriculum' },
  // Figures, a game, interview questions and a quiz.
  { name: 'lesson', path: '/curriculum/T2_Intermediate/I-SV-5_Synchronization_and_IPC/mailboxes' },
  { name: 'lab', path: '/practice/lab/basics-1' },
  { name: 'practice hub', path: '/practice' },
  { name: 'simulator setup', path: '/practice/setup' },
  { name: 'state machine designer', path: '/practice/visualizations/state-machine-designer' },
  { name: 'interview prep', path: '/interview-prep' },
  { name: 'flashcard review', path: '/dashboard/review' },
  { name: 'dashboard', path: '/dashboard' },
  { name: 'settings', path: '/settings' },
  { name: 'search results', path: '/curriculum', prepare: openSearchResults },
  { name: 'search dialog', path: '/', prepare: openSearchDialog },
];

/** Accepted results, by page name and rule id. Give a one-line reason for each. */
const EXCEPTIONS: readonly AxeException[] = [];

/** Scrolls to the end and back so that parts which load on scroll are present, then lets transitions finish. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await pause(50);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await document.fonts.ready;
    const running = document.getAnimations().filter((a) => Number.isFinite(a.effect?.getComputedTiming().endTime));
    await Promise.race([Promise.allSettled(running.map((a) => a.finished)), pause(3_000)]);
  });
}

async function open(page: Page, { path, prepare }: PageCase) {
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  // The landing page has its own header and does not register the shell's shortcuts.
  if (path !== '/') await waitForShell(page);
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible({ timeout: 60_000 });
  await settle(page);
  if (prepare) {
    await prepare(page);
    await settle(page);
  }
}

test.use({ viewport: { width: 1280, height: 800 }, contextOptions: { reducedMotion: 'reduce' } });

for (const theme of ['light', 'dark'] as const) {
  test.describe(`axe, ${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const pageCase of PAGES) {
      test(`${pageCase.name} has no serious or critical result`, async ({ page }) => {
        await open(page, pageCase);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        const violations = withoutExceptions(await findBlockingViolations(page), pageCase.name, EXCEPTIONS);
        expect(violations, describeViolations(violations)).toHaveLength(0);
      });
    }
  });
}

test('the check reports a button planted inside another button', async ({ page }) => {
  await open(page, { name: 'simulator setup', path: '/practice/setup' });
  await page.evaluate(() => {
    const outer = document.createElement('div');
    outer.id = 'planted';
    outer.setAttribute('role', 'button');
    outer.tabIndex = 0;
    outer.append('Outer ');
    const inner = document.createElement('button');
    inner.textContent = 'Inner';
    outer.append(inner);
    document.querySelector('main')!.append(outer);
  });
  const nested = (await findBlockingViolations(page)).find(({ id }) => id === 'nested-interactive');
  expect(nested?.nodes.map(({ target }) => target.join(' '))).toContain('#planted');
});
