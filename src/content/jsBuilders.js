function jsRuntimeTests(id) {
  const runtime = {
    "js-01-variables": [
      { type: "jsExpression", label: { fr: "Le prix et la quantité donnent 48", en: "Price and quantity produce 48" }, value: "return price === 12 && quantity === 4 && total === price * quantity && total === 48;" }
    ],
    "js-01-conditionals": [
      { type: "jsExpression", label: { fr: "13 ans et plus sont acceptés", en: "13 and older are accepted" }, value: "return canStart(13) === true && canStart(14) === true && canStart(30) === true;" },
      { type: "jsExpression", label: { fr: "Les âges inférieurs à 13 sont refusés", en: "Ages below 13 are refused" }, value: "return canStart(12) === false && canStart(0) === false && canStart(11) === false;" }
    ],
    "js-01-strings-template": [
      { type: "jsExpression", label: { fr: "Le message initial utilise name et xp", en: "The initial message uses name and xp" }, value: "return typeof message === 'string' && message === formatProgress(name, xp) && message.includes(name) && message.includes(String(xp));" },
      { type: "jsExpression", label: { fr: "Le message suit aussi d'autres noms et XP", en: "The message follows other names and XP values" }, value: "return [['Nora', 40], ['Maya', 30]].every(([learner, score]) => { const result = formatProgress(learner, score); return typeof result === 'string' && result.includes(learner) && result.includes(String(score)); }) && formatProgress('Maya', 40) !== formatProgress('Maya', 120);" }
    ],
    "js-02-functions": [
      { type: "jsExpression", label: { fr: "Avant 100, le niveau reste Starter", en: "Below 100, the level stays Starter" }, value: "return getLevel(0) === 'Starter' && getLevel(50) === 'Starter' && getLevel(99) === 'Starter';" },
      { type: "jsExpression", label: { fr: "100 inclus et 499 sont Builder", en: "100 inclusive and 499 are Builder" }, value: "return getLevel(100) === 'Builder' && getLevel(300) === 'Builder' && getLevel(499) === 'Builder';" },
      { type: "jsExpression", label: { fr: "500 inclus et au-delà sont Pre-junior", en: "500 inclusive and above are Pre-junior" }, value: "return getLevel(500) === 'Pre-junior' && getLevel(800) === 'Pre-junior';" }
    ],
    "js-02-parameters": [
      { type: "jsExpression", label: { fr: "Le badge suit le nom et l'XP pour deux personnes", en: "The badge follows the name and XP for two people" }, value: "return [['Maya', 120], ['Nora', 40]].every(([name, xp]) => { const badge = makeBadge(name, xp); return typeof badge === 'string' && badge.includes(name) && badge.includes(String(xp)); });" },
      { type: "jsExpression", label: { fr: "Changer un seul paramètre change la phrase", en: "Changing one parameter changes the message" }, value: "return makeBadge('Maya', 40) !== makeBadge('Maya', 120) && makeBadge('Nora', 120) !== makeBadge('Maya', 120);" }
    ],
    "js-02-default-parameters": [
      { type: "jsExpression", label: { fr: "Sans argument ou avec undefined, le nom par défaut est utilisé", en: "Omitted and undefined arguments use the default name" }, value: "const fallback = greet(); return typeof fallback === 'string' && /(?:apprenant|learner)/i.test(fallback) && fallback === greet(undefined);" },
      { type: "jsExpression", label: { fr: "Un nom fourni remplace réellement la valeur par défaut", en: "A supplied name really replaces the default" }, value: "return ['Maya', 'Nora'].every((name) => { const greeting = greet(name); return typeof greeting === 'string' && greeting.includes(name) && greeting !== greet(); });" }
    ],
    "js-02-object-method": [
      { type: "jsExpression", label: "La méthode complete modifie réellement done", value: "lesson.complete(); return lesson.done === true;" }
    ],
    "js-03-arrays": [
      { type: "jsExpression", label: { fr: "Le filtre conserve tous les cours HTML, sans muter la source", en: "Filtering retains every HTML course without mutating the source" }, value: "return (() => { const source = [{ track: 'css' }, { track: 'html', id: 1 }, { track: 'html', id: 2 }]; const result = onlyHtml(source); return Array.isArray(result) && result.length === 2 && result[0] === source[1] && result[1] === source[2] && JSON.stringify(source) === '[{\"track\":\"css\"},{\"track\":\"html\",\"id\":1},{\"track\":\"html\",\"id\":2}]' && result !== source; })();" },
      { type: "jsExpression", label: { fr: "Sans correspondance, le filtre rend une liste vide", en: "With no match, filtering returns an empty list" }, value: "return Array.isArray(htmlCourses) && htmlCourses.length === 1 && htmlCourses[0].track === 'html' && JSON.stringify(onlyHtml([{ track: 'css' }])) === '[]';" }
    ],
    "js-03-map": [
      { type: "jsExpression", label: { fr: "map conserve les titres dans l'ordre et ne modifie pas les objets", en: "map preserves title order without changing the source objects" }, value: "return (() => { const source = [{ title: 'CSS' }, { title: 'HTML' }, { title: 'JS' }]; const result = courseTitles(source); return JSON.stringify(result) === '[\"CSS\",\"HTML\",\"JS\"]' && JSON.stringify(source) === '[{\"title\":\"CSS\"},{\"title\":\"HTML\"},{\"title\":\"JS\"}]' && result !== source; })();" },
      { type: "jsExpression", label: { fr: "La liste vide et les titres initiaux sont traités", en: "Empty and original title lists are handled" }, value: "return JSON.stringify(titles) === '[\"HTML\",\"CSS\"]' && JSON.stringify(courseTitles([])) === '[]';" }
    ],
    "js-03-filter-manual": [
      { type: "jsExpression", label: { fr: "Seuls les cours réussis sont retenus, même si l'ordre change", en: "Only passed courses are kept even when input order changes" }, value: "return (() => { const source = [{ id: 1, passed: false }, { id: 2, passed: true }, { id: 3, passed: true }]; const result = passedCourses(source); return result.length === 2 && result[0] === source[1] && result[1] === source[2] && JSON.stringify(source) === '[{\"id\":1,\"passed\":false},{\"id\":2,\"passed\":true},{\"id\":3,\"passed\":true}]'; })();" },
      { type: "jsExpression", label: { fr: "Aucun succès rend une liste vide", en: "No passing courses return an empty list" }, value: "return JSON.stringify(passedCourses([{ passed: false }])) === '[]' && passed.length === 1 && passed[0].passed === true;" }
    ],
    "js-03-reduce-xp": [
      { type: "jsExpression", label: "La réduction calcule un total de 100 XP", value: "return totalXp === 100;" }
    ],
    "js-03-find": [
      { type: "jsExpression", label: "cssCourse est bien l'objet dont l'id vaut css", value: "return cssCourse?.id === 'css';" }
    ],
    "js-03-some": [
      { type: "jsExpression", label: "hasCompleted vaut true lorsqu'une leçon est terminée", value: "return hasCompleted === true;" }
    ],
    "js-05-storage": [
      { type: "jsExpression", label: "Le thème est réellement enregistré sous la bonne clé", value: "return localStorage.getItem('pulsa-theme') === theme;" }
    ],
    "js-05-json-settings": [
      { type: "jsExpression", label: "Le JSON relu conserve toutes les préférences", value: "return parsedSettings.theme === 'happy' && parsedSettings.minutes === 30;" }
    ]
  };

  return runtime[id] || [];
}

function jsCheckLabel(check) {
  const labels = {
    "const quantity": "Une constante quantity est déclarée",
    "const total": "Une constante total est déclarée",
    "price * quantity": "Le total est calculé depuis price et quantity",
    "function canStart": "La fonction canStart est déclarée",
    "return": "La fonction retourne explicitement un résultat",
    "age >= 13": "La comparaison inclut le seuil de 13 ans",
    "const message": "Une constante message est déclarée",
    "`": "Un template literal est utilisé",
    "${name}": "Le nom est interpolé dans le message",
    "${xp}": "L'XP est interpolée dans le message",
    "console.log": "Une information est envoyée dans la console",
    "console.warn": "Un avertissement est envoyé dans la console",
    "lesson": "Le message utilise la valeur lesson",
    ".filter": "filter est utilisé pour sélectionner des éléments",
    ".map": "map est utilisé pour transformer la collection",
    ".reduce": "reduce est utilisé pour combiner la collection",
    ".find": "find est utilisé pour rechercher un élément",
    ".some": "some est utilisé pour vérifier l'existence",
    "localStorage.setItem": "Une valeur est enregistrée dans localStorage",
    "JSON.stringify": "Les réglages sont sérialisés en JSON",
    "JSON.parse": "Le JSON est reconstruit en objet",
    "await fetch": "La réponse réseau est attendue",
    "response.json": "Le corps JSON est lu",
    "response.ok": "Le statut HTTP est vérifié",
    "preventDefault": "Le rechargement natif du formulaire est empêché",
    "classList.toggle": "La classe active est basculée",
    "addEventListener": "Un événement utilisateur est écouté",
    "querySelector": "Les éléments utiles sont sélectionnés"
  };
  return labels[check] || `Le code utilise ${check}`;
}

function jsSolution(id, fallback) {
  const solutions = {
    "js-01-variables": `const price = 12;
const quantity = 4;
const total = price * quantity;
console.log(total);`,
    "js-01-conditionals": `function canStart(age) {
  return age >= 13;
}`,
    "js-01-strings-template": {
      fr: "function formatProgress(name, xp) {\n  return `${name} possède ${xp} XP`;\n}\nconst name = 'Maya';\nconst xp = 120;\nconst message = formatProgress(name, xp);\nconsole.log(message);",
      en: "function formatProgress(name, xp) {\n  return `${name} has ${xp} XP`;\n}\nconst name = 'Maya';\nconst xp = 120;\nconst message = formatProgress(name, xp);\nconsole.log(message);"
    },
    "js-01-errors-console": {
      fr: "const lesson = 'JavaScript';\nconsole.log(`Leçon chargée : ${lesson}`);\nconsole.warn('Pense à lancer les tests.');",
      en: "const lesson = 'JavaScript';\nconsole.log(`Lesson loaded: ${lesson}`);\nconsole.warn('Run the checks.');"
    },
    "js-02-functions": `function getLevel(score) {
  if (score < 100) return "Starter";
  if (score < 500) return "Builder";
  return "Pre-junior";
}`,
    "js-03-arrays": `function onlyHtml(courses) {
  return courses.filter((course) => course.track === 'html');
}
const courses = [{ track: 'html' }, { track: 'css' }];
const htmlCourses = onlyHtml(courses);
console.log(htmlCourses);`,
    "js-03-filter-manual": `function passedCourses(courses) {
  return courses.filter((course) => course.passed === true);
}
const courses = [{ passed: true }, { passed: false }];
const passed = passedCourses(courses);
console.log(passed);`,
    "js-04-dom-select-manual": "const app = document.querySelector('#app');\napp.textContent = 'PulsaTeach app';",
    "js-04-events-manual": "const btn = document.querySelector('button');\nconst status = document.querySelector('[role=\"status\"]');\nbtn.addEventListener('click', () => {\n  status.textContent = 'Hello';\n});",
    "js-04-update-dom-manual": "const title = document.querySelector('h1');\ntitle.textContent = 'PulsaTeach';",
    "js-05-json-parse-manual": "const raw = '{\"theme\":\"dark\"}';\nconst config = JSON.parse(raw);",
    "js-05-localstorage-manual": "const config = { theme: 'dark' };\nlocalStorage.setItem('config', JSON.stringify(config));\nconst savedConfig = localStorage.getItem('config');",
    "js-05-fetch-manual": "async function loadData() {\n  const response = await fetch('/api/data');\n  return response.json();\n}",
    "js-04-dom-events": `<button id="plus">+1</button>
<span id="count">0</span>
<script>
  const button = document.querySelector("#plus");
  const count = document.querySelector("#count");

  button.addEventListener("click", () => {
    count.textContent = Number(count.textContent) + 1;
  });
</script>`,
    "js-05-storage": `const theme = 'happy';
localStorage.setItem('pulsa-theme', theme);`,
    "js-02-parameters": `function makeBadge(name, xp) {
  return name + " earned " + xp + " XP";
}`,
    "js-02-default-parameters": {
      fr: `function greet(name = "apprenant") {
  return "Bienvenue " + name;
}`,
      en: `function greet(name = "learner") {
  return "Welcome " + name;
}`
    },
    "js-02-object-method": `const lesson = {
  title: "Fonctions",
  done: false,
  complete() {
    this.done = true;
  }
};`,
    "js-03-map": `function courseTitles(courses) {
  return courses.map((course) => course.title);
}
const courses = [{ title: 'HTML' }, { title: 'CSS' }];
const titles = courseTitles(courses);
console.log(titles);`,
    "js-03-reduce-xp": `const lessons = [{ xp: 20 }, { xp: 35 }, { xp: 45 }];
const totalXp = lessons.reduce((sum, lesson) => sum + lesson.xp, 0);
console.log(totalXp);`,
    "js-03-find": `const courses = [{ id: "html" }, { id: "css" }, { id: "js" }];
const cssCourse = courses.find((course) => course.id === "css");`,
    "js-03-some": `const lessons = [{ done: false }, { done: true }];
const hasCompleted = lessons.some((lesson) => lesson.done);`,
    "js-04-class-toggle": `<button id="toggle">Toggle</button>
<article class="card">Carte</article>
<script>
  const button = document.querySelector("#toggle");
  const card = document.querySelector(".card");

  button.addEventListener("click", () => {
    card.classList.toggle("active");
  });
</script>`,
    "js-05-json-settings": `const settings = { theme: 'happy', minutes: 30 };
const savedSettings = JSON.stringify(settings);
const parsedSettings = JSON.parse(savedSettings);
console.log(parsedSettings);`,
    "js-06-fetch": `async function loadCourses() {
  const response = await fetch('/api/courses');
  const courses = await response.json();
  return courses;
}`,
    "js-04-form-submit": `<form id="task-form"><input id="task" /><button>Ajouter</button></form>
<script>
  const form = document.querySelector("#task-form");
  const field = document.querySelector("#task");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(field.value);
  });
</script>`,
    "js-06-fetch-errors": `async function loadProfile() {
  try {
    const response = await fetch("/api/profile");
    if (!response.ok) throw new Error("Request failed");
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}`,
    "js-07-final-project": `const state = { tasks: [] };

function render() {
  console.log(state.tasks);
}

function addTask(title) {
  state.tasks.push({ title, done: false });
  localStorage.setItem('pulsa-dashboard', JSON.stringify(state));
  render();
}`
  };

  return solutions[id] || fallback;
}
export { jsCheckLabel, jsRuntimeTests, jsSolution };
