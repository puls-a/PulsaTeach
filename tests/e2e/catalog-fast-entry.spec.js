import { expect, test } from "@playwright/test";

test("guest catalog exposes its public courses without waiting on an API call", async ({ page }) => {
  const catalogRequests = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/catalog") catalogRequests.push(request.url());
  });
  await page.goto("/catalog", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { name: "Trois chemins pour construire ta première page." })).toBeVisible();
  await expect(page.getByRole("region", { name: "Formations disponibles" }).getByRole("article")).toHaveCount(3);
  await expect(page.getByRole("link", { name: "Premier exercice HTML · ~15 min" })).toHaveAttribute("href", "/learn/html/html-getting-started/html-00-what-html-does");
  expect(catalogRequests).toEqual([]);
});

test("signed-in catalog still refreshes its public courses from the API", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("pulsateach-local-session", JSON.stringify({ provider: "local", user: { id: "local-catalog-check", email: "catalog@example.test", user_metadata: { name: "Catalog check" } } }));
  });
  const request = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/catalog");
  await page.goto("/catalog");
  const catalog = await request;
  expect(catalog.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Reprends le prochain travail utile." })).toBeVisible();
  await expect(page.getByRole("region", { name: "Formations disponibles" }).getByRole("article")).toHaveCount(3);
});
