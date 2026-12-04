import { expect, test } from "@playwright/test";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-arrays");

async function openEditor(page, lesson, testInfo) {
  await page.goto(`/learn/javascript/${module.id}/${lesson.id}`, { waitUntil: "networkidle" });
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  return page.getByRole("textbox", { name: /Éditeur de code PulsaTeach|PulsaTeach code editor/ });
}

test("mapping a fixed title fails before a data-dependent solution succeeds", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-03-map");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.replace("course.title", "'HTML'"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/map conserve les titres dans l'ordre|map preserves title order/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});

test("list project refuses zero as positive then accepts filtered doubling", async ({ page }, testInfo) => {
  const lesson = module.lessons.find((item) => item.id === "js-03-arrays-project");
  const editor = await openEditor(page, lesson, testInfo);
  await editor.fill(lesson.solution.replace("n > 0", "n >= 0"));
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(/Deux listes différentes sont filtrées|Different inputs are filtered/)).toBeVisible();
  if (testInfo.project.name === "mobile-chromium") await page.getByRole("tab", { name: /Coder|Code/ }).click();
  await editor.fill(lesson.solution);
  await page.getByRole("button", { name: /Vérifier mon code|Check my code/ }).click();
  await expect(page.getByText(`${lesson.tests.length}/${lesson.tests.length}`, { exact: true })).toBeVisible();
});
