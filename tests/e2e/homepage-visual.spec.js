import { expect, test } from "@playwright/test";

test("the homepage shows the task, code and visible result before offering real entry points", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: /Construis une vraie page web.*Comprends chaque ligne/ })).toBeVisible();
  const preview = page.getByRole("figure", { name: "Exemple illustré de l’atelier PulsaTeach" });
  await expect(preview.getByText("Créer une carte de conférence accessible")).toBeVisible();
  await expect(preview.locator("pre")).toContainText("<main>");
  await expect(preview.locator(".home-workshop__render")).toContainText("PulsaConf");
  await expect(page.getByRole("link", { name: /Premier exercice HTML · ~15 min/ })).toHaveAttribute("href", "/learn/html/html-getting-started/html-00-what-html-does");
  await expect(page.locator(".home-path-card")).toHaveCount(3);
  await expect(page.locator(".home-path-card").first()).toHaveAttribute("href", /\/learn\/tools\//);
  await expect(page.locator(".home-method__steps")).toHaveCSS("list-style-type", "none");
  const [red, green, blue] = await page.locator(".home-method").evaluate((element) => getComputedStyle(element).backgroundColor.match(/\d+/g).map(Number));
  expect(blue, "the method section should use the brand's indigo family rather than a green surface").toBeGreaterThan(green + 15);
  expect(blue).toBeGreaterThan(red + 15);

  await page.getByRole("button", { name: "Passer en anglais" }).click();
  await expect(page.getByRole("heading", { level: 1, name: /Build a real web page.*Understand every line/ })).toBeVisible();
  const englishPreview = page.getByRole("figure", { name: "Illustrated PulsaTeach workshop example" });
  await expect(englishPreview.getByText("Build an accessible conference card")).toBeVisible();
  await expect(englishPreview.locator(".home-workshop__render")).toContainText("CSS workshop");
});

test("the homepage remains readable and actionable at small, intermediate and desktop widths", async ({ page }) => {
  for (const width of [320, 375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(overflow, `${width}px horizontal overflow`).toBe(false);
    const firstAction = page.getByRole("link", { name: /Premier exercice HTML · ~15 min/ });
    await expect(firstAction).toBeVisible();
    if (width <= 375) expect((await firstAction.boundingBox()).y, `${width}px first action`).toBeLessThan(800);
    await expect(page.locator(".home-workshop__render")).toBeVisible();
  }
});
