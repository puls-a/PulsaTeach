import { expect, test } from "@playwright/test";

test("learner HTML cannot reach app cookies, storage or its parent DOM", async ({ page }, testInfo) => {
  await page.goto("/learn/html/html-getting-started/html-00-what-html-does", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    localStorage.setItem("preview-isolation-canary", "private-parent-data");
    document.cookie = "preview-isolation-canary=private-parent-data; SameSite=Lax";
  });
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: "Résultats" }).click();
  const preview = page.frameLocator('iframe[title="PulsaTeach preview"]');
  await expect(preview.locator("body")).toBeVisible();
  const isolation = await preview.locator("body").evaluate(() => {
    const blocked = (read) => { try { read(); return false; } catch (error) { return error.name === "SecurityError"; } };
    return {
      parentDom: blocked(() => window.parent.document.cookie),
      parentStorage: blocked(() => window.parent.localStorage.getItem("preview-isolation-canary")),
      ownStorage: blocked(() => window.localStorage.getItem("preview-isolation-canary")),
      ownCookie: blocked(() => document.cookie)
    };
  });
  expect(isolation).toEqual({ parentDom: true, parentStorage: true, ownStorage: true, ownCookie: true });
});
