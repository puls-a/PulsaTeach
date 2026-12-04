import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { evaluateQuestion } from "../../src/features/quizzes/quizEngine.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-arrays");
const practice = module.lessons.filter((lesson) => lesson.type === "js");
const quiz = module.lessons.find((lesson) => lesson.type === "quiz");
const project = module.lessons.find((lesson) => lesson.type === "project");

function run(code, expression) {
  try { return Boolean(new Function(`${code}\n${expression}`)()); }
  catch { return false; }
}

describe("JavaScript arrays module", () => {
  test("preserves routes and validates changing inputs in French and English", () => {
    expect(module.lessons.map((lesson) => lesson.id)).toEqual([
      "js-03-arrays", "js-03-map", "js-03-filter-manual", "js-03-arrays-quiz", "js-03-arrays-project"
    ]);
    for (const lesson of [...practice, project]) {
      const checks = lesson.tests.filter((item) => item.type === "jsExpression");
      expect(checks.length, lesson.id).toBeGreaterThan(0);
      for (const locale of ["fr", "en"]) {
        const solution = resolveLocaleValue(lesson.solution, locale);
        const starter = resolveLocaleValue(lesson.starterCode, locale);
        expect(checks.every((check) => run(solution, check.value)), `${lesson.id} ${locale} solution`).toBe(true);
        expect(checks.some((check) => !run(starter, check.value)), `${lesson.id} ${locale} starter`).toBe(true);
        expect(lesson.brief[locale] && lesson.hint[locale], `${lesson.id} ${locale} guidance`).toBeTruthy();
        for (const check of checks) expect(check.label[locale], `${lesson.id} ${locale} feedback`).toBeTruthy();
        if (locale === "en") expect(starter, lesson.id).not.toMatch(/Filtre|Extrait|réussis|positif/);
      }
    }
  });

  test("rejects fixed lists, wrong predicates, incorrect mapping, and mutation-prone shortcuts", () => {
    const mutations = [
      [practice[0], "course.track === 'html'", "course.track === 'css'"],
      [practice[0], "return courses.filter((course) => course.track === 'html')", "return [{ track: 'html' }]"],
      [practice[1], "course.title", "'HTML'"],
      [practice[2], "course.passed === true", "course.passed !== true"],
      [project, "n > 0", "n >= 0"],
      [project, "n * 2", "n + 2"]
    ];
    for (const [lesson, source, replacement] of mutations) {
      const solution = resolveLocaleValue(lesson.solution, "fr");
      const broken = solution.replace(source, replacement);
      expect(broken, lesson.id).not.toBe(solution);
      expect(lesson.tests.some((check) => check.type === "jsExpression" && !run(broken, check.value)), `${lesson.id}: ${source}`).toBe(true);
    }
  });

  test("quiz contrasts filtering, mapping, order, empty inputs and hardcoding", () => {
    expect(quiz.questions).toHaveLength(6);
    expect(new Set(quiz.questions.map((question) => question.type)).size).toBe(6);
    for (const question of quiz.questions) {
      expect(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en, question.id).toBeTruthy();
      expect(evaluateQuestion(question, question.answer).correct, question.id).toBe(true);
      const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
      if (question.choices.length) expect(answers.every((answer) => question.choices.some((choice) => choice.id === answer && choice.label.fr && choice.label.en)), question.id).toBe(true);
    }
    const byId = (suffix) => quiz.questions.find((question) => question.id.endsWith(suffix));
    expect(evaluateQuestion(byId("filter"), "all").correct).toBe(false);
    expect(evaluateQuestion(byId("map"), "reverse").correct).toBe(false);
    expect(evaluateQuestion(byId("methods"), ["map", "sort"]).correct).toBe(false);
    expect(evaluateQuestion(byId("empty"), "false").correct).toBe(false);
    expect(evaluateQuestion(byId("chain"), "filter").correct).toBe(false);
    expect(evaluateQuestion(byId("hardcode"), "fine").correct).toBe(false);
  });
});
