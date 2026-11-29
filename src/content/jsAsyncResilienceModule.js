import { getPedagogy } from "./pedagogy.js";
import { module, quizLesson } from "./trackBuilders.js";

const T = (fr, en) => ({ fr, en });
const check = (fr, en, value) => ({ type: "jsExpression", label: T(fr, en), value });

const timeoutSolution = `async function fetchWithTimeout(url, ms = 4000, request = fetch) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const response = await request(url, { signal: controller.signal });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response;
  } finally { clearTimeout(timer); }
}`;
const catalogSolution = `${timeoutSolution}
async function loadCatalog(request = fetch) {
  const state = { loading: true, data: null, error: null };
  try {
    const response = await fetchWithTimeout('/api/catalog', 4000, request);
    const payload = await response.json();
    if (!Array.isArray(payload.items)) throw new Error('Invalid catalog');
    state.data = payload.items;
  } catch (error) { state.error = error.message; }
  finally { state.loading = false; }
  return state;
}`;
const dashboardSolution = `${timeoutSolution}
const endpoints = ['/api/profile', '/api/progress', '/api/recommendations'];
async function readJson(url, request = fetch) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetchWithTimeout(url, 4000, request);
      return await response.json();
    } catch (error) {
      if (attempt === 1 || /^HTTP 4\\d\\d$/.test(error.message)) throw error;
    }
  }
}
async function loadDashboard(request = fetch) {
  const state = { loading: true, data: null, error: null };
  try { state.data = await Promise.all(endpoints.map((url) => readJson(url, request))); }
  catch (error) { state.error = error.message; }
  finally { state.loading = false; }
  return state;
}`;

const timeoutChecks = [
  check("Une réponse valide est retournée et reçoit un signal d'annulation", "A successful response is returned with an abort signal", "const response = { ok: true, status: 200 }; let signal; const actual = await fetchWithTimeout('/api/catalog', 20, (_, options) => { signal = options.signal; return Promise.resolve(response); }); return actual === response && signal instanceof AbortSignal && !signal.aborted;"),
  check("Le timer est libéré après une réponse réussie", "The timer is cleared after a successful response", "let signal; await fetchWithTimeout('/api/catalog', 5, (_, options) => { signal = options.signal; return Promise.resolve({ ok: true, status: 200 }); }); await new Promise((resolve) => setTimeout(resolve, 20)); return !signal.aborted;"),
  check("Une panne réseau n'est pas transformée en succès", "A network failure is never reported as success", "try { await fetchWithTimeout('/api/catalog', 20, () => Promise.reject(new Error('offline'))); return false; } catch (error) { return error.message === 'offline'; }"),
  check("Chaque requête reçoit son propre signal", "Each request gets an independent abort signal", "const signals = []; await Promise.all([fetchWithTimeout('/api/catalog', 20, (_, { signal }) => { signals.push(signal); return Promise.resolve({ ok: true, status: 200 }); }), fetchWithTimeout('/api/profile', 20, (_, { signal }) => { signals.push(signal); return Promise.resolve({ ok: true, status: 200 }); })]); return signals.length === 2 && signals[0] !== signals[1];"),
  check("404 et 500 échouent explicitement", "404 and 500 fail explicitly", "return (await Promise.all([404, 500].map(async (status) => { try { await fetchWithTimeout('/api/catalog', 20, () => Promise.resolve({ ok: false, status })); return false; } catch (error) { return error.message === 'HTTP ' + status; } }))).every(Boolean);"),
  check("Le timeout annule vraiment une requête bloquée", "Timeout actually aborts a stalled request", "let aborted = false; try { await fetchWithTimeout('/api/catalog', 5, (_, { signal }) => new Promise((_, reject) => signal.addEventListener('abort', () => { aborted = true; reject(new Error('Aborted')); }, { once: true }))); return false; } catch { return aborted; }")
];
const catalogChecks = [
  check("200 rend les données et clôt loading", "200 returns data and clears loading", "const items = [{ title: 'HTML' }]; const state = await loadCatalog(() => Promise.resolve({ ok: true, status: 200, json: async () => ({ items }) })); return state.loading === false && state.error === null && state.data === items;"),
  check("Un catalogue vide est un succès, pas une erreur", "An empty catalog is success, not an error", "const state = await loadCatalog(() => Promise.resolve({ ok: true, status: 200, json: async () => ({ items: [] }) })); return state.loading === false && state.error === null && Array.isArray(state.data) && state.data.length === 0;"),
  check("Un corps JSON illisible rend une erreur, pas des données", "Invalid JSON produces an error, not data", "const state = await loadCatalog(() => Promise.resolve({ ok: true, status: 200, json: async () => { throw new Error('Invalid JSON'); } })); return state.loading === false && state.data === null && state.error === 'Invalid JSON';"),
  check("La route appelée reste le catalogue", "Only the catalog endpoint is requested", "let route; await loadCatalog((url) => { route = url; return Promise.resolve({ ok: true, status: 200, json: async () => ({ items: [] }) }); }); return route === '/api/catalog';"),
  check("404, 500, offline et JSON invalide gardent data vide", "404, 500, offline, and invalid JSON leave data empty", "const requests = [() => Promise.resolve({ ok: false, status: 404 }), () => Promise.resolve({ ok: false, status: 500 }), () => Promise.reject(new Error('offline')), () => Promise.resolve({ ok: true, status: 200, json: async () => ({ items: null }) })]; return (await Promise.all(requests.map(loadCatalog))).every((state) => state.loading === false && state.data === null && typeof state.error === 'string' && state.error.length > 0);")
];
const dashboardChecks = [
  check("Le dashboard termine le chargement et rend les trois réponses simulées", "Dashboard finishes loading with three responses", "const calls = []; const state = await loadDashboard((url) => { calls.push(url); return Promise.resolve({ ok: true, status: 200, json: async () => ({ url }) }); }); return state.loading === false && state.error === null && JSON.stringify(state.data?.map((item) => item.url)) === JSON.stringify(endpoints) && calls.length === 3;"),
  check("Des réponses arrivant dans le désordre restent dans l'ordre demandé", "Responses completing out of order retain request order", "const state = await loadDashboard((url) => new Promise((resolve) => setTimeout(() => resolve({ ok: true, status: 200, json: async () => ({ url }) }), url === '/api/profile' ? 10 : 0))); return state.error === null && state.data?.map((item) => item.url).join(',') === endpoints.join(',');"),
  check("Une panne réseau répétée s'arrête après deux appels", "Repeated network failures stop after two calls", "let calls = 0; const state = await loadDashboard((url) => { if (url === '/api/progress') { calls++; return Promise.reject(new Error('offline')); } return Promise.resolve({ ok: true, status: 200, json: async () => ({ url }) }); }); return calls === 2 && state.loading === false && state.data === null && state.error === 'offline';"),
  check("Une réponse invalide ne devient pas une liste de données partielles", "An invalid response does not become partial data", "const state = await loadDashboard((url) => Promise.resolve(url === '/api/progress' ? { ok: false, status: 500 } : { ok: true, status: 200, json: async () => ({ url }) })); return state.loading === false && state.data === null && state.error === 'HTTP 500';"),
  check("Une erreur temporaire est retentée une seule fois", "A transient error is retried exactly once", "let calls = 0; const state = await loadDashboard((url) => { if (url === '/api/progress' && ++calls === 1) return Promise.resolve({ ok: false, status: 500 }); return Promise.resolve({ ok: true, status: 200, json: async () => ({ url }) }); }); return calls === 2 && state.loading === false && state.error === null && state.data?.[1]?.url === '/api/progress';"),
  check("404 n'est jamais retenté ; deux échecs temporaires arrêtent le chargement", "404 is never retried; two transient failures stop loading", "let notFound = 0, unavailable = 0; const request = (status, count) => async (url) => ({ ok: url !== '/api/progress', status, json: async () => ({ url, count: ++count.calls }) }); const a = await loadDashboard((url) => { if (url === '/api/progress') notFound++; return request(404, { calls: 0 })(url); }); const b = await loadDashboard((url) => { if (url === '/api/progress') unavailable++; return request(500, { calls: 0 })(url); }); return notFound === 1 && unavailable === 2 && a.loading === false && b.loading === false && a.data === null && b.data === null && a.error === 'HTTP 404' && b.error === 'HTTP 500';")
];

const cases = [
  { id: "js-hardening-fetch-timeout", title: T("Fetch avec timeout", "Fetch with timeout"), brief: T("Écris fetchWithTimeout(url, ms, request) : retourne la réponse 200, refuse une erreur HTTP et annule une requête bloquée ; libère toujours le timer.", "Write fetchWithTimeout(url, ms, request): return a 200 response, reject HTTP failures, abort stalled requests, and always clear the timer."), starter: T("async function fetchWithTimeout(url, ms = 4000, request = fetch) {\n  // Ajoute l'annulation, le contrôle HTTP et le nettoyage.\n}", "async function fetchWithTimeout(url, ms = 4000, request = fetch) {\n  // Add abort, HTTP checking, and cleanup.\n}"), solution: timeoutSolution, tests: timeoutChecks, example: "const controller = new AbortController(); // A signal can cancel a pending operation." },
  { id: "js-hardening-load-catalog-state", title: T("État réseau complet", "Complete network state"), brief: T("Expose loading/data/error pour un catalogue valide et distingue 404, 500, offline et charge utile malformée.", "Expose loading/data/error for a valid catalog; distinguish 404, 500, offline, and malformed payloads."), starter: T(`${timeoutSolution}\nasync function loadCatalog(request = fetch) {\n  // Retourne { loading, data, error } même si la requête échoue.\n}`, `${timeoutSolution}\nasync function loadCatalog(request = fetch) {\n  // Return { loading, data, error } even when the request fails.\n}`), solution: catalogSolution, tests: catalogChecks, example: "const state = { loading: true, data: null, error: null };" },
  { id: "js-hardening-parallel-dashboard", title: T("Dashboard parallèle", "Parallel dashboard"), brief: T("Charge trois endpoints en parallèle, conserve leur ordre, retente une erreur temporaire une fois et clôt l'état après un échec permanent.", "Load three endpoints in parallel, preserve their order, retry a transient failure once, and finish the state after a permanent failure."), starter: T(`${timeoutSolution}\nconst endpoints = ['/api/profile', '/api/progress', '/api/recommendations'];\nasync function readJson(url, request = fetch) {\n  // Relis au plus une fois après une erreur temporaire.\n}\nasync function loadDashboard(request = fetch) {\n  // Rassemble les réponses ou une erreur lisible.\n}`, `${timeoutSolution}\nconst endpoints = ['/api/profile', '/api/progress', '/api/recommendations'];\nasync function readJson(url, request = fetch) {\n  // Retry at most once after a transient failure.\n}\nasync function loadDashboard(request = fetch) {\n  // Collect responses or a readable error.\n}`), solution: dashboardSolution, tests: dashboardChecks, example: "const values = await Promise.all([Promise.resolve('profile'), Promise.resolve('progress')]);" }
];

function courseFor(item) {
  return {
    fr: { introduction: item.brief.fr, sections: [
      { title: "Contrat réseau", paragraphs: [item.brief.fr, "Injecte une fonction request pour simuler les réponses sans appeler le réseau réel."], example: item.example },
      { title: "Échec observable", paragraphs: ["Vérifie séparément une réponse HTTP invalide et une promesse rejetée.", "Un timeout doit annuler la requête, pas seulement afficher un message."] },
      { title: "État final", paragraphs: ["L'état loading revient à false sur tous les chemins.", "Une erreur ne doit pas laisser des données partielles présentées comme complètes."] }
    ], vocabulary: [["annulation", "Signal qui interrompt une requête en cours."], ["retry", "Nouvelle tentative bornée après une erreur temporaire."], ["état réseau", "Chargement, données et erreur visibles pour l'utilisateur."]], check: ["Le succès retourne les données attendues.", "Une erreur permanente n'est pas retentée.", "L'état final ne reste pas en chargement."] },
    en: { introduction: item.brief.en, sections: [
      { title: "Network contract", paragraphs: [item.brief.en, "Inject a request function to simulate responses without reaching the real network."], example: item.example },
      { title: "Observable failure", paragraphs: ["Check an invalid HTTP response and a rejected promise separately.", "A timeout must abort the request, not merely display a message."] },
      { title: "Final state", paragraphs: ["Loading returns to false along every path.", "An error must not present partial data as a complete result."] }
    ], vocabulary: [["abort", "A signal that cancels a request in flight."], ["retry", "A bounded additional attempt after a transient failure."], ["network state", "Loading, data, and error visible to the user."]], check: ["Success returns the expected data.", "A permanent failure is not retried.", "The final state is not stuck loading."] }
  };
}
function guideFor(item) {
  return { fr: { prerequisites: ["Connaître les promesses et async/await.", "Savoir lire une réponse HTTP."], objectives: [item.brief.fr], steps: ["Commence par le succès avec une requête injectée.", "Simule une erreur HTTP puis une erreur réseau.", "Contrôle la fin de loading et le nombre de tentatives."], mistakes: [`Pour ${item.title?.fr || "le quiz async"}, confondre une réponse HTTP invalide avec une réponse utile.`, "Traiter un 404 comme une erreur temporaire.", "Oublier d'annuler une requête bloquée."] }, en: { prerequisites: ["Know promises and async/await.", "Know how to read an HTTP response."], objectives: [item.brief.en], steps: ["Start with a successful injected request.", "Simulate an HTTP error and then a network error.", "Check loading and the number of attempts."], mistakes: [`For ${item.title?.en || "the async quiz"}, confusing an HTTP failure with useful data.`, "Treating 404 as a transient failure.", "Forgetting to abort a stalled request."] } };
}
function lessonFor(item, type = "js") {
  const course = courseFor(item), guide = guideFor(item);
  return { id: item.id, type, title: item.title, brief: item.brief, theory: item.brief, course, guide,
    pedagogy: getPedagogy(item.id, { course, guide, title: item.title, brief: item.brief, solution: item.example, type }),
    skills: ["async-await", "network-resilience"], difficulty: type === "project" ? "project" : "intermediate", durationMin: type === "project" ? 140 : 45,
    starterCode: item.starter, solution: item.solution, tests: item.tests,
    hint: T("Simule le succès, puis 404 et 500 ; compte les tentatives et assure-toi que loading se termine.", "Simulate success, then 404 and 500; count attempts and make sure loading finishes."), xp: type === "project" ? 120 : 60 };
}
function projectFor() {
  const item = { id: "js-hardening-api-lab", title: T("Lab : client API résilient", "Lab: resilient API client"), brief: T("Assemble timeout, états réseau et chargement parallèle ; retente une erreur temporaire une seule fois sans retenter un 404.", "Combine timeout, network states, and parallel loading; retry a transient failure exactly once without retrying a 404."), example: "const result = await Promise.all([Promise.resolve('one'), Promise.resolve('two')]);", starter: T("// Ajoute fetchWithTimeout, readJson, loadDashboard et les trois endpoints.\n", "// Add fetchWithTimeout, readJson, loadDashboard, and the three endpoints.\n"), solution: dashboardSolution, tests: [...timeoutChecks, ...dashboardChecks,
    check("Un endpoint 401 n'est pas retenté", "A 401 endpoint is never retried", "let attempts = 0; const state = await loadDashboard((url) => { if (url === '/api/profile') { attempts++; return Promise.resolve({ ok: false, status: 401 }); } return Promise.resolve({ ok: true, status: 200, json: async () => ({ url }) }); }); return attempts === 1 && state.loading === false && state.data === null && state.error === 'HTTP 401';"),
    check("Un endpoint 503 reste une erreur après une seule reprise", "A 503 endpoint remains an error after one retry", "let attempts = 0; const state = await loadDashboard((url) => { if (url === '/api/recommendations') { attempts++; return Promise.resolve({ ok: false, status: 503 }); } return Promise.resolve({ ok: true, status: 200, json: async () => ({ url }) }); }); return attempts === 2 && state.loading === false && state.data === null && state.error === 'HTTP 503';")
  ] };
  return { ...lessonFor(item, "project"), project: true, rubric: T(["La réponse HTTP et le timeout sont testés sur des cas distincts.", "Les trois réponses sont rendues dans l'ordre sans masquer un échec.", "Une erreur temporaire est retentée une seule fois ; un 404 ne l'est jamais.", "L'état loading se termine et l'erreur reste explicite."], ["HTTP failure and timeout are tested as separate cases.", "The three responses retain their order without hiding a failure.", "A transient error is retried exactly once; 404 is never retried.", "Loading finishes and the error stays explicit."]) };
}
function quizFor() {
  const title = T("Quiz : résilience async", "Quiz: async resilience"), brief = T("Choisis une réponse adaptée aux échecs réseau.", "Choose the right response to network failures.");
  const choices = (items) => items.map(([id, fr, en]) => ({ id, label: T(fr, en) }));
  const explanation = T("Un échec permanent doit être explicite ; un retry temporaire reste borné et loading finit toujours.", "Permanent failures stay explicit; transient retries are bounded, and loading always ends.");
  const questions = [
    { id: "js-hardening-async-quiz-single", type: "single", prompt: T("Une requête renvoie 404. Que fait le client ?", "A request returns 404. What should the client do?"), choices: choices([["stop", "Afficher l'erreur sans retry", "Show the error without retry"], ["retry", "Retenter sans limite", "Retry forever"], ["empty", "Afficher des données vides comme un succès", "Show empty data as success"]]), answer: "stop", explanation },
    { id: "js-hardening-async-quiz-multiple", type: "multiple", prompt: T("Quelles actions évitent un chargement bloqué ?", "Which actions prevent loading from staying stuck?"), choices: choices([["finally", "Remettre loading à false dans finally", "Clear loading in finally"], ["timer", "Libérer le timer du timeout", "Clear the timeout timer"], ["ignore", "Ignorer les promesses rejetées", "Ignore rejected promises"]]), answer: ["finally", "timer"], explanation },
    { id: "js-hardening-async-quiz-tf", type: "true-false", prompt: T("Vrai ou faux : Promise.all garde l'ordre des résultats même si les réponses arrivent dans le désordre.", "True or false: Promise.all preserves result order even when responses arrive out of order."), choices: choices([["true", "Vrai", "True"], ["false", "Faux", "False"]]), answer: "true", explanation },
    { id: "js-hardening-async-quiz-order", type: "ordering", prompt: T("Ordonne le cycle d'une requête avec timeout.", "Order the lifecycle of a request with a timeout."), choices: choices([["controller", "Créer le contrôleur", "Create the controller"], ["request", "Passer son signal à la requête", "Pass its signal to the request"], ["check", "Vérifier le statut HTTP", "Check HTTP status"], ["cleanup", "Libérer le timer", "Clear the timer"]]), answer: ["controller", "request", "check", "cleanup"], explanation },
    { id: "js-hardening-async-quiz-code", type: "code-reading", prompt: T("Quel code limite un retry à une seule nouvelle tentative ?", "Which code limits retry to one additional attempt?"), choices: choices([["bounded", "for (let attempt = 0; attempt < 2; attempt++)", "for (let attempt = 0; attempt < 2; attempt++)"], ["unbounded", "while (true)", "while (true)"], ["none", "return fetch(url)", "return fetch(url)"]]), answer: "bounded", explanation },
    { id: "js-hardening-async-quiz-open", type: "short-open", prompt: T("Nomme le mécanisme qui annule une requête bloquée.", "Name the mechanism that aborts a stalled request."), choices: [], answer: T(["AbortController"], ["AbortController"]), keywords: ["AbortController"], explanation }
  ];
  const base = quizLesson({ id: "js-hardening-async-quiz", title: [title.fr, title.en], brief: [brief.fr, brief.en], question: questions[0].prompt, options: questions[0].choices, answer: "stop", explanation, xp: 35 });
  const course = courseFor({ brief, example: "try { await request(); } finally { clearTimeout(timer); }" }), guide = guideFor({ title, brief });
  return { ...base, course, guide, pedagogy: getPedagogy(base.id, { course, guide, title, brief, type: "quiz" }), questions, passingScore: 75, randomizeQuestions: false };
}

export const jsAsyncResilienceModule = module("js-async-resilience", "Async, API et résilience", "Async, APIs, and resilience", [
  ...cases.map((item) => lessonFor(item)), projectFor(), quizFor()
]);
