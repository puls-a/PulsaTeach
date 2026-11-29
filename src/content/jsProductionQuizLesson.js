import { getPedagogy } from "./pedagogy.js";
import { quizLesson } from "./trackBuilders.js";

const T = (fr, en) => ({ fr, en });
const options = (items) => items.map(([id, fr, en]) => ({ id, label: T(fr, en) }));

const title = T("Quiz : DOM en production", "Quiz: production DOM");
const brief = T("Décide comment une modale, une liste interactive et une trace de debug restent utilisables après une action ou un échec.", "Decide how a dialog, interactive list, and debug trace stay usable after an action or a failure.");

const questions = [
  {
    id: "js-hardening-production-quiz-modal", type: "single",
    prompt: T("La modale se ferme avec Escape. Où placer le focus ensuite ?", "The dialog closes with Escape. Where should focus go next?"),
    choices: options([["trigger", "Sur le bouton qui a ouvert la modale", "On the button that opened the dialog"], ["body", "Sur body, sans repère", "On body, without a cue"], ["hidden", "Sur le bouton Fermer maintenant masqué", "On the now-hidden Close button"]]),
    answer: "trigger", explanation: T("Le retour au déclencheur permet de reprendre le parcours clavier au bon endroit.", "Returning to the trigger lets keyboard users resume where they left off.")
  },
  {
    id: "js-hardening-production-quiz-list", type: "multiple",
    prompt: T("Une liste de tâches reçoit une saisie utilisateur. Quelles décisions évitent une injection et permettent des actions fiables ?", "A task list receives user input. Which choices prevent injection and keep actions reliable?"),
    choices: options([["text", "Insérer le titre avec textContent", "Insert the title with textContent"], ["delegate", "Déléguer les clics à la liste avec une cible identifiée", "Delegate clicks to the list using an identified target"], ["html", "Concaténer la saisie dans innerHTML", "Concatenate user input into innerHTML"], ["index", "Identifier une tâche par sa position après chaque suppression", "Identify a task by its position after every deletion"]]),
    answer: ["text", "delegate"], explanation: T("textContent traite la saisie comme des données ; une cible stable conserve le bon élément malgré le rendu.", "textContent treats input as data; a stable target preserves the right item across renders.")
  },
  {
    id: "js-hardening-production-quiz-storage", type: "true-false",
    prompt: T("Vrai ou faux : si localStorage refuse l'écriture, le gestionnaire peut continuer à annoncer l'action sans planter.", "True or false: if localStorage rejects a write, the handler can still announce the action without crashing."),
    choices: options([["true", "Vrai", "True"], ["false", "Faux", "False"]]), answer: "true",
    explanation: T("Une sauvegarde locale peut échouer ; capture cette erreur et garde un statut compréhensible.", "Local saving can fail; catch that error and keep a meaningful status.")
  },
  {
    id: "js-hardening-production-quiz-order", type: "ordering",
    prompt: T("Ordonne l'ouverture d'une modale utilisable au clavier.", "Order the steps for opening a keyboard-usable dialog."),
    choices: options([["remember", "Conserver le bouton déclencheur", "Keep track of the trigger button"], ["reveal", "Rendre la modale visible", "Reveal the dialog"], ["announce", "Annoncer l'état ouvert", "Announce its open state"], ["focus", "Placer le focus dans la modale", "Move focus into the dialog"]]),
    answer: ["remember", "reveal", "announce", "focus"], explanation: T("Le focus doit aller vers un contrôle visible, avec un retour prévu vers le déclencheur.", "Focus must move to a visible control, with a planned return to the trigger.")
  },
  {
    id: "js-hardening-production-quiz-code", type: "code-reading",
    prompt: T("Quel geste permet à un seul écouteur de traiter les nouveaux boutons de tâches ?", "Which operation lets one listener handle newly rendered task buttons?"),
    choices: options([["closest", "event.target.closest('button[data-action]') sur le parent liste", "event.target.closest('button[data-action]') on the list parent"], ["first", "document.querySelector('button') sur la page entière", "document.querySelector('button') across the whole page"], ["once", "Un listener uniquement sur le premier bouton", "A listener only on the first button"]]),
    answer: "closest", explanation: T("La délégation retrouve le bouton de l'action depuis la cible du clic, même après un nouveau rendu.", "Delegation finds the action button from the click target, even after a rerender.")
  },
  {
    id: "js-hardening-production-quiz-trace", type: "error-identification",
    prompt: T("traceScenario masque une exception en retournant null sans aucun détail. Quel diagnostic est juste ?", "traceScenario hides an exception by returning null with no details. What is the right diagnosis?"),
    choices: options([["lost", "La cause et la stack sont perdues pour le diagnostic", "The cause and stack are lost for diagnosis"], ["safe", "L'absence de détails prouve que le scénario a réussi", "Lack of details proves the scenario succeeded"], ["speed", "C'est une simple optimisation de vitesse", "It is merely a speed optimization"]]),
    answer: "lost", explanation: T("Une trace utile garde un message d'erreur sans afficher de données personnelles superflues.", "A useful trace retains an error message without exposing unnecessary personal data.")
  },
  {
    id: "js-hardening-production-quiz-open", type: "short-open",
    prompt: T("Nomme la touche qui ferme la modale et rend le focus au bouton d'ouverture.", "Name the key that closes the dialog and returns focus to its trigger."),
    choices: [], answer: T(["Escape"], ["Escape"]), keywords: ["Escape"],
    explanation: T("Escape ferme la modale ; le code rend ensuite le focus au déclencheur.", "Escape closes the dialog; the code then returns focus to the trigger.")
  }
];

const course = {
  fr: { introduction: brief.fr, sections: [
    { title: "Focus de la modale", paragraphs: ["Un bouton ouvre la modale et reçoit à nouveau le focus après Escape.", "Ne place jamais le focus dans une zone masquée."], example: "trigger.focus();" },
    { title: "Liste et données", paragraphs: ["Le texte de l'utilisateur est une donnée, pas du HTML exécutable.", "Une délégation sur la liste garde les boutons nouvellement créés utilisables."], example: "label.textContent = task.title;" },
    { title: "Panne et trace", paragraphs: ["Une sauvegarde refusée ne doit pas interrompre le statut visible.", "Une exception de trace conserve une raison utile plutôt que null sans explication."] }
  ], vocabulary: [["retour de focus", "Replacer le focus au déclencheur après fermeture."], ["délégation", "Écouter un parent stable pour gérer des descendants dynamiques."], ["trace d'erreur", "Conserver la cause d'un échec pour pouvoir le diagnostiquer."]], check: ["Je sais replacer le focus après Escape.", "Je distingue textContent et innerHTML pour la saisie.", "Je conserve un diagnostic après un échec."] },
  en: { introduction: brief.en, sections: [
    { title: "Dialog focus", paragraphs: ["The trigger opens the dialog and regains focus after Escape.", "Never move focus into a hidden region."], example: "trigger.focus();" },
    { title: "List and data", paragraphs: ["User text is data, not executable HTML.", "Delegation on the list keeps newly created buttons usable."], example: "label.textContent = task.title;" },
    { title: "Failure and trace", paragraphs: ["A rejected storage write must not interrupt visible status.", "A trace exception keeps a useful reason instead of an unexplained null."] }
  ], vocabulary: [["focus return", "Return focus to the trigger when a dialog closes."], ["delegation", "Listen on a stable parent to handle dynamic descendants."], ["error trace", "Retain a failure cause for diagnosis."]], check: ["I can restore focus after Escape.", "I can distinguish textContent from innerHTML for user input.", "I preserve a diagnosis after failure."] }
};
const guide = {
  fr: { prerequisites: ["Connaître les événements et le DOM.", "Avoir vu une modale et une liste dynamique."], objectives: ["Rendre le focus à son déclencheur.", "Traiter une saisie comme du texte.", "Garder une erreur observable."], steps: ["Imagine l'ouverture et la fermeture au clavier.", "Vérifie les actions après un nouveau rendu.", "Simule un échec de stockage et de trace."], mistakes: ["Dans ce quiz DOM, confondre un élément visible avec un focus réellement restitué.", "Concaténer un titre utilisateur dans innerHTML.", "Masquer une exception sans diagnostic."] },
  en: { prerequisites: ["Know events and the DOM.", "Have seen a dialog and a dynamic list."], objectives: ["Return focus to its trigger.", "Treat input as text.", "Keep a failure observable."], steps: ["Consider opening and closing via keyboard.", "Check actions after rerendering.", "Simulate storage and trace failures."], mistakes: ["In this DOM quiz, confusing a visible element with focus actually being restored.", "Concatenating a user title into innerHTML.", "Hiding an exception without a diagnosis."] }
};

const base = quizLesson({ id: "js-hardening-production-quiz", title: [title.fr, title.en], brief: [brief.fr, brief.en], question: questions[0].prompt, options: questions[0].choices, answer: "trigger", explanation: questions[0].explanation, xp: 35 });
export const jsProductionQuizLesson = { ...base, course, guide, pedagogy: getPedagogy(base.id, { course, guide, title, brief, solution: "trigger.focus();", type: "quiz" }), questions, passingScore: 75, randomizeQuestions: false };
