import { getPedagogy } from "./pedagogy.js";

const T = (fr, en) => ({ fr, en });
const check = (fr, en, value) => ({ type: "jsExpression", label: T(fr, en), value });

const solution = `function traceScenario(name, callback, tools = { log: console, clock: performance }) {
  const { log, clock } = tools;
  log.group(name);
  clock.mark(name + ':start');
  try {
    const context = Object.freeze({ name, values: Object.freeze([name]) });
    const result = callback(context);
    log.table([{ type: typeof result, object: result instanceof Object }]);
    return structuredClone(result ?? null);
  } catch (error) {
    return { error: error?.message ?? String(error), stack: error?.stack ?? '' };
  } finally {
    clock.mark(name + ':end');
    clock.measure(name, name + ':start', name + ':end');
    log.groupEnd();
  }
}`;

const events = "const events = []; const log = { group: (name) => events.push('group:' + name), table: (rows) => events.push('table:' + rows[0].type), groupEnd: () => events.push('end') }; const clock = { mark: (name) => events.push('mark:' + name), measure: (name) => events.push('measure:' + name) };";
const tests = [
  check("Le callback reçoit le nom et un contexte figé", "Callback receives a name and frozen context", "let input; traceScenario('review', (context) => { input = context; return { ok: true }; }); return input.name === 'review' && Object.isFrozen(input) && Object.isFrozen(input.values) && input.values[0] === 'review';"),
  check("Le callback n'est invoqué qu'une fois", "Callback is called exactly once", "let count = 0; traceScenario('one', () => { count++; return 1; }); return count === 1;"),
  check("Un objet est rendu avec ses valeurs", "Object values are preserved", "const result = traceScenario('ok', () => ({ ok: true, score: 7 })); return result.ok === true && result.score === 7;"),
  check("Le résultat ne partage pas la référence du callback", "Returned result does not share the callback reference", "const source = { nested: { count: 1 } }; const result = traceScenario('copy', () => source); result.nested.count = 2; return source.nested.count === 1 && result.nested.count === 2;"),
  check("Un cycle de données clonable garde sa forme", "Cloneable cyclic data keeps its structure", "const source = {}; source.self = source; const result = traceScenario('cycle', () => source); return result !== source && result.self === result;"),
  check("Une valeur nulle reste nulle", "Null stays null", "return traceScenario('empty', () => null) === null;"),
  check("Le nombre zéro n'est pas perdu", "Numeric zero is not lost", "return traceScenario('zero', () => 0) === 0;"),
  check("Le booléen false n'est pas perdu", "Boolean false is not lost", "return traceScenario('false', () => false) === false;"),
  check("L'exception conserve son message", "Thrown error retains its message", "return traceScenario('failure', () => { throw new Error('Visible failure'); }).error === 'Visible failure';"),
  check("L'exception conserve une stack exploitable", "Thrown error retains a usable stack", "const result = traceScenario('failure', () => { throw new Error('Visible failure'); }); return typeof result.stack === 'string' && result.stack.includes('Visible failure');"),
  check("Une erreur non-Error garde une raison", "A non-Error failure keeps a reason", "const result = traceScenario('failure', () => { throw 'Unavailable'; }); return result.error === 'Unavailable';"),
  check("Une sortie impossible à cloner reste un échec explicite", "An uncloneable result is an explicit failure", "const result = traceScenario('failure', () => (() => true)); return typeof result.error === 'string' && result.error.length > 0;"),
  check("Une trace ouvre et ferme son groupe sur succès", "Success opens and closes its trace group", `${events} traceScenario('ok', () => 1, { log, clock }); return events[0] === 'group:ok' && events.at(-1) === 'end';`),
  check("Une trace classe le type retourné", "Trace logs the returned value type", `${events} traceScenario('ok', () => ({ ok: true }), { log, clock }); return events.includes('table:object');`),
  check("Le temps est mesuré entre les deux marques", "Duration is measured between start and end marks", `${events} traceScenario('ok', () => 1, { log, clock }); return events.indexOf('mark:ok:start') < events.indexOf('mark:ok:end') && events.indexOf('mark:ok:end') < events.indexOf('measure:ok');`),
  check("Le groupe se ferme après une exception", "The group closes after an exception", `${events} const result = traceScenario('fail', () => { throw new Error('No'); }, { log, clock }); return result.error === 'No' && events.at(-1) === 'end';`),
  check("L'exception termine aussi la mesure", "Failure also closes the timing measurement", `${events} traceScenario('fail', () => { throw new Error('No'); }, { log, clock }); return events.includes('mark:fail:end') && events.includes('measure:fail');`),
  check("L'échec ne présente pas une table de succès", "Failure does not log a success table", `${events} traceScenario('fail', () => { throw new Error('No'); }, { log, clock }); return !events.some((event) => event.startsWith('table:'));`),
  check("Deux traces distinctes gardent des marques distinctes", "Separate traces keep separate timing marks", `${events} traceScenario('first', () => 1, { log, clock }); traceScenario('second', () => 2, { log, clock }); return events.includes('mark:first:start') && events.includes('mark:second:start') && events.filter((event) => event === 'end').length === 2;`),
  check("Une erreur de clonage ferme aussi la trace", "Clone failure still closes its trace", `${events} const result = traceScenario('clone', () => (() => 1), { log, clock }); return Boolean(result.error) && events.at(-1) === 'end' && events.includes('measure:clone');`)
];

const title = T("Trace de debug", "Debug trace");
const brief = T("Crée traceScenario(name, callback) : clone une sortie sûre, conserve message et stack en cas d'échec, et ferme groupe et mesure sur chaque chemin.", "Build traceScenario(name, callback): clone the result, retain message and stack on failure, and close the group and timer on every path.");
const course = {
  fr: { introduction: brief.fr, sections: [
    { title: "Contexte du scénario", paragraphs: ["Donne un nom stable à la trace et passe au callback un contexte que celui-ci ne peut pas modifier.", "Vérifie une valeur objet et une valeur primitive sans traiter zéro ou false comme une absence."], example: "const context = Object.freeze({ name: 'review' });" },
    { title: "Diagnostic plutôt que silence", paragraphs: ["Capture une exception en conservant son message et sa stack.", "Une sortie non clonable est une erreur observable, pas un succès silencieux."] },
    { title: "Fin garantie", paragraphs: ["Ouvre le groupe et marque le début avant le callback.", "Utilise finally pour marquer la fin, mesurer la durée et refermer le groupe après succès ou échec."], example: "try { runStep(); } finally { console.groupEnd(); }" }
  ], vocabulary: [["trace", "Suite d'événements permettant de comprendre un résultat."], ["stack", "Chaîne d'appels qui situe une exception."], ["mesure", "Durée bornée par des marques nommées."]], check: ["La sortie conserve ses valeurs sans partager la source.", "Une exception a une raison consultable.", "Le groupe et la mesure se terminent aussi en échec."] },
  en: { introduction: brief.en, sections: [
    { title: "Scenario context", paragraphs: ["Give the trace a stable name and pass a context the callback cannot mutate.", "Check an object and a primitive; do not treat zero or false as missing."], example: "const context = Object.freeze({ name: 'review' });" },
    { title: "Diagnosis instead of silence", paragraphs: ["Capture an exception while retaining its message and stack.", "An uncloneable result is an observable failure, not silent success."] },
    { title: "Guaranteed completion", paragraphs: ["Open the group and mark the start before calling the callback.", "Use finally to mark the end, measure duration, and close the group after success or failure."], example: "try { runStep(); } finally { console.groupEnd(); }" }
  ], vocabulary: [["trace", "A sequence of events that explains a result."], ["stack", "A call chain that locates an exception."], ["measurement", "Duration bounded by named marks."]], check: ["Output preserves values without sharing the source.", "An exception has a readable cause.", "The group and measurement close after failure too."] }
};
const guide = {
  fr: { prerequisites: ["Savoir écrire une fonction callback.", "Connaître try/catch/finally."], objectives: ["Conserver le résultat sans alias mutable.", "Exposer une exception utile.", "Fermer les instruments sur succès et échec."], steps: ["Teste d'abord le résultat nominal.", "Force une exception dans le callback.", "Observe les événements du groupe et de la mesure avec des doublures injectées."], mistakes: ["Dans la trace de debug, retourner null après une erreur sans expliquer la cause.", "Oublier groupEnd dans un chemin d'échec.", "Confondre zéro et une absence de valeur."] },
  en: { prerequisites: ["Know how to write callbacks.", "Know try/catch/finally."], objectives: ["Preserve output without a mutable alias.", "Expose a useful exception.", "Close instruments after success and failure."], steps: ["Start with the successful result.", "Make the callback throw.", "Observe group and timing events with injected test doubles."], mistakes: ["In debug tracing, returning null after an error without a cause.", "Forgetting groupEnd on failure.", "Mistaking zero for a missing value."] }
};

export const jsDebugTraceLesson = {
  id: "js-hardening-debug-trace", type: "js", title, brief, theory: brief, course, guide,
  pedagogy: getPedagogy("js-hardening-debug-trace", { course, guide, title, brief, solution: course.fr.sections[0].example, type: "javascript" }),
  skills: ["debugging", "error-diagnostics", "user-timing"], difficulty: "intermediate", durationMin: 55,
  starterCode: T("function traceScenario(name, callback, tools = { log: console, clock: performance }) {\n  // Conserve un résultat ou une erreur, puis ferme les instruments.\n}", "function traceScenario(name, callback, tools = { log: console, clock: performance }) {\n  // Return a result or error, then close the instruments.\n}"),
  solution, tests, hint: T("Commence par le callback et sa sortie ; ajoute try/catch puis finally pour les instruments.", "Start with the callback and result; add try/catch, then finally for the instruments."), xp: 55
};
