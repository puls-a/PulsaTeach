import { module, quizLesson, projectLesson, jsLesson, domLesson, test } from "./trackBuilders.js";
import { javascriptHardeningModules } from "./javascriptHardeningModules.js";
import { javascriptModules } from "./javascriptModules.js";
import { functionsScopeFlagship } from "./javascriptFunctionsScopeModule.js";

function jsManualQuiz(id, title, risk, proof) {
  const explanation = { fr: `La bonne réponse prouve que ${proof[0]}.`, en: `The right answer proves that ${proof[1]}.` };
  const choices = [
    { id: "proof", label: { fr: "Raisonner et vérifier l'effet", en: "Reason and verify the effect" } },
    { id: "guess", label: { fr: "Deviner au hasard", en: "Guess randomly" } },
    { id: "copy", label: { fr: "Copier sans lire", en: "Copy without reading" } }
  ];
  const prompt = { fr: `Comment éviter ${risk[0]} ?`, en: `How do you avoid ${risk[1]}?` };
  const base = quizLesson({ id, title, brief: [`Diagnostique ${title[0]}.`, `Diagnose ${title[1]}.`], question: prompt, options: choices, answer: "proof", explanation, xp: 30 });

  return {
    ...base,
    questions: [
      { id: `${id}-q1`, type: "single", prompt, choices, answer: "proof", explanation },
      { id: `${id}-q2`, type: "multiple", prompt: { fr: `Quelles preuves valident ${title[0]} ?`, en: `Which evidence validates ${title[1]}?` }, choices: [{ id: "test", label: { fr: "Un test du résultat", en: "An output test" } }, { id: "console", label: { fr: "Une valeur observée dans la console", en: "A value observed in the console" } }, { id: "none", label: { fr: "Aucune exécution", en: "No execution" } }], answer: ["test", "console"], explanation },
      { id: `${id}-q3`, type: "true-false", prompt: { fr: `Vrai ou faux : ${risk[0]} est sans importance.`, en: `True or false: ${risk[1]} does not matter.` }, choices: [{ id: "true", label: { fr: "Vrai", en: "True" } }, { id: "false", label: { fr: "Faux", en: "False" } }], answer: "false", explanation },
      { id: `${id}-q4`, type: "ordering", prompt: { fr: `Ordonne le diagnostic de ${title[0]}.`, en: `Order the diagnosis of ${title[1]}.` }, choices: [{ id: "read", label: { fr: "Lire le contrat", en: "Read the contract" } }, { id: "risk", label: { fr: "Nommer le risque", en: "Name the risk" } }, { id: "fix", label: { fr: "Corriger une cause", en: "Fix one cause" } }, { id: "prove", label: { fr: "Exécuter la preuve", en: "Run the evidence" } }], answer: ["read", "risk", "fix", "prove"], explanation },
      { id: `${id}-q5`, type: "code-reading", prompt: { fr: `Quel risque doit révéler la revue de ${title[0]} ?`, en: `Which risk should the ${title[1]} review expose?` }, choices: [{ id: "risk", label: { fr: risk[0], en: risk[1] } }, { id: "ok", label: { fr: "Aucun risque sans exécuter", en: "No risk without running it" } }, { id: "delete", label: { fr: "Supprimer le scénario", en: "Delete the scenario" } }], answer: "risk", explanation },
      { id: `${id}-q6`, type: "short-open", prompt: { fr: `Quelle assertion prouverait ${proof[0]} ?`, en: `Which assertion would prove that ${proof[1]}?` }, choices: [], answer: ["console", "test", "entrée", "sortie", "input", "output"], explanation }
    ],
    passingScore: 75,
    randomizeQuestions: false
  };
}

function jsFunctionsQuiz() {
  const T = (fr, en) => ({ fr, en });
  const choice = (id, fr, en) => ({ id, label: T(fr, en) });
  const questions = [
    {
      id: "js-02-functions-quiz-threshold", type: "single",
      prompt: T("Que retourne getLevel(100) si Starter couvre les scores inférieurs à 100 et Builder commence à 100 ?", "What does getLevel(100) return if Starter is below 100 and Builder starts at 100?"),
      choices: [choice("starter", "Starter", "Starter"), choice("builder", "Builder", "Builder"), choice("junior", "Pre-junior", "Pre-junior")],
      answer: "builder", explanation: T("100 est inclus dans la tranche Builder.", "100 is included in the Builder range.")
    },
    {
      id: "js-02-functions-quiz-arguments", type: "multiple",
      prompt: T("Quels appels permettent de prouver séparément que makeBadge utilise name ET xp ?", "Which calls independently show that makeBadge uses both name AND xp?"),
      choices: [choice("name", "Changer seulement Maya en Noé", "Change only Maya to Noé"), choice("xp", "Changer seulement 120 XP en 40 XP", "Change only 120 XP to 40 XP"), choice("repeat", "Répéter makeBadge('Maya', 120)", "Repeat makeBadge('Maya', 120)")],
      answer: ["name", "xp"], explanation: T("Varier chaque argument séparément démasque une réponse codée en dur.", "Vary each argument separately to expose a hardcoded answer.")
    },
    {
      id: "js-02-functions-quiz-default", type: "true-false",
      prompt: T("Vrai ou faux : dans greet(name = 'apprenant'), greet(undefined) utilise le même nom par défaut que greet().", "True or false: in greet(name = 'learner'), greet(undefined) uses the same default name as greet()."),
      choices: [choice("true", "Vrai", "True"), choice("false", "Faux", "False")],
      answer: "true", explanation: T("Un argument absent ou undefined déclenche la valeur par défaut.", "An omitted or undefined argument triggers the default value.")
    },
    {
      id: "js-02-functions-quiz-return", type: "code-reading",
      prompt: T("Avec function evaluate(score = 0) { if (score < 50) return 'Fail'; return 'Pass'; }, que vaut evaluate(50) ?", "Given function evaluate(score = 0) { if (score < 50) return 'Fail'; return 'Pass'; }, what is evaluate(50)?"),
      choices: [choice("fail", "Fail", "Fail"), choice("pass", "Pass", "Pass"), choice("undefined", "undefined", "undefined")],
      answer: "pass", explanation: T("50 n'est pas inférieur à 50 ; le second return est exécuté.", "50 is not below 50, so the second return runs.")
    },
    {
      id: "js-02-functions-quiz-upper", type: "fill-blank",
      prompt: T("Si Builder couvre 100 à 499 inclus, quel niveau retourne getLevel(500) ?", "If Builder covers 100 through 499 inclusive, which level does getLevel(500) return?"),
      choices: [], answer: ["Pre-junior"], explanation: T("500 est la première valeur de Pre-junior.", "500 is the first Pre-junior value.")
    },
    {
      id: "js-02-functions-quiz-hardcode", type: "error-identification",
      prompt: T("makeBadge(name, xp) retourne toujours 'Maya earned 120 XP'. Pourquoi ce test unique est-il trompeur ?", "makeBadge(name, xp) always returns 'Maya earned 120 XP'. Why is a single test misleading?"),
      choices: [choice("hardcoded", "La sortie ignore les deux arguments", "The output ignores both arguments"), choice("valid", "La fonction est générale", "The function is reusable"), choice("console", "Il faut seulement ajouter console.log", "It only needs console.log")],
      answer: "hardcoded", explanation: T("Un résultat fixe passe un cas unique mais échoue dès qu'un argument change.", "A fixed output passes one case but fails when either argument changes.")
    }
  ];
  const first = questions[0];
  return { ...quizLesson({ id: "js-02-functions-quiz", title: ["Quiz fonctions", "Functions quiz"], brief: ["Vérifie seuils, paramètres, valeurs par défaut et retours.", "Check boundaries, arguments, defaults, and return values."], question: first.prompt, options: first.choices, answer: first.answer, explanation: first.explanation, xp: 30 }), questions, passingScore: 75, randomizeQuestions: false };
}

function jsArraysQuiz() {
  const T = (fr, en) => ({ fr, en });
  const choice = (id, fr, en) => ({ id, label: T(fr, en) });
  const questions = [
    { id: "js-03-arrays-quiz-filter", type: "single", prompt: T("Quel résultat donne [{track:'css'},{track:'html'}].filter(course => course.track === 'html') ?", "What does [{track:'css'},{track:'html'}].filter(course => course.track === 'html') return?"), choices: [choice("html", "Une liste contenant seulement le cours HTML", "An array containing only the HTML course"), choice("css", "Une liste contenant seulement le cours CSS", "An array containing only the CSS course"), choice("all", "Les deux cours", "Both courses")], answer: "html", explanation: T("filter garde les éléments pour lesquels le prédicat est vrai.", "filter retains items whose predicate is true.") },
    { id: "js-03-arrays-quiz-map", type: "code-reading", prompt: T("Que vaut [{title:'CSS'},{title:'HTML'}].map(course => course.title) ?", "What is [{title:'CSS'},{title:'HTML'}].map(course => course.title)?"), choices: [choice("titles", "['CSS', 'HTML'] dans cet ordre", "['CSS', 'HTML'] in that order"), choice("reverse", "['HTML', 'CSS']", "['HTML', 'CSS']"), choice("objects", "Les objets de départ", "The original objects")], answer: "titles", explanation: T("map transforme chaque élément et conserve son ordre.", "map transforms each element while preserving its order.") },
    { id: "js-03-arrays-quiz-methods", type: "multiple", prompt: T("Quelles affirmations décrivent filter et map sans mutation de la liste source ?", "Which statements describe filter and map without mutating the source array?"), choices: [choice("filter", "filter peut produire moins d'éléments", "filter may produce fewer elements"), choice("map", "map produit un résultat pour chaque élément", "map produces one result per item"), choice("sort", "sort est nécessaire pour extraire les titres", "sort is required to extract titles")], answer: ["filter", "map"], explanation: T("filter sélectionne ; map transforme, sans changer le tableau d'origine.", "filter selects; map transforms without changing the original array.") },
    { id: "js-03-arrays-quiz-empty", type: "true-false", prompt: T("Vrai ou faux : [].filter(() => true) retourne [] sans erreur.", "True or false: [].filter(() => true) returns [] without error."), choices: [choice("true", "Vrai", "True"), choice("false", "Faux", "False")], answer: "true", explanation: T("Une liste vide reste vide après filter.", "Filtering an empty array returns an empty array.") },
    { id: "js-03-arrays-quiz-chain", type: "fill-blank", prompt: T("Pour obtenir les titres des seuls cours réussis : courses.filter(course => course.passed).____(course => course.title). Quelle méthode manque ?", "To get the titles of only passed courses: courses.filter(course => course.passed).____(course => course.title). Which method is missing?"), choices: [], answer: ["map"], explanation: T("Après la sélection par filter, map extrait chaque titre.", "After filter selects courses, map extracts each title.") },
    { id: "js-03-arrays-quiz-hardcode", type: "error-identification", prompt: T("Une solution rend toujours ['HTML','CSS'], même quand les cours reçus sont dans un autre ordre. Quel est le défaut ?", "A solution always returns ['HTML','CSS'] even when the input courses are in another order. What is wrong?"), choices: [choice("fixed", "La sortie est codée en dur au lieu d'utiliser les données", "The output is hardcoded instead of using the input"), choice("fine", "L'ordre des entrées n'a aucune importance", "Input order never matters"), choice("sort", "Il faut trier les données à chaque appel", "The data must always be sorted")], answer: "fixed", explanation: T("Un test avec un autre ordre révèle une transformation fixe.", "A test with another input order reveals a fixed transformation.") }
  ];
  const first = questions[0];
  return { ...quizLesson({ id: "js-03-arrays-quiz", title: ["Quiz tableaux", "Arrays quiz"], brief: ["Distingue sélection, transformation et listes vides.", "Distinguish filtering, mapping, and empty arrays."], question: first.prompt, options: first.choices, answer: first.answer, explanation: first.explanation, xp: 30 }), questions, passingScore: 75, randomizeQuestions: false };
}

function jsBasicsQuiz() {
  const T = (fr, en) => ({ fr, en });
  const choice = (id, fr, en) => ({ id, label: T(fr, en) });
  const questions = [
    { id: "js-01-types-quiz-boundary", type: "single", prompt: T("Si canStart(age) accepte à partir de 13 ans, que vaut canStart(13) ?", "If canStart(age) accepts people aged 13 and above, what is canStart(13)?"), choices: [choice("true", "true", "true"), choice("false", "false", "false"), choice("string", "'13'", "'13'")], answer: "true", explanation: T("La comparaison >= inclut la valeur limite.", "The >= comparison includes the boundary value.") },
    { id: "js-01-types-quiz-values", type: "multiple", prompt: T("Quels appels doivent être refusés si le seuil est 13 ans ?", "Which calls must be rejected when the minimum age is 13?"), choices: [choice("zero", "canStart(0)", "canStart(0)"), choice("twelve", "canStart(12)", "canStart(12)"), choice("thirteen", "canStart(13)", "canStart(13)")], answer: ["zero", "twelve"], explanation: T("0 et 12 sont sous le seuil ; 13 est accepté.", "0 and 12 are below the limit; 13 is accepted.") },
    { id: "js-01-types-quiz-interpolation", type: "code-reading", prompt: T("Avec const name='Maya' et const xp=120, que produit `${name} : ${xp} XP` ?", "With const name='Maya' and const xp=120, what does `${name} : ${xp} XP` produce?"), choices: [choice("value", "Maya : 120 XP", "Maya : 120 XP"), choice("literal", "${name} : ${xp} XP", "${name} : ${xp} XP"), choice("number", "120", "120")], answer: "value", explanation: T("Un template literal remplace chaque interpolation par sa valeur.", "A template literal replaces each interpolation with its value.") },
    { id: "js-01-types-quiz-calculation", type: "fill-blank", prompt: T("Si price vaut 10 et qty vaut 3, quel est le total calculé par price * qty ?", "If price is 10 and qty is 3, what does price * qty evaluate to?"), choices: [], answer: ["30"], explanation: T("La multiplication utilise les deux valeurs sources.", "Multiplication uses both input values.") },
    { id: "js-01-types-quiz-console", type: "true-false", prompt: T("Vrai ou faux : console.log(total) change la valeur stockée dans total.", "True or false: console.log(total) changes the value stored in total."), choices: [choice("true", "Vrai", "True"), choice("false", "Faux", "False")], answer: "false", explanation: T("Afficher une valeur ne la modifie pas.", "Logging a value does not change it.") },
    { id: "js-01-types-quiz-hardcode", type: "error-identification", prompt: T("canStart(age) retourne true seulement quand age === 13. Quel cas révèle le défaut ?", "canStart(age) returns true only when age === 13. Which case exposes the flaw?"), choices: [choice("older", "canStart(14) devrait aussi être true", "canStart(14) should also be true"), choice("same", "canStart(13) suffit à tout prouver", "canStart(13) proves everything"), choice("younger", "canStart(12) devrait être true", "canStart(12) should be true")], answer: "older", explanation: T("Il faut tester le seuil et au-delà, pas seulement 13.", "Test the boundary and values above it, not just 13.") }
  ];
  const first = questions[0];
  return { ...quizLesson({ id: "js-01-types-quiz", title: ["Quiz des bases", "Basics quiz"], brief: ["Vérifie valeurs, seuils et sorties observables.", "Check values, boundaries, and observable results."], question: first.prompt, options: first.choices, answer: first.answer, explanation: first.explanation, xp: 30 }), questions, passingScore: 75, randomizeQuestions: false };
}

function addTest(lesson, check) {
  return { ...lesson, tests: [...lesson.tests, check] };
}

function functionLesson(...args) {
  const lesson = jsLesson(...args);
  const hints = {
    "js-02-functions": ["Teste 99 puis 100, et 499 puis 500 : chaque borne change de tranche.", "Test 99 then 100, and 499 then 500: each boundary changes the range."],
    "js-02-parameters": ["Appelle makeBadge avec un autre nom et une autre XP, puis change un seul argument à la fois.", "Call makeBadge with another name and XP, then vary just one argument at a time."],
    "js-02-default-parameters": ["Compare greet(), greet(undefined) et greet('Maya') pour vérifier le nom choisi.", "Compare greet(), greet(undefined), and greet('Maya') to check which name is used."]
  };
  return { ...lesson, hint: { fr: hints[lesson.id][0], en: hints[lesson.id][1] } };
}

function arrayLesson(...args) {
  const lesson = jsLesson(...args);
  const hints = {
    "js-03-arrays": ["Essaie un ordre différent et plusieurs cours HTML : filter doit conserver toutes les correspondances.", "Try another order and multiple HTML courses: filter must keep every match."],
    "js-03-map": ["Teste trois titres dans un autre ordre : map retourne une nouvelle liste de même longueur.", "Try three titles in another order: map returns a new array of the same length."],
    "js-03-filter-manual": ["Essaie deux cours réussis puis aucun : filter ne doit garder que les vrais succès.", "Try two passed courses and then none: filter must retain only successful ones."]
  };
  return { ...lesson, hint: { fr: hints[lesson.id][0], en: hints[lesson.id][1] } };
}

export const javascriptTrack = {
  id: "javascript",
  label: "JavaScript",
  color: "mint",
  title: { fr: "JavaScript interactif", en: "Interactive JavaScript" },
  summary: {
    fr: "Logique, fonctions, tableaux, DOM, événements, API, localStorage et debugging.",
    en: "Logic, functions, arrays, DOM, events, APIs, localStorage, and debugging."
  },
  level: { fr: "Débutant à intermédiaire", en: "Beginner to intermediate" },
  prerequisites: { fr: ["Connaître HTML et CSS", "Être à l'aise avec l'éditeur du lab"], en: ["Know HTML and CSS", "Be comfortable with the lab editor"] },
  outcomes: {
    fr: ["Modéliser une logique avec fonctions et données", "Transformer des tableaux", "Créer des interactions DOM", "Charger et sauvegarder des données"],
    en: ["Model logic with functions and data", "Transform arrays", "Create DOM interactions", "Load and save data"]
  },
  capstone: { fr: "Dashboard de tâches persistant", en: "Persistent task dashboard" },
  profession: {
    fr: "JavaScript est le langage qui transforme une page en application. Les développeurs front-end l'utilisent pour modéliser les données, réagir aux actions, mettre à jour l'interface, communiquer avec des API et conserver l'état.",
    en: "JavaScript turns a page into an application. Front-end developers use it to model data, react to actions, update interfaces, communicate with APIs, and persist state."
  },
  certification: {
    fr: ["Valider toutes les leçons et le quiz JavaScript", "Expliquer le flux données, actions et rendu", "Livrer le compteur interactif", "Livrer un dashboard persistant avec gestion des erreurs"],
    en: ["Pass every JavaScript lesson and quiz", "Explain the data, actions, and rendering flow", "Ship the interactive counter", "Ship a persistent dashboard with error handling"]
  },
  flagshipPath: functionsScopeFlagship,
  modules: [
    ...orderJavascriptModules([
      ...javascriptModules,
      ...javascriptHardeningModules,
    module("js-basics", "Bases du langage", "Language basics", [
      { ...jsLesson("js-01-variables", ["Variables et calcul", "Variables and calculation"], { fr: "Déclare price à 12, quantity à 4, puis calcule total avec ces deux valeurs.", en: "Set price to 12 and quantity to 4, then compute total from both values." }, { fr: "const price = 12;\n// Déclare quantity et calcule total.", en: "const price = 12;\n// Declare quantity and compute total." }, ["const quantity", "const total", "price * quantity"], 25), hint: { fr: "Le total dépend des deux constantes : multiplie price par quantity.", en: "The total depends on both constants: multiply price by quantity." } },
      { ...jsLesson("js-01-conditionals", ["Conditions", "Conditionals"], { fr: "Crée canStart(age) : retourne true dès 13 ans, false pour tous les âges inférieurs.", en: "Create canStart(age): return true from age 13 onward and false below that boundary." }, { fr: "function canStart(age) {\n  // Compare l'âge au seuil et retourne un booléen.\n}", en: "function canStart(age) {\n  // Compare the age with the limit and return a boolean.\n}" }, ["function canStart", "return", "age >= 13"], 30), hint: { fr: "Teste 12, 13 et 14 : 13 est inclus, et 14 doit aussi réussir.", en: "Test 12, 13, and 14: 13 is included and 14 must pass too." } },
      { ...jsLesson("js-01-strings-template", ["Chaînes et template literals", "Strings and template literals"], { fr: "Crée formatProgress(name, xp) avec un template literal, puis message pour Maya et 120 XP. Le message doit suivre les valeurs reçues.", en: "Create formatProgress(name, xp) with a template literal, then message for Maya and 120 XP. The output must follow its inputs." }, { fr: "function formatProgress(name, xp) {\n  // Assemble les deux valeurs dans une phrase.\n}\nconst name = 'Maya';\nconst xp = 120;\nconst message = formatProgress(name, xp);", en: "function formatProgress(name, xp) {\n  // Combine both values in a sentence.\n}\nconst name = 'Maya';\nconst xp = 120;\nconst message = formatProgress(name, xp);" }, ["const message", "`", "${name}", "${xp}"], 30), hint: { fr: "Appelle la fonction avec un autre nom et une autre XP pour vérifier les deux interpolations.", en: "Call the function with another name and XP to check both interpolations." } },
      { ...jsLesson("js-01-errors-console", ["Lire et produire des logs", "Read and produce logs"], { fr: "Annonce la leçon JavaScript avec console.log, puis rappelle de lancer les tests avec console.warn.", en: "Log the JavaScript lesson with console.log, then remind the learner to run checks with console.warn." }, { fr: "const lesson = 'JavaScript';\n// Affiche le chargement puis un avertissement utile.", en: "const lesson = 'JavaScript';\n// Log the load, then a useful warning." }, ["console.log", "console.warn", "lesson"], 25), tests: [test("contains", { fr: "Un avertissement utilise console.warn", en: "A warning uses console.warn" }, "console.warn("), test("consoleIncludes", { fr: "L'information et l'avertissement utilisent la bonne sortie console", en: "Information and warning use the correct console levels" }, { fr: ["Leçon chargée : JavaScript", "[attention] Pense à lancer les tests."], en: ["Lesson loaded: JavaScript", "[attention] Run the checks."] })], hint: { fr: "Vérifie que la leçon apparaît dans log et le rappel des tests dans warn.", en: "Check that the lesson appears in log and the check reminder in warn." } },
      jsBasicsQuiz(),
      { ...projectLesson({ id: "js-01-basics-project", title: ["Projet : ticket de caisse", "Project: receipt"], brief: ["Crée receipt(price, qty) : calcule le total et signale s'il atteint 20, pour plusieurs achats différents.", "Create receipt(price, qty): calculate the total and say whether it reaches 20 for different purchases."], starterCode: { fr: "function receipt(price, qty) {\n  // Retourne { total, eligible } pour cet achat.\n}\nconst price = 10;\nconst qty = 2;\nconst summary = receipt(price, qty);", en: "function receipt(price, qty) {\n  // Return { total, eligible } for this purchase.\n}\nconst price = 10;\nconst qty = 2;\nconst summary = receipt(price, qty);" }, solution: "function receipt(price, qty) {\n  const total = price * qty;\n  return { total, eligible: total >= 20 };\n}\nconst price = 10;\nconst qty = 2;\nconst summary = receipt(price, qty);", tests: [test("contains", { fr: "Le total utilise les valeurs d'entrée", en: "The total uses the supplied values" }, "price * qty"), test("jsExpression", { fr: "Le seuil de 20 distingue les achats", en: "The 20 threshold separates purchases" }, "return (() => { const atLimit = receipt(10, 2); const above = receipt(5, 5); const below = receipt(3, 5); return summary.total === 20 && summary.eligible === true && atLimit.total === 20 && atLimit.eligible === true && above.total === 25 && above.eligible === true && below.total === 15 && below.eligible === false; })();"), test("jsExpression", { fr: "Le total dépend aussi de la quantité", en: "The total also depends on quantity" }, "return receipt(4, 3).total === 12 && receipt(4, 6).total === 24 && receipt(4, 6).eligible === true;")], xp: 90 }), hint: { fr: "Calcule d'abord total avec price et qty, puis compare le résultat à 20.", en: "Calculate total from price and qty first, then compare it with 20." } }
    ]),
    module("js-functions", "Fonctions", "Functions", [
      functionLesson("js-02-functions", ["Function Forge", "Function Forge"], { fr: "Retourne Starter en dessous de 100, Builder de 100 à 499, puis Pre-junior à partir de 500.", en: "Return Starter below 100, Builder from 100 through 499, and Pre-junior starting at 500." }, { fr: "function getLevel(score) {\n  // Vérifie les deux seuils et retourne le niveau.\n}", en: "function getLevel(score) {\n  // Check both boundaries and return the level.\n}" }, ["function getLevel", "return", "Starter", "Builder", "Pre-junior"], 35),
      functionLesson("js-02-parameters", ["Paramètres", "Parameters"], { fr: "Crée makeBadge(name, xp) : la phrase retournée doit changer quand le nom ou l'XP change.", en: "Create makeBadge(name, xp): its returned message must change when either the name or XP changes." }, { fr: "function makeBadge(name, xp) {\n  // Retourne une phrase avec les deux valeurs.\n}", en: "function makeBadge(name, xp) {\n  // Return a message using both values.\n}" }, ["function makeBadge", "name", "xp", "return"], 30),
      functionLesson("js-02-default-parameters", ["Paramètres par défaut", "Default parameters"], { fr: "Crée greet(name = 'apprenant') : sans argument, utilise le nom par défaut ; sinon, utilise le nom reçu.", en: "Create greet(name = 'learner'): use the default name when omitted and the supplied name otherwise." }, { fr: "function greet(name = 'apprenant') {\n  // Retourne un message avec name.\n}", en: "function greet(name = 'learner') {\n  // Return a greeting using name.\n}" }, ["function greet", "=", "return"], 30),
      jsFunctionsQuiz(),
      projectLesson({ id: "js-02-mini-project", title: ["Mini-projet : module de score", "Mini project: score module"], brief: ["Retourne Fail sous 50 et Pass dès 50 ; sans score, applique la valeur par défaut 0.", "Return Fail below 50 and Pass from 50 onward; with no score, default to 0."], starterCode: "function evaluate(score) {\n}\n", solution: "function evaluate(score = 0) {\n  if (score < 50) return 'Fail';\n  return 'Pass';\n}\nconsole.log(evaluate(60));", tests: [test("contains", "evaluate logic", "function evaluate"), test("contains", "return", "return"), test("jsExpression", { fr: "49 échoue et 50 réussit exactement au seuil", en: "49 fails and 50 passes right at the boundary" }, "return evaluate(0) === 'Fail' && evaluate(49) === 'Fail' && evaluate(50) === 'Pass' && evaluate(60) === 'Pass' && evaluate() === 'Fail' && evaluate(undefined) === 'Fail';")], xp: 80 })
    ]),
    module("js-arrays", "Tableaux", "Arrays", [
      arrayLesson("js-03-arrays", ["Catalogue filtrable", "Filterable catalog"], { fr: "Crée onlyHtml(courses) avec filter : garde tous les cours HTML, sans modifier la source, même si la liste change.", en: "Create onlyHtml(courses) with filter: keep every HTML course without mutating the source, even when the input changes." }, { fr: "function onlyHtml(courses) {\n  // Filtre les cours HTML.\n}\nconst courses = [{ track: 'html' }, { track: 'css' }];\nconst htmlCourses = onlyHtml(courses);", en: "function onlyHtml(courses) {\n  // Filter the HTML courses.\n}\nconst courses = [{ track: 'html' }, { track: 'css' }];\nconst htmlCourses = onlyHtml(courses);" }, [".filter", "track", "html"], 35),
      arrayLesson("js-03-map", ["Transformer une liste", "Transform a list"], { fr: "Crée courseTitles(courses) avec map : retourne les titres dans l'ordre reçu sans modifier les cours.", en: "Create courseTitles(courses) with map: return titles in input order without mutating courses." }, { fr: "function courseTitles(courses) {\n  // Extrait les titres.\n}\nconst courses = [{ title: 'HTML' }, { title: 'CSS' }];\nconst titles = courseTitles(courses);", en: "function courseTitles(courses) {\n  // Extract the titles.\n}\nconst courses = [{ title: 'HTML' }, { title: 'CSS' }];\nconst titles = courseTitles(courses);" }, [".map", "title"], 30),
      arrayLesson("js-03-filter-manual", ["Filtrer une liste", "Filter a list"], { fr: "Crée passedCourses(courses) avec filter : garde tous les cours réussis et laisse la source intacte.", en: "Create passedCourses(courses) with filter: keep every passed course without mutating the source." }, { fr: "function passedCourses(courses) {\n  // Filtre les cours réussis.\n}\nconst courses = [{ passed: true }, { passed: false }];\nconst passed = passedCourses(courses);", en: "function passedCourses(courses) {\n  // Filter passed courses.\n}\nconst courses = [{ passed: true }, { passed: false }];\nconst passed = passedCourses(courses);" }, [".filter", "passed"], 30),
      jsArraysQuiz(),
      { ...projectLesson({ id: "js-03-arrays-project", title: ["Projet : gestion de liste", "Project: list management"], brief: ["Crée doublePositive(data) : sélectionne les nombres positifs puis double chaque valeur sans muter data.", "Create doublePositive(data): select positive numbers, then double each value without mutating data."], starterCode: { fr: "function doublePositive(data) {\n  // Filtre puis double chaque nombre positif.\n}\nconst data = [1, 2, 3];\nconst doubled = doublePositive(data);", en: "function doublePositive(data) {\n  // Filter and then double each positive number.\n}\nconst data = [1, 2, 3];\nconst doubled = doublePositive(data);" }, solution: "function doublePositive(data) {\n  return data.filter((n) => n > 0).map((n) => n * 2);\n}\nconst data = [1, 2, 3];\nconst doubled = doublePositive(data);", tests: [test("contains", "filter", ".filter"), test("contains", "map", ".map"), test("jsExpression", { fr: "Deux listes différentes sont filtrées puis doublées sans mutation", en: "Different inputs are filtered and doubled without mutation" }, "return (() => { const other = [-2, 3, 0, 5]; return JSON.stringify(doubled) === '[2,4,6]' && JSON.stringify(doublePositive(other)) === '[6,10]' && JSON.stringify(doublePositive([])) === '[]' && JSON.stringify(other) === '[-2,3,0,5]' && JSON.stringify(data) === '[1,2,3]'; })();")], xp: 90 }), hint: { fr: "Filtre les valeurs strictement positives avant de les doubler, sans changer data.", en: "Filter strictly positive numbers before doubling them without changing data." } }
    ]),
    module("js-dom-events", "DOM et événements", "DOM and events", [
      domLesson("js-04-dom-select-manual", ["Sélectionner le DOM", "Select the DOM"], "Utilise querySelector pour récupérer #app et vérifier la cible obtenue.", "const app = null; // sélectionne #app", ["document.querySelector", "'#app'"], 25),
      domLesson("js-04-events-manual", ["Écouter un clic", "Listen to a click"], "Ajoute un événement click sur le bouton pour afficher 'Hello'.", "const btn = document.querySelector('button');\n// écoute le clic et affiche le message", ["btn.addEventListener", "'click'", "status.textContent"], 30),
      domLesson("js-04-update-dom-manual", ["Mettre à jour le DOM", "Update the DOM"], "Change le textContent de l'élément cible.", "const title = document.querySelector('h1');\n// mets à jour le contenu du titre", ["title.textContent"], 30),
      jsManualQuiz("js-04-dom-quiz", ["Quiz DOM", "DOM quiz"], ["une sélection invalide", "an invalid selection"], ["vérifier l'élément avant", "verify the element first"]),
       projectLesson({ id: "js-04-dom-project", title: ["Projet : compteur", "Project: counter"], brief: ["Crée un compteur cliquable.", "Create a clickable counter."], starterCode: "function incrementCount(count) {\n}\nfunction attachCounter(button) {\n  // relie le clic au rendu\n}\n", solution: "function incrementCount(count) {\n  return count + 1;\n}\nfunction attachCounter(button) {\n  let count = 0;\n  button.addEventListener('click', () => {\n    count = incrementCount(count);\n    button.textContent = count;\n  });\n}", tests: [test("contains", "event listener", "addEventListener"), test("jsExpression", "Le compteur augmente depuis son état courant", "return incrementCount(0) === 1 && incrementCount(8) === 9;")], xp: 90 })
    ]),
    module("js-storage-async", "Données asynchrones", "Async data", [
      addTest(jsLesson("js-05-json-parse-manual", ["JSON.parse", "JSON.parse"], "Convertis une chaîne JSON en objet JavaScript.", "const raw = '{\"theme\":\"dark\"}';\nconst config = null; // analyse raw", ["JSON.parse", "raw"], 25), test("jsExpression", "La valeur JSON devient un objet avec son thème", "return config.theme === 'dark';")),
      addTest(jsLesson("js-05-localstorage-manual", ["localStorage", "localStorage"], "Sauvegarde config avec setItem, puis lis-la avec getItem.", "const config = { theme: 'dark' };\n// sauvegarde puis relis config", ["localStorage.setItem", "JSON.stringify", "localStorage.getItem"], 35), test("jsExpression", "La valeur relue conserve le thème", "return JSON.parse(savedConfig).theme === 'dark';")),
      addTest(jsLesson("js-05-fetch-manual", ["Appel API fetch", "API fetch call"], "Utilise async/await pour récupérer des données depuis /api/data.", "async function loadData() {\n  // récupère puis retourne les données\n}", ["async", "await fetch", "response.json"], 40), test("jsExpression", "La réponse simulée est attendue et lue en JSON", "return loadData().then((data) => data.url === '/api/data');")),
      jsManualQuiz("js-05-async-quiz", ["Quiz Async", "Async quiz"], ["une promesse non gérée", "an unhandled promise"], ["utiliser await et try/catch", "use await and try/catch"]),
       projectLesson({ id: "js-05-final-project", title: ["Projet final : Load & Save", "Final project: Load & Save"], brief: ["Charge des données depuis localStorage, sinon depuis l'API.", "Load data from localStorage, otherwise from the API."], starterCode: "async function init() {\n}\n", solution: "async function init() {\n  let data = localStorage.getItem('data');\n  if (!data) {\n    const res = await fetch('/api/data');\n    data = await res.json();\n    localStorage.setItem('data', JSON.stringify(data));\n  }\n  return data;\n}", tests: [test("contains", "getItem", "localStorage.getItem"), test("contains", "fetch", "await fetch"), test("jsExpression", "Le cache est utilisé et l'API alimente le stockage absent", "return init().then((first) => first.url === '/api/data');")], xp: 120 })
    ])
    ])
  ]
};

function orderJavascriptModules(modules) {
  const progression = [
    "js-variables-strings", "js-basics", "js-booleans-numbers",
    "js-functions-scope", "js-functions", "js-collections-loops", "js-arrays",
    "js-strings-regex-errors", "js-validation-hardening", "js-dom-forms",
    "js-dom-events", "js-storage-state", "js-async-fetch", "js-storage-async",
    "js-async-resilience", "js-debugging", "js-dom-production", "js-capstone"
  ];
  const byId = new Map(modules.map((item) => [item.id, item]));
  return progression.map((id) => byId.get(id));
}

const manualLessonContexts = {
  "js-01-basics-project": ["Assembler un ticket de caisse force à relier valeur source, calcul et message observable.", "Afficher un total sans garder les valeurs sources rend le calcul impossible à vérifier."],
  "js-02-functions-quiz": ["Ce quiz vérifie que la fonction reste une unité testable avec une entrée et une sortie.", "Confondre console.log et return masque le résultat réel de la fonction."],
  "js-02-mini-project": ["Le module de score transforme une règle métier courte en fonction robuste et réutilisable.", "Coder seulement le cas qui passe oublie les valeurs limites et les appels sans argument."],
  "js-03-filter-manual": ["Filtrer une collection apprend à sélectionner sans modifier la liste d'origine.", "Réécrire le tableau à la main cache la condition et rend le résultat fragile."],
  "js-03-arrays-quiz": ["Ce quiz distingue transformation, sélection et mutation dans une collection JavaScript.", "Utiliser push ou splice par réflexe modifie l'état avant d'avoir choisi l'intention."],
  "js-03-arrays-project": ["Le projet de liste combine une source lisible et une transformation vérifiable.", "Mélanger données, transformation et affichage empêche de savoir quelle étape échoue."],
  "js-04-dom-select-manual": ["Sélectionner le DOM crée le pont minimal entre le document HTML et la logique JavaScript.", "Supposer qu'un élément existe sans le sélectionner rend l'erreur difficile à localiser."],
  "js-04-events-manual": ["Un événement click relie une action utilisateur à une réaction contrôlée du programme.", "Appeler la fonction immédiatement au lieu de l'attacher au clic supprime l'interaction."],
  "js-04-update-dom-manual": ["Mettre à jour textContent montre comment synchroniser une valeur JavaScript avec l'interface.", "Changer une variable sans changer le DOM donne une interface figée."],
  "js-04-dom-quiz": ["Ce quiz vérifie la chaîne sélectionner, écouter, modifier qui structure une interaction DOM.", "Ajouter du HTML au hasard ne remplace pas une sélection ciblée et testable."],
  "js-04-dom-project": ["Le compteur cliquable concentre état, événement et rendu dans un livrable observable.", "Modifier le texte du bouton sans état rend les prochains comportements impossibles à maîtriser."],
  "js-05-json-parse-manual": ["JSON.parse transforme une chaîne reçue ou stockée en objet exploitable par l'application.", "Lire une chaîne comme si c'était déjà un objet provoque des accès de propriété faux."],
  "js-05-localstorage-manual": ["localStorage permet de conserver une préférence locale entre deux chargements de page.", "Stocker directement un objet sans JSON.stringify produit une valeur inutilisable."],
  "js-05-fetch-manual": ["fetch introduit le temps réseau : la donnée arrive plus tard et doit être attendue.", "Oublier await fait manipuler une promesse au lieu de la réponse réelle."],
  "js-05-async-quiz": ["Ce quiz vérifie la différence entre promesse, réponse HTTP et données JSON finales.", "Traiter tous les échecs réseau comme des succès masque les erreurs utilisateur."],
  "js-05-final-project": ["Load & Save assemble cache local et appel API pour démarrer vite sans perdre les données.", "Appeler l'API avant de vérifier le stockage rend l'application plus lente et moins fiable."
  ]
};

for (const lesson of javascriptTrack.modules.flatMap((item) => item.lessons)) {
  const context = manualLessonContexts[lesson.id];
  if (!context) continue;
  lesson.course = {
    ...lesson.course,
    fr: { ...lesson.course.fr, introduction: context[0] }
  };
  lesson.guide = {
    ...lesson.guide,
    fr: { ...lesson.guide.fr, mistakes: [context[1], ...(lesson.guide.fr?.mistakes || []).slice(1)] }
  };
}
