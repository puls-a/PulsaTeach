// @vitest-environment jsdom
import { JSDOM } from "jsdom";
import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { createPreview, validateLesson } from "../../src/lessonRuntime.js";
import { runDomScenario } from "../../src/security/domScenario.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-dom-forms");
const lessons = module.lessons.filter((item) => item.tests.some((check) => check.type === "domScenario"));

async function evaluate(lesson, code, locale) {
  const dom = new JSDOM(createPreview(lesson, code, locale), { runScripts: "dangerously", url: "https://pulsateach.local/" });
  const scenario = lesson.tests.find((item) => item.type === "domScenario");
  const results = await validateLesson(lesson, code, locale, [], [{ scenario: scenario.value, pass: runDomScenario(dom.window.document, scenario.value) === true }]);
  dom.window.close();
  return results;
}

describe("DOM forms behavioral validation", () => {
  test("all seven published actions pass in FR/EN and their starters fail", async () => {
    expect(lessons).toHaveLength(7);
    for (const lesson of lessons) {
      for (const locale of ["fr", "en"]) {
        const solution = await evaluate(lesson, resolveLocaleValue(lesson.solution, locale), locale);
        expect(solution.every((item) => item.pass), `${lesson.id} ${locale}`).toBe(true);
        const starter = await evaluate(lesson, resolveLocaleValue(lesson.starterCode, locale), locale);
        expect(starter.some((item) => item.type === "domScenario" && !item.pass), `${lesson.id} ${locale} starter`).toBe(true);
      }
    }
  });

  test("code containing every old keyword but no DOM action fails", async () => {
    for (const lesson of lessons) {
      const markers = lesson.tests.filter((item) => item.type === "contains").map((item) => item.value);
      const bogus = `const ignored = \`${markers.join(" ")}\`;`;
      const results = await evaluate(lesson, bogus, "fr");
      expect(results.filter((item) => item.type === "contains").every((item) => item.pass), lesson.id).toBe(true);
      expect(results.find((item) => item.type === "domScenario")?.pass, lesson.id).toBe(false);
    }
  });
});
