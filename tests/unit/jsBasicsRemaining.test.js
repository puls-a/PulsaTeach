import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const lessons = javascriptTrack.modules.find((item) => item.id === "js-basics").lessons;
const variables = lessons.find((item) => item.id === "js-01-variables");
const strings = lessons.find((item) => item.id === "js-01-strings-template");
const consoleLesson = lessons.find((item) => item.id === "js-01-errors-console");

function run(code, expression) {
  try { return Boolean(new Function(`${code}\n${expression}`)()); }
  catch { return false; }
}

function capturedLogs(code) {
  const entries = [];
  const fakeConsole = Object.fromEntries(["log", "warn"].map((level) => [level, (...args) => entries.push({ level, message: args.join(" ") })]));
  new Function("console", code)(fakeConsole);
  return entries;
}

describe("JavaScript basics variables, strings and logs", () => {
  test("keeps beginner artifacts bilingual; solutions work and starters fail", () => {
    for (const lesson of [variables, strings, consoleLesson]) {
      for (const locale of ["fr", "en"]) {
        const solution = resolveLocaleValue(lesson.solution, locale);
        const starter = resolveLocaleValue(lesson.starterCode, locale);
        expect(lesson.brief[locale] && lesson.hint[locale], `${lesson.id} ${locale}`).toBeTruthy();
        if (lesson === consoleLesson) {
          expect(capturedLogs(solution).map((entry) => entry.level), `${locale} log levels`).toEqual(["log", "warn"]);
          expect(capturedLogs(starter), `${locale} starter logs`).toEqual([]);
        } else {
          const checks = lesson.tests.filter((item) => item.type === "jsExpression");
          expect(checks.every((item) => run(solution, item.value)), `${lesson.id} ${locale} solution`).toBe(true);
          expect(checks.some((item) => !run(starter, item.value)), `${lesson.id} ${locale} starter`).toBe(true);
          for (const check of checks) expect(check.label[locale], `${lesson.id} ${locale} feedback`).toBeTruthy();
        }
      }
    }
    expect(strings.solution.en).toContain("has ${xp} XP");
    expect(consoleLesson.solution.en).toContain("Lesson loaded");
    expect(consoleLesson.solution.en).not.toContain("Leçon chargée");
  });

  test("rejects fixed names, fixed XP, wrong arithmetic and swapped console levels", () => {
    const mutations = [
      [variables, "price * quantity", "price + quantity"],
      [strings, "${name} possède", "Maya possède"],
      [strings, "${xp} XP", "120 XP"]
    ];
    for (const [lesson, source, replacement] of mutations) {
      const code = resolveLocaleValue(lesson.solution, "fr");
      const broken = code.replace(source, replacement);
      expect(broken, lesson.id).not.toBe(code);
      expect(lesson.tests.some((check) => check.type === "jsExpression" && !run(broken, check.value)), `${lesson.id}: ${source}`).toBe(true);
    }
    for (const locale of ["fr", "en"]) {
      const solution = resolveLocaleValue(consoleLesson.solution, locale);
      const wrong = solution.replace("console.warn", "console.log");
      expect(capturedLogs(wrong).map((entry) => entry.level)).toEqual(["log", "log"]);
      expect(capturedLogs(solution)[0].message).toContain("JavaScript");
    }
  });
});
