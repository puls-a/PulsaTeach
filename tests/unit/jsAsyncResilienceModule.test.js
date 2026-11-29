import { describe, expect, test } from "vitest";
import { jsAsyncResilienceModule } from "../../src/content/jsAsyncResilienceModule.js";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { evaluateQuestion } from "../../src/features/quizzes/quizEngine.js";
import { resolveLocaleValue } from "../../src/localeValue.js";

const module = jsAsyncResilienceModule;
const practice = module.lessons.filter((lesson) => lesson.type === "js");
const project = module.lessons.find((lesson) => lesson.type === "project");
const quiz = module.lessons.find((lesson) => lesson.type === "quiz");

async function run(code, expression) {
  let timeout;
  try {
    const result = await Promise.race([
      new Function(`return (async () => { ${code}\n${expression} })()`)(),
      new Promise((resolve) => { timeout = setTimeout(() => resolve(false), 100); })
    ]);
    return Boolean(result);
  } catch { return false; }
  finally { clearTimeout(timeout); }
}

describe("async resilience curriculum", () => {
  test("preserves all five public routes and teaches an explicit bounded contract", () => {
    expect(javascriptTrack.modules.filter((item) => item.id === module.id)).toHaveLength(1);
    expect(module.lessons.map((lesson) => lesson.id)).toEqual([
      "js-hardening-fetch-timeout", "js-hardening-load-catalog-state", "js-hardening-parallel-dashboard",
      "js-hardening-api-lab", "js-hardening-async-quiz"
    ]);
    expect(project.tests.every((item) => item.type === "jsExpression")).toBe(true);
  });

  test("FR and EN solutions pass actual success and failure scenarios while starters fail", async () => {
    for (const lesson of [...practice, project]) {
      for (const locale of ["fr", "en"]) {
        const solution = resolveLocaleValue(lesson.solution, locale);
        const starter = resolveLocaleValue(lesson.starterCode, locale);
        for (const assertion of lesson.tests) expect(await run(solution, assertion.value), `${lesson.id} ${locale}: ${assertion.label[locale]}`).toBe(true);
        expect((await Promise.all(lesson.tests.map((assertion) => run(starter, assertion.value)))).some((pass) => !pass), `${lesson.id} ${locale}: starter`).toBe(true);
        expect(lesson.course[locale].sections.every((section) => section.example !== solution), lesson.id).toBe(true);
        expect(lesson.pedagogy[locale].comparison.good.code).not.toBe(solution);
        if (locale === "en") expect(starter).not.toMatch(/Ajoute|Retourne|Relis|Rassemble/);
      }
    }
  });

  test("refuses no abort, silent HTTP errors, stuck loading, excess retries, and missing results", async () => {
    const mutations = [
      [practice[0], "controller.abort()", "void 0"],
      [practice[0], "finally { clearTimeout(timer); }", "finally { /* timer left running */ }"],
      [practice[0], "if (!response.ok) throw new Error('HTTP ' + response.status);", "if (!response.ok) return response;"],
      [practice[1], "finally { state.loading = false; }", "finally { state.loading = true; }"],
      [practice[2], "if (attempt === 1 ||", "if (attempt === 2 ||"],
      [practice[2], "if (attempt === 1 || /^HTTP 4\\d\\d$/.test(error.message)) throw error;", "if (attempt === 1) throw error;"],
      [project, "state.data = await Promise.all(endpoints.map((url) => readJson(url, request)));", "state.data = (await Promise.all(endpoints.map((url) => readJson(url, request)))).slice(0, 2);"],
      [project, "catch (error) { state.error = error.message; }", "catch (error) { state.error = null; }"]
    ];
    for (const [lesson, original, replacement] of mutations) {
      const mutated = lesson.solution.replace(original, replacement);
      expect(mutated, `${lesson.id}: mutation exists`).not.toBe(lesson.solution);
      expect((await Promise.all(lesson.tests.map((assertion) => run(mutated, assertion.value)))).some((pass) => !pass), `${lesson.id}: ${original}`).toBe(true);
    }
  });

  test("quiz checks its own retry and concurrency decisions in both languages", () => {
    expect(quiz.questions).toHaveLength(6);
    expect(new Set(quiz.questions.map((question) => question.type)).size).toBe(6);
    for (const question of quiz.questions) {
      expect(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en).toBeTruthy();
      if (question.choices.length) {
        const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
        expect(answers.every((answer) => question.choices.some((choice) => choice.id === answer)), question.id).toBe(true);
      }
    }
    expect(evaluateQuestion(quiz.questions[0], "stop").correct).toBe(true);
    expect(evaluateQuestion(quiz.questions[0], "retry").correct).toBe(false);
    expect(project.rubric.fr).toHaveLength(4);
    expect(project.rubric.en).toHaveLength(4);
  });
});
