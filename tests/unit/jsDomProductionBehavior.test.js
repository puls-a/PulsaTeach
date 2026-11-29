// @vitest-environment jsdom
import { JSDOM } from "jsdom";
import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { validateLesson } from "../../src/lessonRuntime.js";
import { resolveLocaleValue } from "../../src/localeValue.js";
import { runDomScenario } from "../../src/security/domScenario.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-dom-production");
const lessons = module.lessons.filter((item) => item.type === "dom");

function scenarios(lesson, source) {
  return lesson.tests.filter((item) => item.type === "domScenario").map((item) => {
    let pass = false;
    try {
      const dom = new JSDOM(source, { runScripts: "dangerously", url: "https://pulsateach.local/", beforeParse(window) { let id = 0; window.crypto.randomUUID = () => `test-task-${++id}`; } });
      pass = runDomScenario(dom.window.document, item.value) === true;
      dom.window.close();
    } catch { /* Invalid learner code must fail, not throw from the validator. */ }
    return { scenario: item.value, pass };
  });
}

async function checks(lesson, source, locale) {
  return validateLesson(lesson, source, locale, [], scenarios(lesson, source));
}

describe("production DOM behavioral checks", () => {
  test("both localized solutions pass and starters fail with actionable labels", async () => {
    expect(lessons.map((item) => item.id)).toEqual(["js-hardening-accessible-modal", "js-hardening-task-renderer"]);
    for (const lesson of lessons) {
      expect(lesson.tests.some((item) => item.type === "domScenario")).toBe(true);
      expect(lesson.tests.every((item) => ["selector", "exactSelector", "domScenario"].includes(item.type))).toBe(true);
      for (const locale of ["fr", "en"]) {
        const solutionCode = resolveLocaleValue(lesson.solution, locale);
        const solution = await checks(lesson, solutionCode, locale);
        expect(solution.every((item) => item.pass), `${lesson.id} ${locale}: ${solution.filter((item) => !item.pass).map((item) => item.label).join(", ")}`).toBe(true);
        const starter = await checks(lesson, resolveLocaleValue(lesson.starterCode, locale), locale);
        expect(starter.some((item) => item.type === "domScenario" && !item.pass), `${lesson.id} ${locale} starter`).toBe(true);
        expect(lesson.tests.filter((item) => item.type === "domScenario").every((item) => item.label[locale]), `${lesson.id} ${locale} feedback`).toBe(true);
        if (locale === "en") {
          expect(solutionCode).not.toMatch(/Ouvrir|Fermer|Aide|Tâche|Terminer|Supprimer|Ajoute/);
          expect(resolveLocaleValue(lesson.starterCode, locale)).not.toMatch(/Ouvrir|Fermer|Aide|Tâche|Ajoute/);
        }
      }
    }
  });

  test("markup and keyword soup cannot pass a missing interaction", async () => {
    for (const lesson of lessons) {
      const source = resolveLocaleValue(lesson.solution, "fr").replace(/<script>[\s\S]*?<\/script>/, "<script>/* querySelector addEventListener focus click toggle createElement status */</script>");
      const results = await checks(lesson, source, "fr");
      expect(results.filter((item) => ["selector", "exactSelector"].includes(item.type)).every((item) => item.pass), lesson.id).toBe(true);
      expect(results.some((item) => item.type === "domScenario" && !item.pass), lesson.id).toBe(true);
    }
  });

  test("duplicating a full solution is not accepted as one dialog or task form", async () => {
    for (const lesson of lessons) {
      const source = resolveLocaleValue(lesson.solution, "fr");
      const results = await checks(lesson, source + source, "fr");
      expect(results.some((item) => item.type === "exactSelector" && !item.pass), lesson.id).toBe(true);
    }
  });

  test("rejects missing focus return, HTML injection, and accidental task deletion", async () => {
    const modal = lessons[0];
    const task = lessons[1];
    const mutations = [
      [modal, "openButton.focus();", "void 0;", "modal-escape"],
      [task, "label.textContent = task.title;", "label.innerHTML = task.title;", "task-escape-html"],
      [task, "else if (button.dataset.action === 'remove')", "else", "task-unknown-action"],
      [task, "if (!task) return;", "if (!task) state.tasks = [];", "task-bogus-id"]
    ];
    for (const [lesson, original, replacement, scenario] of mutations) {
      const originalSource = resolveLocaleValue(lesson.solution, "fr");
      const source = originalSource.replace(original, replacement);
      expect(source, scenario).not.toBe(originalSource);
      const results = await checks(lesson, source, "fr");
      expect(results.find((item) => item.value === scenario)?.pass, scenario).toBe(false);
    }
  });
});
