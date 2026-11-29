import { module, test } from "./trackBuilders.js";
import { getPedagogy } from "./pedagogy.js";
import { jsValidationHardeningModule } from "./jsValidationModule.js";
import { jsAsyncResilienceModule } from "./jsAsyncResilienceModule.js";
import { jsProductionQuizLesson } from "./jsProductionQuizLesson.js";
import { jsDebugTraceLesson } from "./jsDebugTraceLesson.js";

const modalChecks = ["querySelector", "addEventListener", "keydown", "Escape", "focus", "setAttribute", "role=\"dialog\"", "aria-live", "hidden"];
const taskChecks = ["querySelector", "addEventListener", "FormData", "createElement", "replaceChildren", "dataset", "closest", "preventDefault", "aria-live", "disabled", "localStorage", "classList.toggle", "String", "trim", "throw new Error"];
const finalChecks = ["validateTask", "initTaskApp", "state", "tasks", "error", "crypto.randomUUID", "JSON.stringify", "JSON.parse", "try", "catch", "replaceChildren", "dataset.id", "FormData", "data.get", "String", "trim", "throw new Error", "status", "localStorage.setItem", "localStorage.getItem", "classList.toggle", "createElement", "fetch", "response.ok", "response.json", "AbortController", "clearTimeout", "console.group", "console.table", "performance.mark", "structuredClone", "Object.freeze", "Array.from", "typeof", "instanceof"];

const finalLabSolution = `const state = { tasks: (() => { try { const raw = localStorage.getItem('tasks'); return raw ? JSON.parse(raw) : []; } catch { return []; } })(), data: null, loading: false, error: null };
function validateTask(title) {
  const clean = String(title ?? '').trim();
  if (!clean) throw new Error('Task required');
  return { id: crypto.randomUUID(), title: clean, done: false };
}
function persist() { try { localStorage.setItem('tasks', JSON.stringify(state.tasks)); } catch { /* Storage can be disabled in a sandboxed preview. */ } }
function render(list, status) {
  const fragment = document.createDocumentFragment();
  const items = state.tasks.map((task) => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.classList.toggle('is-done', task.done);
    const label = document.createElement('span');
    label.textContent = task.title;
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.dataset.id = task.id; toggle.dataset.action = 'toggle'; toggle.textContent = 'Terminer';
    const remove = document.createElement('button');
    remove.type = 'button'; remove.dataset.id = task.id; remove.dataset.action = 'remove'; remove.textContent = 'Supprimer';
    li.append(label, toggle, remove); fragment.append(li); return li;
  });
  list.replaceChildren(fragment);
  status.textContent = String(state.tasks.length) + ' tâche(s)';
}
async function loadDashboard(request = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  state.loading = true; state.error = null;
  try {
    const response = await request('/api/catalog', { signal: controller.signal });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const payload = await response.json();
    state.data = Array.isArray(payload.items) ? payload.items.filter(Boolean).map((item) => String(item.title ?? '')) : [];
    return state;
  } catch (error) { state.error = error.message; return state; }
  finally { clearTimeout(timer); state.loading = false; }
}
function traceScenario(name, callback) {
  console.group(name); performance.mark(name + ':start');
  try {
    const frozen = Object.freeze(structuredClone({ name: name, values: Array.from([name]) }));
    const result = callback(frozen) ?? null;
    console.table([{ type: typeof result, object: result instanceof Object }]);
    return JSON.parse(JSON.stringify(result));
  } catch (error) { return { error: error?.message ?? String(error), stack: error?.stack ?? '' }; }
  finally { performance.mark(name + ':end'); performance.measure(name, name + ':start', name + ':end'); console.groupEnd(); }
}
function initTaskApp() {
  const form = document.querySelector('#task-form');
  const input = form.querySelector('input');
  const addButton = form.querySelector('button');
  const list = document.querySelector('#tasks');
  const status = document.querySelector('[role="status"]');
  input.addEventListener('input', () => { addButton.disabled = !input.value.trim(); });
  addButton.addEventListener('click', (event) => { event.preventDefault(); form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); } });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try { state.tasks = [...state.tasks, validateTask(data.get('title'))]; persist(); render(list, status); input.value = ''; addButton.disabled = true; }
    catch (error) { status.textContent = error.message; }
  });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]'); if (!button) return;
    const task = state.tasks.find((item) => item.id === button.dataset.id); if (!task) return;
    if (button.dataset.action === 'toggle') task.done = !task.done;
    else if (button.dataset.action === 'remove') state.tasks = state.tasks.filter((item) => item.id !== button.dataset.id);
    else return;
    persist(); render(list, status);
  });
  render(list, status);
}
if (typeof document !== 'undefined') initTaskApp();
`;

export const javascriptHardeningModules = [
  jsValidationHardeningModule,
  jsAsyncResilienceModule,
  module("js-dom-production", "DOM production, accessibilité et debug", "Production DOM, accessibility, and debug", [
    domLesson("js-hardening-accessible-modal", ["Modale accessible", "Accessible modal"], ["Crée une modale ouvrable/fermable au clavier avec focus, aria-live et Escape.", "Build a modal that opens and closes by keyboard, manages focus, announces status, and handles Escape."], "<button id=\"open\" aria-controls=\"modal\" aria-expanded=\"false\">Ouvrir</button><section id=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"modal-title\" hidden><h2 id=\"modal-title\">Aide</h2><button id=\"close\">Fermer</button><p role=\"status\" aria-live=\"polite\"></p></section><script>\n// Ajoute le JS de modale\n</script>", modalChecks, 65),
    domLesson("js-hardening-task-renderer", ["Renderer de tâches", "Task renderer"], ["Rends une liste de tâches avec createElement, dataset, délégation, statut et stockage.", "Render tasks with createElement, dataset identifiers, event delegation, an announced status, and storage."], "<form id=\"task-form\"><label for=\"task-title\">Tâche</label><input id=\"task-title\" name=\"title\" /><button id=\"add-task\" disabled>Ajouter</button></form><ul id=\"tasks\"></ul><p role=\"status\" aria-live=\"polite\"></p><script>\n// Ajoute state, render, add, toggle et persist\n</script>", taskChecks, 70),
    jsDebugTraceLesson,
    projectLesson({
      id: "js-hardening-final-lab",
      title: ["Lab final : mini-dashboard JS fiable", "Final lab: reliable JS mini-dashboard"],
      brief: ["Assemble validation, API, DOM accessible, stockage et traces dans une mini-app maintenable.", "Assemble validation, API, accessible DOM, storage, and traces into a maintainable mini-app."],
      starterCode: "<main><h1>Dashboard JS</h1><form id=\"task-form\"><input name=\"title\" /><button>Ajouter</button></form><ul id=\"tasks\"></ul><p role=\"status\" aria-live=\"polite\"></p></main><script>\n// state, validateTask, render, persist, load, traceScenario\n</script>",
        solution: finalLabSolution,
       tests: finalChecks.map((check) => test("contains", check, check)).concat(test("jsExpression", "La tâche, le chargement API et la trace produisent des preuves", "const before = state.tasks.length; const task = validateTask(' Review '); state.tasks = [...state.tasks, task]; persist(); let rejected = false; try { validateTask(' '); } catch { rejected = true; } const dashboard = await loadDashboard(async () => ({ ok: true, status: 200, async json() { return { items: [{ title: 'API task' }] }; } })); const trace = traceScenario('test', () => ({ ok: true })); return task.title === 'Review' && state.tasks.length === before + 1 && JSON.parse(localStorage.getItem('tasks')).length === before + 1 && rejected && dashboard.data[0] === 'API task' && trace.ok === true;")),
      xp: 150
    }),
    jsProductionQuizLesson
  ])
];

function domLesson(id, title, brief, starterCode, checks, xp) {
  const lesson = hardLesson(id, "dom", title, brief, starterCode, solutionFor(id, starterCode, checks), checks, xp);
  lesson.starterCode = { fr: starterCode, en: translateDomSource(starterCode) };
  lesson.solution = { fr: lesson.solution, en: translateDomSource(lesson.solution) };
  for (const locale of ["fr", "en"]) {
    const preview = id === "js-hardening-accessible-modal"
      ? "const trigger = document.querySelector('#open');" : "const list = document.querySelector('#tasks');";
    lesson.course[locale].sections[0].example = preview;
    lesson.course[locale].sections[2].example = id === "js-hardening-accessible-modal"
      ? "const focused = document.activeElement;" : "const items = list.querySelectorAll('li');";
  }
  lesson.pedagogy = getPedagogy(id, { course: lesson.course, guide: lesson.guide, title: lesson.title, brief: lesson.brief, solution: lesson.solution, type: "dom" });
  const scenario = (fr, en, value) => test("domScenario", { fr, en }, value);
  lesson.tests = id === "js-hardening-accessible-modal" ? [
    test("exactSelector", "One dialog trigger", "#open"),
    test("exactSelector", "One dialog", "#modal"),
    test("selector", "Trigger controls dialog", '#open[aria-controls="modal"][aria-expanded="false"]'),
    test("selector", "Named, initially hidden dialog", '#modal[role="dialog"][aria-modal="true"][aria-labelledby="modal-title"][hidden]'),
    test("selector", "Dialog title", '#modal #modal-title'),
    test("selector", "Announced status", '#modal [role="status"][aria-live="polite"]'),
    scenario("L'ouverture déplace le focus et annonce l'état", "Opening moves focus and announces its state", "modal-open"),
    scenario("Escape ferme et rend le focus au déclencheur", "Escape closes and restores trigger focus", "modal-escape"),
    scenario("Le bouton Fermer rend aussi le focus", "Close button also restores focus", "modal-close"),
    scenario("La fermeture annonce un nouvel état", "Closing announces a new state", "modal-close-status"),
    scenario("Tab reste dans la modale ouverte", "Tab stays inside the open dialog", "modal-tab"),
    scenario("Une seconde ouverture reprend le bon focus", "Reopening restores the right focus", "modal-reopen")
  ] : [
    test("exactSelector", "One task form", "#task-form"),
    test("exactSelector", "One task list", "#tasks"),
    test("selector", "Task input has an associated label", 'label[for="task-title"] + #task-title[name="title"]'),
    test("selector", "Add button starts disabled", '#add-task[disabled]'),
    test("selector", "Task list", 'ul#tasks'),
    test("selector", "Announced status", '[role="status"][aria-live="polite"]'),
    scenario("Une saisie nettoyée crée une tâche", "Trimmed input creates a task", "task-add"),
    scenario("Le bouton délégué bascule la tâche ciblée", "Delegated button toggles the selected task", "task-toggle"),
    scenario("La tâche se rebascule sans perdre son identité", "Task can toggle back without losing its identity", "task-toggle-back"),
    scenario("La suppression retire la tâche ciblée", "Removing a task deletes the selected item", "task-remove"),
    scenario("Une saisie vide reste refusée", "Empty input stays rejected", "task-invalid"),
    scenario("Une saisie HTML est affichée comme du texte", "HTML input is displayed as text", "task-escape-html"),
    scenario("Une action inconnue ne supprime pas de tâche", "An unknown action does not remove a task", "task-unknown-action"),
    scenario("Un identifiant absent n'agit pas sur une autre tâche", "An unknown ID cannot affect another task", "task-bogus-id"),
    scenario("Deux tâches gardent leurs IDs après suppression ciblée", "Two tasks retain their IDs after targeted removal", "task-multi-id")
  ];
  return lesson;
}

function translateDomSource(source) {
  return source.replaceAll("// Ajoute le JS de modale", "// Add the dialog behavior")
    .replaceAll("// Ajoute state, render, add, toggle et persist", "// Add state, render, add, toggle, and persist")
    .replaceAll("Aide fermée", "Help closed").replaceAll("Aide ouverte", "Help opened")
    .replaceAll(">Ouvrir<", ">Open<").replaceAll(">Fermer<", ">Close<").replaceAll(">Aide<", ">Help<")
    .replaceAll("Tâche ajoutée", "Task added").replaceAll(" tâche(s)", " task(s)")
    .replaceAll(">Tâche<", ">Task<").replaceAll(">Ajouter<", ">Add<")
    .replaceAll("'Terminer'", "'Complete'").replaceAll("'Supprimer'", "'Remove'");
}

function projectLesson({ id, title, brief, starterCode, solution, tests, xp }) {
  const checks = tests.map((item) => item.value);
  const lesson = {
    ...hardLesson(id, "project", title, brief, starterCode, solution, checks, xp),
    tests,
    project: true,
    rubric: {
      fr: ["La solution couvre les cas limites annoncés.", "Les erreurs sont explicites et récupérables.", "L’interface ou la donnée reste accessible et maintenable.", "Les tests prouvent le succès, l’échec et la reprise."],
      en: ["The solution covers the announced edge cases.", "Errors are explicit and recoverable.", "The UI or data remains accessible and maintainable.", "Tests prove success, failure, and recovery."]
    }
  };
  if (id === "js-hardening-final-lab") {
    lesson.runtime = "dom";
    lesson.previewHtml = { fr: '<main><h1>Dashboard JS</h1><form id="task-form"><label for="task-title">Tâche</label><input id="task-title" name="title" /><button id="add-task" disabled>Ajouter</button></form><ul id="tasks"></ul><p role="status" aria-live="polite"></p></main>', en: '<main><h1>JS dashboard</h1><form id="task-form"><label for="task-title">Task</label><input id="task-title" name="title" /><button id="add-task" disabled>Add</button></form><ul id="tasks"></ul><p role="status" aria-live="polite"></p></main>' };
    lesson.starterCode = { fr: 'const state = { tasks: [], data: null, loading: false, error: null };\n// Ajoute la validation, le rendu, le chargement et la trace.\n', en: 'const state = { tasks: [], data: null, loading: false, error: null };\n// Add validation, rendering, loading, and tracing.\n' };
    lesson.solution = { fr: solution, en: translateDomSource(solution) };
    lesson.rubric = { fr: ["Une tâche vide est refusée et une tâche valide reçoit un ID stable.", "L'ajout, le basculement et la suppression sont visibles dans le DOM sans interpréter une saisie comme du HTML.", "L'API expose données ou erreur et clôt l'état loading.", "La trace conserve succès et cause d'échec ; une action inconnue ne supprime pas de tâche."], en: ["An empty task is rejected and a valid task gets a stable ID.", "Adding, toggling, and removing items updates the DOM without interpreting user input as HTML.", "The API exposes data or an error and clears loading.", "Tracing keeps successful results and failure causes; an unknown action cannot remove a task."] };
    lesson.course = {
      fr: { introduction: "Relie une validation de tâche, une liste modifiable, un chargement API et une trace sans masquer les erreurs.", sections: [
        { title: "Saisie et rendu", paragraphs: ["Nettoie le titre avant de créer une tâche ; un champ vide ne devient jamais un élément de la liste.", "Affiche le texte fourni comme une donnée, associe chaque action à l'ID stable de sa tâche et annonce le nouvel état."], example: "function trimLabel(value) { return String(value ?? '').trim(); }" },
        { title: "Chargement lisible", paragraphs: ["Sépare loading, data et error ; teste une réponse 200 et un statut HTTP non valide.", "Une erreur ne doit pas laisser une liste de résultats qui ressemble à un succès."] },
        { title: "Trace et reprise", paragraphs: ["Conserve une cause et une stack lors d'une exception, sans afficher de donnée personnelle superflue.", "Dans l'aperçu isolé, l'écriture locale peut être refusée : garde le rendu et le statut opérationnels."], example: "const status = document.querySelector('[role=\"status\"]');" }
      ], vocabulary: [["identifiant stable", "Relie une action à la bonne tâche même après un nouveau rendu."], ["état réseau", "Chargement, données et erreur suivis séparément."], ["trace", "Preuve diagnostique d'un résultat ou d'une erreur."]], check: ["Le formulaire refuse une tâche vide.", "Les tâches se modifient par leur ID sans interpréter le HTML saisi.", "L'échec API et l'exception restent visibles."] },
      en: { introduction: "Connect task validation, an editable list, API loading, and tracing without hiding failures.", sections: [
        { title: "Input and rendering", paragraphs: ["Trim the title before creating a task; an empty field never becomes a list item.", "Render user text as data, attach each action to a stable task ID, and announce the new state."], example: "function trimLabel(value) { return String(value ?? '').trim(); }" },
        { title: "Readable loading", paragraphs: ["Keep loading, data, and error separate; test a 200 response and an invalid HTTP status.", "A failure must not leave a partial result that looks like success."] },
        { title: "Tracing and recovery", paragraphs: ["Retain a cause and stack on an exception without exposing unnecessary personal data.", "Inside the isolated preview, local writes may be denied: keep the rendering and status usable."], example: "const status = document.querySelector('[role=\"status\"]');" }
      ], vocabulary: [["stable identifier", "Connects an action to the right task after rerendering."], ["network state", "Loading, data, and error tracked separately."], ["trace", "Diagnostic evidence for a result or failure."]], check: ["The form rejects an empty task.", "Tasks update by ID without interpreting entered HTML.", "API failure and exceptions remain visible."] }
    };
    lesson.guide = { fr: { prerequisites: ["Connaître les événements et la délégation.", "Savoir lire une Promise et un statut HTTP."], objectives: ["Refuser une tâche vide.", "Conserver l'identité et le statut de chaque tâche.", "Exposer les échecs réseau et de trace."], steps: ["Valide une tâche et rends la liste initiale.", "Ajoute des actions déléguées pour la modification et la suppression.", "Teste les erreurs API, stockage et trace avec l'aperçu et les tests."], mistakes: ["Dans le mini-dashboard, masquer une tâche invalide au lieu de la refuser.", "Supprimer une tâche si l'action est inconnue.", "Masquer un échec HTTP derrière une liste vide."] }, en: { prerequisites: ["Know events and delegation.", "Know promises and HTTP status codes."], objectives: ["Reject an empty task.", "Preserve task identity and status.", "Expose network and trace failures."], steps: ["Validate a task and render the initial list.", "Add delegated actions for toggling and removal.", "Test API, storage, and tracing failures in the preview and checks."], mistakes: ["In the mini-dashboard, hiding an invalid task instead of rejecting it.", "Removing a task for an unknown action.", "Hiding HTTP failure behind an empty list."] } };
    lesson.pedagogy = getPedagogy(id, { course: lesson.course, guide: lesson.guide, title: lesson.title, brief: lesson.brief, solution: lesson.solution, type: "project" });
    lesson.tests = [
      test("jsExpression", { fr: "Une tâche valide est nettoyée et possède un ID", en: "A valid task is trimmed and gets an ID" }, "const task = validateTask(' Review '); return task.title === 'Review' && typeof task.id === 'string' && task.id.length > 0 && task.done === false;"),
      test("jsExpression", { fr: "Une tâche vide est refusée", en: "An empty task is rejected" }, "try { validateTask('  '); return false; } catch (error) { return typeof error.message === 'string' && error.message.length > 0; }"),
      test("jsExpression", { fr: "Le chargement API rend les données et clôt loading", en: "API loading returns data and clears loading" }, "const result = await loadDashboard(async () => ({ ok: true, status: 200, json: async () => ({ items: [{ title: 'API task' }] }) })); return result.loading === false && result.error === null && result.data?.[0] === 'API task';"),
      test("jsExpression", { fr: "L'échec HTTP reste visible sans données trompeuses", en: "HTTP failure stays visible without misleading data" }, "const result = await loadDashboard(async () => ({ ok: false, status: 500 })); return result.loading === false && result.error === 'HTTP 500' && result.data === null;"),
      test("jsExpression", { fr: "La trace réussie conserve le résultat", en: "A successful trace preserves the result" }, "return traceScenario('test', () => ({ ok: true })).ok === true;"),
      test("jsExpression", { fr: "La trace d'échec conserve une raison", en: "A failed trace retains a reason" }, "const result = traceScenario('test', () => { throw new Error('Failure observed'); }); return result?.error === 'Failure observed' && typeof result.stack === 'string' && result.stack.length > 0;"),
      ...["task-add", "task-button-click", "task-enter", "task-toggle", "task-remove", "task-invalid", "task-escape-html", "task-unknown-action", "task-bogus-id", "task-multi-id"].map((scenario) => test("domScenario", { fr: `Le dashboard vérifie ${scenario}`, en: `Dashboard verifies ${scenario}` }, scenario))
    ];
  }
  return lesson;
}
function hardLesson(id, type, title, brief, starterCode, solution, checks, xp) {
  const titleObject = { fr: title[0], en: title[1] };
  const briefObject = { fr: brief[0], en: brief[1] };
  const course = createCourse(id, title, briefObject, solution, checks);
  const guide = createGuide(id, checks);
  return {
    id,
    type,
    title: titleObject,
    brief: briefObject,
    course,
    pedagogy: getPedagogy(id, { course, guide, title: titleObject, brief: briefObject, solution }),
    theory: { fr: "Une solution robuste se prouve par ses cas limites.", en: "A robust solution is proven by its edge cases." },
    guide,
    skills: ["javascript-hardening", "edge-cases", "debugging"],
    difficulty: type === "project" ? "project" : "intermediate",
    durationMin: type === "project" ? 140 : 45,
    starterCode,
    solution,
    tests: checks.map((check) => test("contains", check, check)),
    hint: { fr: "Traite d’abord le cas nominal, puis ajoute chaque garde-fou.", en: "Handle the happy path first, then add each guardrail." },
    xp
  };
}

function solutionFor(id, starterCode, _checks) {
  const implementations = {
    "js-hardening-fetch-timeout": "async function fetchWithTimeout(url, ms = 4000) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), ms);\n  const state = { loading: true, data: null, error: null };\n  try {\n    const response = await fetch(url, { signal: controller.signal });\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    state.data = await response.json();\n    return state;\n  } catch (error) {\n    state.error = error.message;\n    return state;\n  } finally {\n    clearTimeout(timer);\n    state.loading = false;\n  }\n}\nasync function loadAll(urls) { return Promise.all(urls.map(fetchWithTimeout).filter(Boolean)); }",
    "js-hardening-load-catalog-state": "async function loadCatalog() {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), 4000);\n  const state = { loading: true, data: null, error: null };\n  try {\n    const response = await fetch('/api/catalog', { signal: controller.signal });\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const data = await response.json();\n    state.data = Array.isArray(data.items) ? data.items.filter(Boolean).map((item) => item.title) : [];\n    return state;\n  } catch (error) { state.error = error.message; return state; }\n  finally { clearTimeout(timer); state.loading = false; }\n}\nasync function preload() { return Promise.all(['/api/catalog'].map(fetch)); }",
    "js-hardening-parallel-dashboard": "async function loadDashboard() {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), 4000);\n  const state = { loading: true, data: null, error: null };\n  try {\n    const urls = ['/api/profile', '/api/progress', '/api/recommendations'];\n    const responses = await Promise.all(urls.map((url) => fetch(url, { signal: controller.signal })));\n    responses.forEach((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); });\n    const data = await Promise.all(responses.map((response) => response.json()));\n    state.data = data.filter(Boolean);\n    return state;\n  } catch (error) { state.error = error.message; return state; }\n  finally { clearTimeout(timer); state.loading = false; }\n}",
    "js-hardening-accessible-modal": "<button id=\"open\" aria-controls=\"modal\" aria-expanded=\"false\">Ouvrir</button><section id=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"modal-title\" hidden><h2 id=\"modal-title\">Aide</h2><button id=\"close\">Fermer</button><p role=\"status\" aria-live=\"polite\"></p></section><script>\nconst openButton = document.querySelector('#open');\nconst dialog = document.querySelector('#modal');\nconst closeButton = document.querySelector('#close');\nconst status = dialog.querySelector('[role=\"status\"]');\nfunction closeDialog() {\n  dialog.hidden = true;\n  openButton.setAttribute('aria-expanded', 'false');\n  status.textContent = 'Aide fermée';\n  openButton.focus();\n}\nopenButton.addEventListener('click', () => {\n  dialog.hidden = false;\n  openButton.setAttribute('aria-expanded', 'true');\n  status.textContent = 'Aide ouverte';\n  closeButton.focus();\n});\ncloseButton.addEventListener('click', closeDialog);\ndialog.addEventListener('keydown', (event) => {\n  if (event.key === 'Escape') closeDialog();\n  if (event.key === 'Tab') { event.preventDefault(); closeButton.focus(); }\n});\n</script>",
    "js-hardening-task-renderer": "<form id=\"task-form\"><label for=\"task-title\">Tâche</label><input id=\"task-title\" name=\"title\" /><button id=\"add-task\" disabled>Ajouter</button></form><ul id=\"tasks\"></ul><p role=\"status\" aria-live=\"polite\"></p><script>\nconst state = { tasks: (() => { try { const raw = localStorage.getItem('tasks'); return raw ? JSON.parse(raw) : []; } catch { return []; } })() };\nconst form = document.querySelector('#task-form');\nconst input = document.querySelector('#task-title');\nconst addButton = document.querySelector('#add-task');\nconst list = document.querySelector('#tasks');\naddButton.addEventListener('click', (event) => { event.preventDefault(); form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });\nconst status = document.querySelector('[role=\"status\"]');\nfunction validateTask(title) {\n  const clean = String(title ?? '').trim();\n  if (!clean) throw new Error('Task required');\n  return { id: crypto.randomUUID(), title: clean, done: false };\n}\nfunction persist() { try { localStorage.setItem('tasks', JSON.stringify(state.tasks)); } catch { /* Storage can be disabled in a sandboxed preview. */ } }\nfunction render() {\n  const fragment = document.createDocumentFragment();\n  for (const task of state.tasks) {\n    const item = document.createElement('li');\n    item.dataset.id = task.id;\n    item.classList.toggle('is-done', task.done);\n    const label = document.createElement('span');\n    label.textContent = task.title;\n    const toggle = document.createElement('button');\n    toggle.type = 'button'; toggle.dataset.action = 'toggle'; toggle.dataset.id = task.id; toggle.textContent = 'Terminer';\n    const remove = document.createElement('button');\n    remove.type = 'button'; remove.dataset.action = 'remove'; remove.dataset.id = task.id; remove.textContent = 'Supprimer';\n    item.append(label, toggle, remove); fragment.append(item);\n  }\n  list.replaceChildren(fragment);\n  status.textContent = `${state.tasks.length} tâche(s)`;\n}\ninput.addEventListener('input', () => { addButton.disabled = !input.value.trim(); });\nform.addEventListener('submit', (event) => {\n  event.preventDefault();\n  const data = new FormData(event.currentTarget);\n  try { state.tasks = [...state.tasks, validateTask(data.get('title'))]; persist(); render(); input.value = ''; addButton.disabled = true; status.textContent = 'Tâche ajoutée'; }\n  catch (error) { status.textContent = error.message; }\n});\nlist.addEventListener('click', (event) => {\n  const button = event.target.closest('button[data-action]');\n  if (!button) return;\n  const task = state.tasks.find((item) => item.id === button.dataset.id);\n  if (!task) return;\n  if (button.dataset.action === 'toggle') task.done = !task.done;\n  else if (button.dataset.action === 'remove') state.tasks = state.tasks.filter((item) => item.id !== button.dataset.id);\n  else return;\n  persist(); render();\n});\nrender();\n</script>",
    "js-hardening-debug-trace": "function traceScenario(name, callback) {\n  console.group?.(name);\n  performance.mark?.(`${name}:start`);\n  try {\n    debugger;\n    const cloned = structuredClone({ name, input: Array.from([name]) });\n    const frozen = Object.freeze(cloned);\n    const result = callback?.(frozen) ?? null;\n    console.table?.([{ name, type: typeof result, object: result instanceof Object }]);\n    return JSON.parse(JSON.stringify(result));\n  } catch (error) {\n    const wrapped = new Error(error.message);\n    console.table?.([{ stack: wrapped.stack }]);\n    return null;\n  } finally {\n    performance.mark?.(`${name}:end`);\n    performance.measure?.(name, `${name}:start`, `${name}:end`);\n    console.groupEnd?.();\n  }\n}"
  };
  return implementations[id] || starterCode;
}

function createCourse(id, title, brief, solution, checks) {
  const localizedBrief = typeof brief === "string" ? { fr: brief, en: title[1] } : brief;
  const vocabulary = [["Garde-fou", "Condition qui empêche un état fragile."], ["Cas limite", "Entrée rare mais importante à tester."], ["Feedback", "Information donnée pour comprendre le résultat."]];
  const enVocabulary = [["Guardrail", "Condition that prevents fragile state."], ["Edge case", "Rare but important input to test."], ["Feedback", "Information explaining the result."]];
  return {
    fr: {
      introduction: `${title[0]} : ${localizedBrief.fr}`,
      sections: [
        { title: "Contrat", paragraphs: [`L’activité ${title[0]} commence par définir les entrées, la sortie et l’erreur attendue.`, "Le code doit rester lisible avant d’être optimisé."], example: solution.slice(0, 260) },
        { title: "Cas limites", paragraphs: ["Teste les valeurs vides, les types inattendus et les seuils.", `Les critères prioritaires sont : ${checks.slice(0, 4).join(", ")}.`], example: checks.slice(0, 6).join("\n") },
        { title: "Validation", paragraphs: ["Lance les tests après chaque garde-fou.", "Explique pourquoi le succès protège un comportement utilisateur réel."], example: solution.slice(260, 620) }
      ],
      vocabulary,
      check: checks.slice(0, 8).map((check) => `Le code prouve ${check}.`)
    },
    en: {
      introduction: `${title[1]}: ${localizedBrief.en}`,
      sections: [
        { title: "Contract", paragraphs: ["Start by defining input, output, and expected failure.", "Code must remain readable before it is optimized."], example: solution.slice(0, 260) },
        { title: "Edge cases", paragraphs: ["Test empty values, unexpected types, and thresholds.", `Priority criteria: ${checks.slice(0, 4).join(", ")}.`], example: checks.slice(0, 6).join("\n") },
        { title: "Validation", paragraphs: ["Run tests after each guardrail.", "Explain why success protects a real user behavior."], example: solution.slice(260, 620) }
      ],
      vocabulary: enVocabulary,
      check: checks.slice(0, 8).map((check) => `The code proves ${check}.`)
    }
  };
}

function createGuide(id, checks) {
  return {
    fr: {
      prerequisites: ["Avoir terminé les bases JavaScript.", "Savoir lire une erreur de test.", "Comprendre les entrées et sorties d’une fonction."],
      objectives: checks.slice(0, 3).map((check) => `Utiliser ${check} dans une solution robuste.`),
      steps: ["Écris le cas nominal.", "Ajoute un garde-fou.", "Teste le message d’erreur.", "Relis le contrat complet."],
      mistakes: [`${id} : ignorer les entrées invalides.`, `${id} : masquer une erreur au lieu de l’expliquer.`, `${id} : valider sans vérifier les cas limites.`]
    },
    en: {
      prerequisites: ["Complete JavaScript basics.", "Know how to read a test error.", "Understand function inputs and outputs."],
      objectives: checks.slice(0, 3).map((check) => `Use ${check} in a robust solution.`),
      steps: ["Write the happy path.", "Add a guardrail.", "Test the error message.", "Review the full contract."],
      mistakes: [`${id}: ignoring invalid input.`, `${id}: hiding an error instead of explaining it.`, `${id}: validating without edge cases.`]
    }
  };
}
