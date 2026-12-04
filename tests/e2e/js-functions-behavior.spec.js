import { expect, test } from "@playwright/test";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-functions");

async function openEditor(page, lesson, testInfo) {
  await page.goto(`/learn/javascript/${module.id}/${lesson.id}`, { waitUntil: "networkidle" });
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  return page.getByRole("textbox", { name: /Éditeur de code PulsaTeach|PulsaTeach code editor/ });
}

test("badge exercise rejects a fixed answer and accepts changing both arguments", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-02-parameters");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill("function makeBadge(name, xp) { return 'Maya earned 120 XP'; }");
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/Le badge suit le nom et l'XP pour deux personnes|The badge follows the name and XP for two people/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});

test("getLevel refuses an off-by-one boundary then accepts the correct solution", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-02-functions");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.replace("score < 100", "score <= 100"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/100 inclus et 499 sont Builder|100 inclusive and 499 are Builder/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});
