import { expect, test } from "@playwright/test";

test("local footer never claims an old deployment date", async ({ page }) => {
  await page.goto("/catalog");
  const footer = page.locator("footer");
  await expect(footer).toContainText("Version de développement");
  await expect(footer).not.toContainText("6 juillet 2026 à 15:09");
  await expect(footer.locator("time")).toHaveCount(0);
  await page.getByRole("button", { name: "Passer en anglais" }).click();
  await expect(footer).toContainText("Development build");
});
