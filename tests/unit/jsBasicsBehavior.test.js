import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { evaluateQuestion } from "../../src/features/quizzes/quizEngine.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-basics");
const conditional = module.lessons.find((item) => item.id === "js-01-conditionals");
const quiz = module.lessons.find((item) => item.id === "js-01-types-quiz");
const project = module.lessons.find((item) => item.id === "js-01-basics-project");

function run(code, expression) {
  try { return Boolean(new Function(`${code}\n${expression}`)()); }
  catch { return false; }
}

describe("JavaScript basics boundary and receipt", () => {
  test("keeps public IDs and proves both solutions while both starters fail usefully", () => {
    expect(module.lessons.map((lesson) => lesson.id)).toEqual([
      "js-01-variables", "js-01-conditionals", "js-01-strings-template", "js-01-errors-console", "js-01-types-quiz", "js-01-basics-project"
    ]);
    for (const lesson of [conditional, project]) {
      const scenarios = lesson.tests.filter((check) => check.type === "jsExpression");
      expect(scenarios.length, lesson.id).toBeGreaterThanOrEqual(2);
      for (const locale of ["fr", "en"]) {
        const solution = resolveLocaleValue(lesson.solution, locale);
        const starter = resolveLocaleValue(lesson.starterCode, locale);
        expect(scenarios.every((check) => run(solution, check.value)), `${lesson.id} ${locale} solution`).toBe(true);
        expect(scenarios.some((check) => !run(starter, check.value)), `${lesson.id} ${locale} starter`).toBe(true);
        expect(lesson.brief[locale] && lesson.hint[locale], `${lesson.id} ${locale} guidance`).toBeTruthy();
        for (const check of scenarios) expect(check.label[locale], `${lesson.id} ${locale} feedback`).toBeTruthy();
      }
      expect(resolveLocaleValue(lesson.starterCode, "en"), lesson.id).not.toMatch(/Retourne|Compare l'âge|cet achat/);
    }
  });

  test("refuses age equality and receipt hardcoding or shifted thresholds", () => {
    const mutations = [
      [conditional, "age >= 13", "age === 13"],
      [conditional, "age >= 13", "age > 13"],
      [project, "price * qty", "price + qty"],
      [project, "const total = price * qty", "const total = 20"],
      [project, "total >= 20", "total > 20"]
    ];
    for (const [lesson, source, replacement] of mutations) {
      const solution = resolveLocaleValue(lesson.solution, "fr");
      const broken = solution.replace(source, replacement);
      expect(broken).not.toBe(solution);
      expect(lesson.tests.some((check) => check.type === "jsExpression" && !run(broken, check.value)), `${lesson.id}: ${source}`).toBe(true);
    }
  });

  test("asks six localized, distinct questions with plausible wrong answers", () => {
    expect(quiz.questions).toHaveLength(6);
    expect(new Set(quiz.questions.map((question) => question.type)).size).toBe(6);
    for (const question of quiz.questions) {
      expect(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en, question.id).toBeTruthy();
      expect(evaluateQuestion(question, question.answer).correct, question.id).toBe(true);
      if (question.choices.length) {
        const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
        expect(answers.every((answer) => question.choices.some((choice) => choice.id === answer && choice.label.fr && choice.label.en)), question.id).toBe(true);
      }
    }
    const byId = (suffix) => quiz.questions.find((question) => question.id.endsWith(suffix));
    expect(evaluateQuestion(byId("boundary"), "false").correct).toBe(false);
    expect(evaluateQuestion(byId("values"), ["zero", "thirteen"]).correct).toBe(false);
    expect(evaluateQuestion(byId("interpolation"), "literal").correct).toBe(false);
    expect(evaluateQuestion(byId("calculation"), "13").correct).toBe(false);
    expect(evaluateQuestion(byId("console"), "true").correct).toBe(false);
    expect(evaluateQuestion(byId("hardcode"), "same").correct).toBe(false);
  });
});
