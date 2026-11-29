// @vitest-environment jsdom
import { webcrypto } from "node:crypto";
import { JSDOM } from "jsdom";
import { describe, expect, test } from "vitest";
import { javascriptTrack } from "../../src/content/javascriptTrack.js";
import { createPreview, getPreviewKind } from "../../src/lessonRuntime.js";
import { resolveLocaleValue } from "../../src/localeValue.js";
import { runDomScenario } from "../../src/security/domScenario.js";

const project = javascriptTrack.modules.find((module) => module.id === "js-dom-production").lessons.find((lesson) => lesson.id === "js-hardening-final-lab");

async function runExpression(source, expression) {
  const storage = new Map();
  const localStorage = { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, String(value)) };
  const console = { group() {}, groupEnd() {}, table() {} };
  try { return Boolean(await new Function("document", "localStorage", "crypto", "console", `return (async () => { ${source}\n${expression} })()`)(undefined, localStorage, webcrypto, console)); }
  catch { return false; }
}

function runScenario(source, scenario, locale = "fr") {
  try {
    const dom = new JSDOM(createPreview(project, source, locale), { runScripts: "dangerously", url: "https://pulsateach.local/", beforeParse(window) { let id = 0; window.crypto.randomUUID = () => `project-task-${++id}`; } });
    const pass = runDomScenario(dom.window.document, scenario) === true;
    dom.window.close();
    return pass;
  } catch { return false; }
}

describe("production DOM capstone", () => {
  test("keeps the published ID and offers an executable DOM preview", () => {
    expect(project.type).toBe("project");
    expect(getPreviewKind(project)).toBe("dom");
    expect(project.rubric.fr).toHaveLength(4);
    expect(project.rubric.en).toHaveLength(4);
    expect(project.tests.every((item) => ["jsExpression", "domScenario"].includes(item.type))).toBe(true);
  });

  test("FR and EN solutions pass data and DOM scenarios while starters fail", async () => {
    for (const locale of ["fr", "en"]) {
      const solution = resolveLocaleValue(project.solution, locale);
      const starter = resolveLocaleValue(project.starterCode, locale);
      for (const check of project.tests) {
        const pass = check.type === "domScenario" ? runScenario(solution, check.value, locale) : await runExpression(solution, check.value);
        expect(pass, `${locale}: ${check.label[locale]}`).toBe(true);
      }
      expect(await runExpression(starter, project.tests[0].value)).toBe(false);
      expect(runScenario(starter, "task-add", locale)).toBe(false);
      if (locale === "en") expect(solution).not.toMatch(/Tâche|Terminer|Supprimer|tâche\(s\)|Ajoute/);
      expect(project.course[locale].sections.every((section) => section.example !== solution)).toBe(true);
    }
  });

  test("rejects silent HTTP failure, swallowed trace, injected markup and unknown actions", async () => {
    const solution = project.solution.fr;
    const mutations = [
      ["if (!response.ok) throw new Error('HTTP ' + response.status);", "if (!response.ok) return state;", "L'échec HTTP", "jsExpression"],
      ["return { error: error?.message ?? String(error), stack: error?.stack ?? '' };", "return null;", "La trace d'échec", "jsExpression"],
      ["label.textContent = task.title;", "label.innerHTML = task.title;", "task-escape-html", "domScenario"],
      ["else if (button.dataset.action === 'remove')", "else", "task-unknown-action", "domScenario"]
    ];
    for (const [before, after, target, type] of mutations) {
      const changed = solution.replace(before, after);
      expect(changed, target).not.toBe(solution);
      const check = project.tests.find((item) => item.type === type && (type === "domScenario" ? item.value === target : item.label.fr.startsWith(target)));
      expect(check, target).toBeDefined();
      const pass = type === "domScenario" ? runScenario(changed, check.value) : await runExpression(changed, check.value);
      expect(pass, target).toBe(false);
    }
  });
});
