import { describe, expect, test } from "vitest";
import { jsDebugTraceLesson } from "../../src/content/jsDebugTraceLesson.js";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const lesson = jsDebugTraceLesson;
async function run(code, expression) {
  try { return Boolean(await new Function(`return (async () => { ${code}\n${expression} })()`)()); }
  catch { return false; }
}

describe("debug trace curriculum", () => {
  test("keeps its public route and tests behavior rather than keywords", () => {
    expect(javascriptTrack.modules.find((module) => module.id === "js-dom-production").lessons.find((item) => item.id === lesson.id)).toBe(lesson);
    expect(lesson.tests.every((item) => item.type === "jsExpression")).toBe(true);
    expect(lesson.tests.length).toBeGreaterThanOrEqual(18);
  });

  test("FR and EN starters fail while the solution passes success and failure cases", async () => {
    for (const locale of ["fr", "en"]) {
      const code = resolveLocaleValue(lesson.solution, locale);
      for (const check of lesson.tests) expect(await run(code, check.value), `${locale}: ${check.label[locale]}`).toBe(true);
      const starter = resolveLocaleValue(lesson.starterCode, locale);
      expect((await Promise.all(lesson.tests.map((check) => run(starter, check.value)))).some((pass) => !pass)).toBe(true);
      expect(lesson.course[locale].sections.every((section) => section.example !== code)).toBe(true);
      if (locale === "en") expect(starter).not.toMatch(/Conserve|erreur|ferme/);
    }
  });

  test("rejects lost error details, mutable aliases and missing cleanup", async () => {
    const mutations = [
      ["return structuredClone(result ?? null);", "return result;", "Le résultat ne partage"],
      ["return { error: error?.message ?? String(error), stack: error?.stack ?? '' };", "return null;", "L'exception conserve son message"],
      ["log.groupEnd();", "void 0;", "Le groupe se ferme"],
      ["clock.measure(name, name + ':start', name + ':end');", "void 0;", "L'exception termine aussi"],
      ["Object.freeze([name])", "[name]", "Le callback reçoit"]
    ];
    for (const [original, replacement, title] of mutations) {
      const changed = lesson.solution.replace(original, replacement);
      expect(changed, title).not.toBe(lesson.solution);
      const check = lesson.tests.find((item) => item.label.fr.startsWith(title));
      expect(check, title).toBeDefined();
      expect(await run(changed, check.value), title).toBe(false);
    }
  });
});
