import { test, expect } from '@playwright/test';
import { clickUntil } from './utils/navigation';

test.describe('F1 Revamp', () => {

    test('F1A: The Cost of Bugs loads and renders visuals', async ({ page }) => {
        await page.goto('/curriculum/T1_Foundational/F1A_The_Cost_of_Bugs');

        await expect(page.getByRole('heading', { name: 'F1A: The Cost of Bugs' })).toBeVisible();
        // Scoped to the lesson body: the "On this page" list repeats every H2 and H3.
        await expect(page.getByTestId('lesson-content').getByText('The Multi-Million Dollar Question')).toBeVisible();

        // Check Design Gap Chart
        await expect(page.getByText('Design vs. Verification')).toBeVisible();

        // Check Carousel: sourced incidents, keyboard/Next navigation, no auto-advance
        const carousel = page.getByRole('region', { name: /Hall of Shame/ });
        await expect(carousel).toBeVisible();
        await expect(carousel.getByRole('heading', { name: /Intel Pentium FDIV bug \(1994\)/i })).toBeVisible();
        // The carousel is a client island: a click before it hydrates is lost, so clickUntil repeats it.
        const ariane = carousel.getByRole('heading', { name: /Ariane 5 Flight 501/ });
        await clickUntil(carousel.getByRole('button', { name: 'Next incident' }), () => ariane.isVisible(), () => expect(ariane).toBeVisible({ timeout: 5000 }));
    });

    test('F1B: The Verification Mindset loads and renders visuals', async ({ page }) => {
        await page.goto('/curriculum/T1_Foundational/F1B_The_Verification_Mindset');

        await expect(page.getByRole('heading', { name: 'F1B: The Verification Mindset' })).toBeVisible();

        // Check Diagram
        await expect(page.getByTestId('verification-methodologies-diagram')).toBeVisible();

        // Check Game
        await expect(page.getByTestId('first-bug-hunt-game')).toBeVisible();
    });

    test('F1C: Why SystemVerilog loads and renders comparison', async ({ page }) => {
        await page.goto('/curriculum/T1_Foundational/F1C_Why_SystemVerilog');

        await expect(page.getByRole('heading', { name: 'F1C: Why SystemVerilog?' })).toBeVisible();

        // Check VerilogVsSystemVerilog Visualizer
        const visualizer = page.getByTestId('verilog-vs-sv');
        await expect(visualizer).toBeVisible();

        // Interact
        const oop = 'Full OOP support: Classes, Inheritance';
        await clickUntil(
            visualizer.getByRole('button', { name: 'Object Oriented Programming' }),
            async () => ((await visualizer.textContent()) ?? '').includes(oop),
            () => expect(visualizer).toContainText(oop, { timeout: 5000 }),
        );
    });

});
