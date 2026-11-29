import { expect, test } from "@playwright/test";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const project = javascriptTrack.modules.find((item) => item.id === "js-dom-production").lessons.find((item) => item.id === "js-hardening-final-lab");

for (const locale of ["fr", "en"]) {
  test(`DOM production lab validates data and a real task interaction in ${locale}`, async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    if (locale === "en") {
      await page.goto("/");
      await page.getByRole("button", { name: "Passer en anglais" }).click();
    }
    await page.goto(`/learn/javascript/js-dom-production/${project.id}`, { waitUntil: "networkidle" });
    if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: locale === "fr" ? "Coder" : "Code" }).click();
    const editor = page.getByRole("textbox", { name: locale === "fr" ? "Éditeur de code PulsaTeach" : "PulsaTeach code editor" });
    await editor.fill("");
    await editor.fill(resolveLocaleValue(project.solution, locale));
    await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
    await expect(page.getByText(`${project.tests.length}/${project.tests.length}`, { exact: true })).toBeVisible({ timeout: 20_000 });
    await page.getByRole("tab", { name: locale === "fr" ? "Aperçu live" : "Live preview" }).click();
    const preview = page.frameLocator('iframe[title="PulsaTeach preview"]');
    const input = preview.getByRole("textbox", { name: locale === "fr" ? "Tâche" : "Task" });
    await input.fill(" Review ");
    await preview.getByRole("button", { name: locale === "fr" ? "Ajouter" : "Add" }).click();
    await expect(preview.locator('#tasks li[data-id]')).toHaveCount(1);
    await expect(preview.locator('#tasks li[data-id]')).toContainText("Review");
    await preview.getByRole("button", { name: locale === "fr" ? "Terminer" : "Complete" }).click();
    await expect(preview.locator('#tasks li[data-id]')).toHaveClass(/is-done/);
  });
}
