import { expect, test } from "@playwright/test";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-basics");

async function openEditor(page, lesson, testInfo) {
  await page.goto(`/learn/javascript/${module.id}/${lesson.id}`, { waitUntil: "networkidle" });
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  return page.getByRole("textbox", { name: /Éditeur de code PulsaTeach|PulsaTeach code editor/ });
}

test("conditionals refuse a hardcoded equality before accepting the whole age range", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-01-conditionals");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.replace("age >= 13", "age === 13"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/13 ans et plus sont acceptés|13 and older are accepted/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});

test("receipt rejects an off-by-one threshold and validates different purchases", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-01-basics-project");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.replace("total >= 20", "total > 20"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/Le seuil de 20 distingue les achats|The 20 threshold separates purchases/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});
