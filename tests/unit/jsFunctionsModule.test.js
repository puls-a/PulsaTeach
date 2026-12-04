import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { evaluateQuestion } from "../../src/features/quizzes/quizEngine.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const module = javascriptTrack.modules.find((item) => item.id === "js-functions");
const practice = module.lessons.filter((lesson) => lesson.type === "js");
const quiz = module.lessons.find((lesson) => lesson.type === "quiz");
const project = module.lessons.find((lesson) => lesson.type === "project");

function run(code, expression) {
  try { return Boolean(new Function(`${code}\n${expression}`)()); }
  catch { return false; }
}

describe("JavaScript functions module", () => {
  test("keeps public IDs and proves each solution while rejecting each bilingual starter", () => {
    expect(module.lessons.map((lesson) => lesson.id)).toEqual([
      "js-02-functions", "js-02-parameters", "js-02-default-parameters", "js-02-functions-quiz", "js-02-mini-project"
    ]);
    for (const lesson of [...practice, project]) {
      const scenarios = lesson.tests.filter((check) => check.type === "jsExpression");
      expect(scenarios.length, lesson.id).toBeGreaterThanOrEqual(1);
      for (const locale of ["fr", "en"]) {
        const solution = resolveLocaleValue(lesson.solution, locale);
        const starter = resolveLocaleValue(lesson.starterCode, locale);
        expect(scenarios.every((check) => run(solution, check.value)), `${lesson.id} ${locale} solution`).toBe(true);
        expect(scenarios.some((check) => !run(starter, check.value)), `${lesson.id} ${locale} starter`).toBe(true);
        expect(lesson.brief[locale], `${lesson.id} ${locale} brief`).toBeTruthy();
        for (const check of scenarios) expect(check.label[locale], `${lesson.id} ${locale} feedback`).toBeTruthy();
      }
    }
    expect(practice[2].solution.en).toContain("Welcome");
    expect(practice[2].starterCode.en).not.toContain("apprenant");
    expect(practice[2].brief.en).not.toContain("apprenant");
    for (const lesson of practice) {
      expect(lesson.hint.fr, lesson.id).toMatch(/Teste|Appelle|Compare/);
      expect(lesson.hint.en, lesson.id).toMatch(/Test|Call|Compare/);
    }
  });

  test("rejects hardcoded badges and off-by-one function or project thresholds", () => {
    const mutations = [
      [practice[0], "score < 100", "score <= 100"],
      [practice[0], "score < 500", "score <= 500"],
      [practice[1], "name + \" earned \" + xp + \" XP\"", "'Maya earned 120 XP'"],
      [practice[2], "\"Welcome \" + name", "'Welcome Maya'"],
      [project, "score < 50", "score <= 50"],
      [project, "score = 0", "score"]
    ];
    for (const [lesson, source, replacement] of mutations) {
      const solution = resolveLocaleValue(lesson.solution, lesson === practice[2] ? "en" : "fr");
      const broken = solution.replace(source, replacement);
      expect(broken, lesson.id).not.toBe(solution);
      expect(lesson.tests.some((check) => check.type === "jsExpression" && !run(broken, check.value)), `${lesson.id}: ${source}`).toBe(true);
    }
  });

  test("asks six distinct bilingual function questions with working correct and incorrect answers", () => {
    expect(quiz.questions).toHaveLength(6);
    expect(new Set(quiz.questions.map((question) => question.type)).size).toBe(6);
    expect(new Set(quiz.questions.map((question) => question.prompt.en)).size).toBe(6);
    for (const question of quiz.questions) {
      expect(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en, question.id).toBeTruthy();
      const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
      expect(evaluateQuestion(question, question.answer).correct, question.id).toBe(true);
      if (question.choices.length) {
        expect(answers.every((answer) => question.choices.some((choice) => choice.id === answer && choice.label.fr && choice.label.en)), question.id).toBe(true);
      }
    }
    const byId = (suffix) => quiz.questions.find((question) => question.id.endsWith(suffix));
    expect(evaluateQuestion(byId("threshold"), "starter").correct).toBe(false);
    expect(evaluateQuestion(byId("arguments"), ["name", "repeat"]).correct).toBe(false);
    expect(evaluateQuestion(byId("default"), "false").correct).toBe(false);
    expect(evaluateQuestion(byId("return"), "fail").correct).toBe(false);
    expect(evaluateQuestion(byId("upper"), "Builder").correct).toBe(false);
    expect(evaluateQuestion(byId("hardcode"), "valid").correct).toBe(false);
  });
});
