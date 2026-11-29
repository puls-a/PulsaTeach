import { describe, expect, test } from "vitest";
import { jsProductionQuizLesson } from "../../src/content/jsProductionQuizLesson.js";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { evaluateQuestion, normalizeQuizLesson, scoreQuiz } from "../../src/features/quizzes/quizEngine.js";

const lesson = jsProductionQuizLesson;
const quiz = normalizeQuizLesson(lesson);
const correct = Object.fromEntries(quiz.questions.map((question) => [question.id, question.type === "short-open" ? "Escape" : question.answer]));

describe("production DOM assessment", () => {
  test("keeps its published route and tests seven distinct DOM decisions", () => {
    expect(javascriptTrack.modules.find((item) => item.id === "js-dom-production").lessons.at(-1)).toBe(lesson);
    expect(lesson.id).toBe("js-hardening-production-quiz");
    expect(quiz.questions).toHaveLength(7);
    expect(new Set(quiz.questions.map((question) => question.type)).size).toBe(7);
    expect(new Set(quiz.questions.map((question) => question.id)).size).toBe(7);
  });

  test("each answer matches its bilingual question and a plausible wrong action is refused", () => {
    const wrong = ["hidden", ["text", "html"], "false", ["focus", "reveal", "announce", "remember"], "first", "safe", "Tab"];
    for (const [index, question] of quiz.questions.entries()) {
      expect(question.prompt.fr && question.prompt.en && question.explanation.fr && question.explanation.en).toBeTruthy();
      for (const locale of ["fr", "en"]) {
        expect(question.prompt[locale]).not.toMatch(/Quelles stratégies protègent|Which strategies protect/);
        for (const choice of question.choices) expect(choice.label[locale]).toBeTruthy();
      }
      if (question.choices.length) {
        const answers = Array.isArray(question.answer) ? question.answer : [question.answer];
        expect(answers.every((answer) => question.choices.some((choice) => choice.id === answer)), question.id).toBe(true);
      }
      expect(evaluateQuestion(question, correct[question.id]).correct, question.id).toBe(true);
      expect(evaluateQuestion(question, wrong[index]).correct, question.id).toBe(false);
    }
  });

  test("passing requires six answers, with accessible focus and safe rendering assessed", () => {
    expect(scoreQuiz(quiz, correct).passed).toBe(true);
    const oneWrong = { ...correct, [quiz.questions[0].id]: "hidden" };
    expect(scoreQuiz(quiz, oneWrong).passed).toBe(true);
    const twoWrong = { ...oneWrong, [quiz.questions[1].id]: ["text", "html"] };
    expect(scoreQuiz(quiz, twoWrong).passed).toBe(false);
    expect(lesson.course.fr.sections.map((section) => section.title).join(" ")).toMatch(/Focus|Liste|trace/);
    expect(lesson.course.en.sections.map((section) => section.title).join(" ")).toMatch(/focus|List|trace/i);
  });
});
