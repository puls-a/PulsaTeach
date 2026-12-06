import { expect, test } from "@playwright/test";

test("the public catalog keeps distinct courses and full-width search across breakpoints", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/catalog", { waitUntil: "networkidle" });
    const cards = page.locator(".home-path-card");
    await expect(cards).toHaveCount(3);
    const colors = await cards.evaluateAll((items) => items.map((item) => getComputedStyle(item).backgroundColor));
    expect(new Set(colors).size, `${width}px course differentiation`).toBe(3);
    await expect(cards.nth(1).getByRole("link", { name: /Voir le programme : HTML interactif/ })).toHaveAttribute("href", "/formations/html");
    const search = page.getByRole("searchbox", { name: "Rechercher une formation" });
    expect((await search.boundingBox()).width, `${width}px search width`).toBeGreaterThan(240);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1), `${width}px overflow`).toBe(false);
  }
});

test("search, empty state and English catalog remain usable with the refreshed cards", async ({ page }) => {
  await page.goto("/catalog", { waitUntil: "networkidle" });
  const search = page.getByRole("searchbox", { name: "Rechercher une formation" });
  await search.fill("HTML");
  await expect(page.locator(".home-path-card")).toHaveCount(1);
  await expect(page.locator(".home-path-card h3")).toHaveText("HTML interactif");
  await search.fill("formation introuvable");
  await expect(page.getByText("Aucune formation ne correspond à cette recherche.")).toBeVisible();
  await page.getByRole("button", { name: "Effacer la recherche" }).click();
  await expect(page.locator(".home-path-card")).toHaveCount(3);
  await page.getByRole("button", { name: "Passer en anglais" }).click();
  await expect(page.getByRole("searchbox", { name: "Search courses" })).toBeVisible();
  await expect(page.locator(".home-path-card").nth(1).getByRole("link", { name: /View curriculum: Interactive HTML/ })).toHaveAttribute("href", "/formations/html");
});
