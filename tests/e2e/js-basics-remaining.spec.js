import { expect, test } from "@playwright/test";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";

const lessons = javascriptTrack.modules.find((item) => item.id === "js-basics").lessons;

async function openEditor(page, lesson, testInfo) {
  await page.goto(`/learn/javascript/js-basics/${lesson.id}`, { waitUntil: "networkidle" });
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  return page.getByRole("textbox", { name: /Éditeur de code PulsaTeach|PulsaTeach code editor/ });
}

test("the template lesson rejects fixed XP before accepting values from two learners", async ({ page }, testInfo) => {
  const lesson = lessons.find((item) => item.id === "js-01-strings-template");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.fr.replace("${xp} XP", "120 XP"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/Le message suit aussi d'autres noms et XP|The message follows other names and XP values/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution.fr);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Passer en anglais" }).click();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution.en);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});

test("logging the warning as ordinary info fails before the correctly leveled version passes", async ({ page }, testInfo) => {
  const lesson = lessons.find((item) => item.id === "js-01-errors-console");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.fr.replace("console.warn", "console.log"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/L'information et l'avertissement utilisent la bonne sortie console|Information and warning use the correct console levels/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution.fr);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});
