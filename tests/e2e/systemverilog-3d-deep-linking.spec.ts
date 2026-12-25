import { expect, test, type Page } from "@playwright/test";

import { followLink } from "./utils/navigation";

type SceneId = "dynamic-array" | "queue" | "associative" | "packed-matrix";

const sceneLabels: Record<SceneId, string> = {
  "dynamic-array": "Dynamic array",
  queue: "Queue",
  associative: "Associative array",
  "packed-matrix": "Packed / unpacked",
};

const structurePicker = (page: Page) =>
  page.getByTestId("sv-3d-visualizer").getByRole("radiogroup", { name: "Structure" });

/** The font of the 3D labels (LABEL_FONT_URL in SystemVerilog3DVisualizer.tsx). */
const LABEL_FONT_PATH = "/fonts/ibm-plex-sans/ibm-plex-sans-latin-400-normal.woff";

/** Every printable ASCII character a string key keeps (no double quote), in keys of at most 12. */
const PRINTABLE_ASCII_KEYS = (
  Array.from({ length: 0x7e - 0x21 + 1 }, (_, i) => String.fromCharCode(0x21 + i))
    .filter((c) => c !== '"')
    .join("")
    .match(/.{1,12}/g) ?? []
);

/** The 3D canvas is up, the pickers and an operation work beside it, and the text view shows the result. */
async function expectUsableIn3DAndText(page: Page): Promise<void> {
  const visualizer = page.getByTestId("sv-3d-visualizer");
  await expect(visualizer.locator("canvas")).toBeVisible();
  await expect(structurePicker(page)).toBeVisible();

  await visualizer.getByRole("button", { name: /push_back/ }).click();
  await expect(visualizer.getByTestId("sv-3d-viewport")).toHaveAccessibleName(/q: 10, 20, 30, \S+/);

  await structurePicker(page).getByRole("radio", { name: sceneLabels["dynamic-array"] }).click();
  await expectInitialScene(page, "dynamic-array");
  await expect(visualizer.locator("canvas")).toBeVisible();

  await visualizer.getByRole("radiogroup", { name: "View" }).getByRole("radio", { name: "2D / text" }).click();
  await expect(visualizer.locator("canvas")).toHaveCount(0);
  await expect(visualizer.getByTestId("sv-3d-viewport")).toContainText("30");
}

async function expectInitialScene(page: Page, scene: SceneId): Promise<void> {
  const visualizer = page.getByTestId("sv-3d-visualizer");
  await expect(visualizer).toBeVisible();
  await expect(structurePicker(page).getByRole("radio", { name: sceneLabels[scene] })).toHaveAttribute("aria-checked", "true");
  if (scene !== "dynamic-array") {
    await expect(page).toHaveURL(new RegExp(`scene=${scene}`), { timeout: 15_000 });
  }
}

test.describe("SystemVerilog 3D Explorer deep linking", () => {
  test("loads the default scene without a query parameter", async ({ page }) => {
    await page.goto("/visualizations/systemverilog-3d");
    await expect(page.getByRole("heading", { name: /Array sandbox/ })).toBeVisible();
    await expectInitialScene(page, "dynamic-array");
    await expect(page).not.toHaveURL(/scene=/, { timeout: 15_000 });
  });

  test("loads and switches scenes through the live React controls", async ({ page }) => {
    await page.goto("/visualizations/systemverilog-3d?scene=queue");
    await expectInitialScene(page, "queue");

    await structurePicker(page).getByRole("radio", { name: "Associative array" }).click();
    await expectInitialScene(page, "associative");
  });

  test("preserves a scene after reload", async ({ page }) => {
    await page.goto("/visualizations/systemverilog-3d?scene=packed-matrix");
    await expectInitialScene(page, "packed-matrix");
    await page.reload();
    await expectInitialScene(page, "packed-matrix");
  });

  test("normalizes an invalid scene to the default", async ({ page }) => {
    await page.goto("/visualizations/systemverilog-3d?scene=invalid-scene-name");
    await expectInitialScene(page, "dynamic-array");
    await expect(page).not.toHaveURL(/scene=/, { timeout: 15_000 });
  });

  test("deep links from the F2B curriculum", async ({ page }) => {
    await page.goto("/curriculum/T1_Foundational/F2B_Dynamic_Structures/");
    // The lesson also embeds the sandbox on its queue scene, so the URL proves the link was followed.
    const link = page.locator('a[href="/visualizations/systemverilog-3d?scene=queue"]');
    await followLink(page, link, /\/visualizations\/systemverilog-3d\?scene=queue/);
    await expectInitialScene(page, "queue");
  });

  test("maps packed and unpacked coordinates to the requested logical bit", async ({ page }) => {
    await page.goto("/visualizations/systemverilog-3d?scene=packed-matrix");
    const visualizer = page.getByTestId("sv-3d-visualizer");
    await visualizer.getByLabel("Unpacked index 1", { exact: true }).fill("1");
    await visualizer.getByLabel("Packed index 1", { exact: true }).fill("2");
    await visualizer.getByRole("button", { name: "Find Bit" }).click();
    await expect(visualizer.getByText("Highlighted logical bit 6")).toBeVisible();
  });

  test("supports every documented scene parameter", async ({ page }) => {
    for (const scene of ["dynamic-array", "queue", "associative", "packed-matrix"] as SceneId[]) {
      await page.goto(`/visualizations/systemverilog-3d?scene=${scene}`);
      await expectInitialScene(page, scene);
    }
  });

  test("keeps the controls and the text view usable with cdn.jsdelivr.net blocked", async ({ page }) => {
    const cdnRequests: string[] = [];
    await page.route(/^https?:\/\/cdn\.jsdelivr\.net\//, (route) => {
      cdnRequests.push(route.request().url());
      return route.abort("blockedbyclient");
    });
    const labelFont = page.waitForResponse((response) => new URL(response.url()).pathname === LABEL_FONT_PATH);

    await page.goto("/visualizations/systemverilog-3d?scene=queue");
    await expectUsableIn3DAndText(page);

    expect((await labelFont).status()).toBe(200);
    // Every key a learner can type is printable ASCII: a character the font lacks would send troika to the CDN.
    await structurePicker(page).getByRole("radio", { name: sceneLabels.associative }).click();
    await page.getByRole("radiogroup", { name: "View" }).getByRole("radio", { name: "3D" }).click();
    for (const key of PRINTABLE_ASCII_KEYS) {
      await page.getByLabel(/^key \(string\)/).fill(key);
      await page.getByRole("button", { name: `aa["${key}"] = ` }).click();
    }
    await expect(page.getByTestId("sv-3d-viewport")).toHaveAccessibleName(/"vwxyz\{\|\}~"/);
    // Labels are typeset in a worker after the click; give a stray fallback request time to appear.
    await page.waitForTimeout(1_000);
    expect(cdnRequests).toEqual([]);
  });

  test("keeps the controls and the text view usable when the label font fails to load", async ({ page }) => {
    let blocked = 0;
    await page.route(/^https?:\/\/cdn\.jsdelivr\.net\//, (route) => route.abort("blockedbyclient"));
    await page.route(`**${LABEL_FONT_PATH}`, (route) => {
      blocked += 1;
      return route.abort("failed");
    });

    await page.goto("/visualizations/systemverilog-3d?scene=queue");
    await expect.poll(() => blocked).toBeGreaterThan(0);
    await expectUsableIn3DAndText(page);
  });
});
