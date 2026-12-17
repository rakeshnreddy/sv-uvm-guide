import { test, expect } from '@playwright/test';

test('should successfully load the home page', async ({ page }) => {
  await page.goto('/');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toContainText('Learn SystemVerilog and UVM verification');
});
