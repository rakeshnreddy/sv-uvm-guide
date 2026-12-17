import { test, expect, type Page } from '@playwright/test';
import { followExpertLink, waitForShell } from './utils/navigation';
import { curriculumData } from '@/lib/curriculum-data';
import { placementQuestions } from '@/components/assessment/placementQuizData';
import { EXPERT_INDEX_HREF, PLACEMENT_QUIZ_HREF } from '@/lib/learning-paths';

/**
 * G30 acceptance for the curriculum overview, the learner routes, the
 * placement quiz and the expert index (docs/curriculum-quality/analysis/G30.md,
 * "curriculum-overview" and "learner-paths").
 */

const F1A = '/curriculum/T1_Foundational/F1A_The_Cost_of_Bugs/index';
const F2D_IPC = '/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc';
const F2E = '/curriculum/T1_Foundational/F2E_First_Self_Checking_Testbench/index';

async function openOverview(page: Page) {
  await page.goto('/curriculum');
  await waitForShell(page);
}

async function seedVisit(page: Page, moduleId: string, lessonSlug: string, done = false) {
  await page.addInitScript(
    ([id, slug, isDone]) => {
      window.localStorage.setItem(
        'curriculumProgress',
        JSON.stringify({ [id]: { completedLessons: isDone ? [slug] : [], lastVisitedAt: Date.now(), lastVisitedLesson: slug } }),
      );
    },
    [moduleId, lessonSlug, done] as const,
  );
}

test.describe('curriculum overview routes', () => {
  test('"Begin the Junior route" opens F1A', async ({ page }) => {
    await openOverview(page);
    const routes = page.getByRole('region', { name: 'Choose your route' });
    await routes.getByRole('link', { name: 'Begin the Junior route', exact: true }).click();
    await expect(page).toHaveURL(F1A, { timeout: 60_000 });
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });

  test('"Find your level" opens the placement quiz', async ({ page }) => {
    await openOverview(page);
    const routes = page.getByRole('region', { name: 'Choose your route' });
    await routes.getByRole('link', { name: 'Find your level', exact: true }).click();
    await expect(page).toHaveURL(PLACEMENT_QUIZ_HREF, { timeout: 60_000 });
    await expect(page.getByRole('heading', { level: 1, name: 'Find your level' })).toBeVisible();
  });

  test('"Expert layers" opens the expert index', async ({ page }) => {
    test.slow(true, 'The dev server parses every lesson to build the index.');
    await openOverview(page);
    const routes = page.getByRole('region', { name: 'Choose your route' });
    await followExpertLink(page, routes.getByRole('link', { name: 'Expert layers', exact: true }));
  });

  test('following a route shows its steps and survives a reload', async ({ page }) => {
    await openOverview(page);
    const follow = page.getByRole('button', { name: 'Follow the Junior route' });
    await follow.click();
    await expect(follow).toHaveAttribute('aria-pressed', 'true');
    // The steps stay closed until asked for; the next lesson is in "Pick up where you left off".
    const toggle = page.getByRole('button', { name: 'Steps on this route (6)' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('region', { name: 'The Junior route: 6 steps' })).toBeVisible();
    // The followed route survives a reload, with its steps closed again.
    await page.reload();
    await waitForShell(page);
    await expect(page.getByRole('button', { name: 'Follow the Junior route' })).toHaveAttribute('aria-pressed', 'true');
    const reloaded = page.getByRole('button', { name: 'Steps on this route (6)' });
    await expect(reloaded).toHaveAttribute('aria-expanded', 'false');
    await reloaded.click();
    await expect(page.getByRole('region', { name: 'The Junior route: 6 steps' })).toBeVisible();
  });

  test('the milestone ladder is one line of tags; a tag opens the full ladder at its row', async ({ page }) => {
    await openOverview(page);
    const ladder = page.getByRole('region', { name: 'The milestone ladder' });
    const tags = ladder.getByRole('list', { name: 'Milestones' }).getByRole('link');
    await expect(tags).toHaveCount(9);
    await expect(tags.first()).toHaveAccessibleName('M0: Self-checking directed testbench');
    const toggle = ladder.getByRole('button', { name: 'What each milestone builds' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await tags.nth(3).click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#milestone-m3')).toBeInViewport();
    await expect(page.locator('#milestone-m3')).toContainText('Reference-model scoreboard');
  });

  test('/curriculum#route-practitioner opens the Practitioner route', async ({ page }) => {
    await page.goto('/curriculum#route-practitioner');
    await expect(page.getByRole('region', { name: 'The Practitioner route: 6 steps' })).toBeVisible();
  });
});

test.describe('curriculum overview modules', () => {
  test('/curriculum#t3 opens Tier 3', async ({ page }) => {
    await page.goto('/curriculum#t3');
    const tier3 = page.getByRole('heading', { level: 3, name: 'Tier 3: Advanced' }).getByRole('button');
    await expect(tier3).toHaveAttribute('aria-expanded', 'true');
  });

  test('has no dead filters and no placeholder diagram', async ({ page }) => {
    await openOverview(page);
    const modules = page.getByRole('region', { name: 'Modules by tier' });
    await expect(modules.getByRole('combobox')).toHaveCount(0);
    await expect(page.getByRole('option', { name: /All Difficulties|All Statuses/ })).toHaveCount(0);
    await expect(modules.getByText(/Placeholder/)).toHaveCount(0);
    await modules.getByRole('button', { name: 'Map' }).click();
    const map = page.getByRole('group', { name: 'Curriculum map' });
    // Every published module should link to its own first lesson, even as the course grows.
    const expected = curriculumData.flatMap((tier) => tier.sections.map((section) => {
      const first = section.topics.find((topic) => topic.slug === 'index') ?? section.topics[0];
      return `/curriculum/${tier.slug}/${section.slug}/${first.slug}`;
    }));
    const links = map.getByRole('link');
    await expect(links).toHaveCount(expected.length);
    const hrefs = await links.evaluateAll((items) => items.map((a) => a.getAttribute('href') ?? ''));
    expect([...hrefs].sort()).toEqual([...expected].sort());
    for (const href of hrefs.slice(0, 3)) {
      const response = await page.request.get(href);
      expect(response.status(), href).toBeLessThan(400);
    }
  });

  test('each tier heading carries its miniature progress trace, named with the tier totals', async ({ page }) => {
    await seedVisit(page, 'F1A_The_Cost_of_Bugs', 'index', true);
    await openOverview(page);
    const tier1 = page.locator('#t1');
    await expect(tier1.getByTestId('tier-meta').getByRole('img')).toHaveAccessibleName(/^Tier 1: Foundations: 1 of \d+ modules done$/);
    await expect(page.locator('#t2').getByTestId('tier-meta').getByRole('img')).toHaveAccessibleName(/^Tier 2: Intermediate: 0 of \d+ modules done$/);
  });

  test('search opens every tier with a match', async ({ page }) => {
    await openOverview(page);
    await page.getByRole('searchbox', { name: 'Search modules and lessons' }).fill('mailbox');
    await expect(page.getByRole('heading', { level: 3, name: 'Tier 2: Intermediate' }).getByRole('button')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(page.getByRole('heading', { level: 4, name: /^I-SV-5:/ })).toBeVisible();
  });

  test('"Continue" names the lesson opened last while it is not done (F2D/ipc)', async ({ page }) => {
    await seedVisit(page, 'F2D_Reusable_Code_and_Parallelism', 'ipc');
    await openOverview(page);
    const resume = page.getByRole('region', { name: 'Pick up where you left off' });
    const action = resume.getByTestId('curriculum-continue');
    await expect(action).toHaveAccessibleName('Continue F2D: Interprocess Communication');
    await expect(action).toHaveAttribute('href', F2D_IPC);
  });

  test('"Continue" moves to the next lesson once the one opened last is marked done (F2D/ipc -> F2E)', async ({ page }) => {
    await seedVisit(page, 'F2D_Reusable_Code_and_Parallelism', 'ipc', true);
    await openOverview(page);
    const resume = page.getByRole('region', { name: 'Pick up where you left off' });
    const action = resume.getByTestId('curriculum-continue');
    await expect(action).toHaveAccessibleName('Continue F2E: Your First Self-Checking Testbench');
    await expect(action).toHaveAttribute('href', F2E);
  });

  test('fits a 390 px screen without horizontal scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openOverview(page);
    await page.getByRole('button', { name: 'Follow the Expert route' }).click();
    const steps = page.getByRole('button', { name: /^Steps on this route \(\d+\)$/ });
    await expect(steps).toHaveAttribute('aria-expanded', 'false');
    await steps.click();
    await expect(page.getByRole('region', { name: /^The Expert route: \d+ steps$/ })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe('placement quiz', () => {
  test('ends with a starting lesson that loads', async ({ page }) => {
    await page.goto(PLACEMENT_QUIZ_HREF);
    await waitForShell(page);
    await page.getByRole('button', { name: 'Start the quiz' }).click();
    const count = placementQuestions.length;
    for (let i = 0; i < count; i += 1) {
      await page.getByRole('radio').first().check();
      await page.getByRole('button', { name: 'Check answer' }).click();
      await page.getByRole('button', { name: i === count - 1 ? 'See your result' : 'Next question' }).click();
    }
    const start = page.getByRole('link', { name: /^Start at / });
    const href = await start.getAttribute('href');
    expect(href).toMatch(/^\/curriculum\/T\d_[^/]+\/[^/]+\/[a-z0-9-]+$/);
    await start.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`), { timeout: 60_000 });
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  });
});

test.describe('expert index', () => {
  test('lists every tier and resolves a sample of ten expert headings', async ({ page }) => {
    test.slow(true, 'Build the expert index and load its sampled lessons.');
    await page.goto(EXPERT_INDEX_HREF);
    for (const tier of ['Tier 1: Foundations', 'Tier 2: Intermediate', 'Tier 3: Advanced', 'Tier 4: Expert']) {
      await expect(page.getByRole('heading', { level: 2, name: tier })).toBeVisible();
    }
    const anchored = await page
      .locator('a[href*="#expert-"], a[href*="#push-further"]')
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')!))]);
    expect(anchored.length).toBeGreaterThanOrEqual(10);
    for (const href of anchored.slice(0, 10)) {
      await page.goto(href);
      const id = decodeURIComponent(href.split('#')[1]);
      await expect(page.locator(`[id="${id}"]`), href).toHaveCount(1);
    }
  });
});
