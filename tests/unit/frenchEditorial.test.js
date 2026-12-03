import { describe, expect, test } from "vitest";
import { findMissingFrenchAccents } from "../../scripts/french-text-check.mjs";
import { cssGettingStartedChunk } from "../../src/content/cssTrackFoundationChunk.js";

describe("public French editorial lint", () => {
  test("rejects common missing accents as separate words", () => {
    expect(findMissingFrenchAccents("Ecrire, Verifier, Piege, declaration, Mecanisme, decide.")).toEqual([
      "Ecrire", "Verifier", "Piege", "declaration", "Mecanisme", "decide"
    ]);
    expect(findMissingFrenchAccents("Écrire, Vérifier, Piège, déclaration, Mécanisme, décide.")).toEqual([]);
    expect(findMissingFrenchAccents("préécrire une déclaration")).toEqual([]);
  });

  test("CSS introduction gives localized measurable objectives and a real CSS example", () => {
    const first = cssGettingStartedChunk.modules[0].lessons[0];
    expect(first.guide.fr.objectives[0]).toBe(first.brief.fr);
    expect(first.course.fr.sections[0].example).toMatch(/\.[\w-]+\s*\{[^}]*color:\s*#[0-9a-f]{6}/i);
    expect(first.course.en.sections[0].example).toMatch(/\.[\w-]+\s*\{[^}]*color:\s*#[0-9a-f]{6}/i);
    expect(first.guide.fr.objectives.join(" ")).toContain("Écrire une règle");
    expect(first.course.fr.sections.map((section) => section.title).join(" ")).toContain("Piège fréquent");
  });
});
