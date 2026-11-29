import { expect, test } from "@playwright/test";
import { jsDebugTraceLesson } from "../../src/content/jsDebugTraceLesson.js";

for (const locale of ["fr", "en"]) {
  test(`debug trace accepts a real result and refuses swallowed errors in ${locale}`, async ({ page }, testInfo) => {
    if (locale === "en") {
      await page.goto("/");
      await page.getByRole("button", { name: "Passer en anglais" }).click();
    }
    await page.goto(`/learn/javascript/js-dom-production/${jsDebugTraceLesson.id}`, { waitUntil: "networkidle" });
    if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: locale === "fr" ? "Coder" : "Code" }).click();
    const editor = page.getByRole("textbox", { name: locale === "fr" ? "Éditeur de code PulsaTeach" : "PulsaTeach code editor" });
    await editor.fill(jsDebugTraceLesson.solution);
    await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
    await expect(page.getByText(`${jsDebugTraceLesson.tests.length}/${jsDebugTraceLesson.tests.length}`, { exact: true })).toBeVisible();
    const broken = jsDebugTraceLesson.solution.replace("return { error: error?.message ?? String(error), stack: error?.stack ?? '' };", "return null;");
    if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: locale === "fr" ? "Coder" : "Code" }).click();
    await editor.fill(broken);
    await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
    await expect(page.getByText(`${jsDebugTraceLesson.tests.length}/${jsDebugTraceLesson.tests.length}`, { exact: true })).toHaveCount(0);
    await expect(page.getByText(locale === "fr" ? /L'exception conserve son message/ : /Thrown error retains its message/)).toBeVisible();
  });
}
