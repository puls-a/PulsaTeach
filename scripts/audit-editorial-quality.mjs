import { learningTracks } from "../src/content/allTrackRegistry.js";
import { findMissingFrenchAccents } from "./french-text-check.mjs";

const mojibakePattern = /Ã|Â|â€™|â€œ|â€|ðŸ/;
const genericFragments = [
  "Coder une étape courte",
  "Lancer les tests",
  "Expliquer la décision",
  "La solution reste originale",
  "Valider avec une preuve automatisée",
  "Identifier la cible",
  "Relancer les tests",
  "Motif utilisé comme preuve dans cette étape"
];

const failures = [];
const warnings = [];

for (const track of learningTracks) {
  const lessons = track.modules.flatMap((module) => module.lessons.map((lesson) => ({ module, lesson })));
  const introductions = new Map();
  const paragraphCounts = new Map();

  for (const { module, lesson } of lessons) {
    const label = `${track.id}/${module.id}/${lesson.id}`;
    const serialized = JSON.stringify(lesson);

    if (mojibakePattern.test(serialized)) {
      failures.push(`${label}: contient du texte mal encodé (mojibake).`);
    }
    if (["html", "css", "javascript"].includes(track.id)) {
      const frenchText = [lesson.title?.fr, lesson.brief?.fr, lesson.course?.fr?.introduction,
        ...(lesson.course?.fr?.sections || []).flatMap((section) => [section.title, ...(section.paragraphs || [])]),
        ...(lesson.course?.fr?.vocabulary || []).flat(), ...(lesson.guide?.fr?.objectives || []),
        ...(lesson.guide?.fr?.steps || []), ...(lesson.guide?.fr?.mistakes || []),
        ...(lesson.pedagogy?.fr?.objectives || []), ...(lesson.pedagogy?.fr?.hints || []),
        ...((lesson.questions || []).flatMap((question) => [question.prompt?.fr, ...(question.choices || []).map((choice) => choice.label?.fr)]))
      ].filter((value) => typeof value === "string").join(" ");
      const typos = findMissingFrenchAccents(frenchText);
      if (typos.length) failures.push(`${label}: accents français manquants (${typos.join(", ")}).`);
    }

    const intro = lesson.course?.fr?.introduction;
    if (intro) introductions.set(intro, (introductions.get(intro) || 0) + 1);

    const sections = lesson.course?.fr?.sections || [];
    const paragraphs = sections.flatMap((section) => section.paragraphs || []);
    for (const paragraph of paragraphs) {
      const normalized = String(paragraph).replace(/\s+/g, " ").trim();
      if (normalized.length >= 60) paragraphCounts.set(normalized, (paragraphCounts.get(normalized) || 0) + 1);
    }
    const paragraphWords = paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length;
    if (lesson.type !== "quiz" && paragraphWords < 55) {
      warnings.push(`${label}: cours trop court (${paragraphWords} mots dans les paragraphes).`);
    }

    const genericHits = genericFragments.filter((fragment) => serialized.includes(fragment));
    if (genericHits.length >= 3) {
      warnings.push(`${label}: formulation encore trop mécanique (${genericHits.slice(0, 3).join(", ")}).`);
    }

    if (lesson.type === "project") {
      const rubric = lesson.rubric?.fr || [];
      if (rubric.some((item) => item.length < 18)) {
        warnings.push(`${label}: rubric projet trop courte, critères à rendre plus évaluables.`);
      }
    }
  }

  const repeatedIntroductions = [...introductions.entries()].filter(([, count]) => count > 1);
  for (const [intro, count] of repeatedIntroductions.slice(0, 5)) {
    warnings.push(`${track.id}: introduction répétée ${count} fois: "${intro.slice(0, 90)}"`);
  }

  if (track.id === "html") {
    const overusedParagraphs = [...paragraphCounts.entries()].filter(([, count]) => count > 8);
    for (const [paragraph, count] of overusedParagraphs) {
      failures.push(`${track.id}: paragraphe pédagogique dupliqué ${count} fois: "${paragraph.slice(0, 100)}"`);
    }
  }
}

if (failures.length) {
  console.error(`Editorial quality audit failed:\n${failures.join("\n")}`);
  process.exit(1);
}

const warningLimit = Number(process.env.EDITORIAL_WARNING_LIMIT ?? 0);
if (warnings.length > warningLimit) {
  console.error(`Editorial quality audit failed: ${warnings.length} warnings, limit is ${warningLimit}.`);
  console.error(warnings.slice(0, 80).join("\n"));
  process.exit(1);
}

console.log(`Editorial quality audit passed: no mojibake, ${warnings.length} editorial warnings tracked for rewrite batches.`);
if (warnings.length) {
  console.log(warnings.slice(0, 25).join("\n"));
}
