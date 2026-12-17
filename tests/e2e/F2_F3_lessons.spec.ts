import { test, expect, type Page } from '@playwright/test';
import { followLink } from './utils/navigation';

// The closing call to action repeats this label. Test the hero link a new learner sees first.
const browse = (page: Page) => page.getByTestId('home-hero').getByRole('link', { name: 'Browse the curriculum', exact: true });

test.describe('Foundational Lessons F2', () => {
  test('F2: Data Types loads correctly', async ({ page }) => {
    await page.goto('/curriculum/T1_Foundational/F2A_Core_Data_Types/index');
    await expect(page.getByRole('heading', { name: /Core Data Types/i })).toBeVisible();
  });

  test('F2C content route loads correctly', async ({ page }) => {
    await page.goto('/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/index');
    await expect(page.getByRole('heading', { name: /Procedural Code and Flow Control/i })).toBeVisible();
    // Check for Event Region Game
    await expect(page.getByText('Event Region Scheduler')).toBeVisible();
  });

  test('F2C flow-control chapter loads correctly', async ({ page }) => {
    await page.goto('/curriculum/T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control');
    await expect(page.getByRole('heading', { name: /Procedural Flow Control/i })).toBeVisible();
  });

  test('F2D system-task route loads correctly', async ({ page }) => {
    await page.goto('/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/index');
    await expect(page.getByRole('heading', { name: /System Tasks and File I\/O/i })).toBeVisible();
  });

  test('F2D IPC chapter loads correctly', async ({ page }) => {
    await page.goto('/curriculum/T1_Foundational/F2D_Reusable_Code_and_Parallelism/ipc');
    await expect(page.getByRole('heading', { name: /Interprocess Communication/i })).toBeVisible();
  });
});

test.describe('General Site Health', () => {
  test('Home page loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/SystemVerilog/i);
    await expect(browse(page)).toBeVisible();
    await expect(browse(page)).toHaveAttribute('href', '/curriculum');
  });

  test('Navigation works', async ({ page }) => {
    await page.goto('/');
    await followLink(page, browse(page), /\/curriculum$/);
    await expect(page.getByRole('region', { name: 'Modules by tier' })).toBeVisible();
  });
});
