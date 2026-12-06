import { ArrowRight, BookOpenCheck, CheckCircle2, Code2, PlayCircle } from "lucide-react";
import { publicTrackCatalog } from "./content/publicTrackCatalog.js";

const trackVisuals = {
  tools: { label: "OUTILS", tone: "tools", symbol: "01" },
  html: { label: "HTML", tone: "html", symbol: "</>" },
  css: { label: "CSS", tone: "css", symbol: "{}" }
};

const methodSteps = [
  { title: { fr: "Lire la tâche", en: "Read the task" }, text: { fr: "Comprends le résultat attendu avant de toucher au code.", en: "Understand the expected result before touching the code." } },
  { title: { fr: "Modifier", en: "Edit" }, text: { fr: "Travaille dans le navigateur et observe immédiatement le rendu.", en: "Work in the browser and inspect the output immediately." } },
  { title: { fr: "Vérifier", en: "Check" }, text: { fr: "Lance des tests précis et corrige le premier échec utile.", en: "Run precise checks and fix the first useful failure." } },
  { title: { fr: "Réutiliser", en: "Reuse" }, text: { fr: "Assemble les acquis dans un projet que tu peux expliquer.", en: "Combine what you learned in a project you can explain." } }
];

export default function LandingPage({ locale = "fr" }) {
  const fr = locale === "fr";
  const tracks = publicTrackCatalog.filter((track) => trackVisuals[track.id]);

  return (
    <div className="home-page overflow-x-clip text-ink">
      <section className="home-hero px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 lg:pt-28">
        <div className="home-hero__inner mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-14">
          <div className="home-hero__copy min-w-0">
            <p className="home-kicker"><span className="home-kicker__dot" aria-hidden="true" />{fr ? "Un atelier web, pas une leçon à regarder" : "A web workshop, not a lesson to watch"}</p>
            <h1 className="home-hero__title mt-6 max-w-3xl font-display font-semibold text-ink">
              {fr ? "Construis une vraie page web." : "Build a real web page."}{" "}<span>{fr ? "Comprends chaque ligne." : "Understand every line."}</span>
            </h1>
            <p className="home-hero__lead mt-6 max-w-xl text-lg leading-8 text-slate-700">
              {fr
                ? "De ta première balise HTML à une interface responsive : écris du code, vois ce qu’il produit, puis vérifie ton travail. À ton rythme, dans ton navigateur."
                : "From your first HTML element to a responsive interface: write code, see what it makes, then check your work. At your pace, in your browser."}
            </p>
            <div className="home-hero__actions mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/learn/html/html-getting-started/html-00-what-html-does" className="home-primary-action primary-button text-base">
                <PlayCircle className="size-5 shrink-0" />{fr ? "Premier exercice HTML · ~15 min" : "First HTML exercise · ~15 min"}<ArrowRight className="ml-auto size-4 shrink-0" />
              </a>
              <a href="/catalog" className="home-secondary-action secondary-button text-base">
                {fr ? "Comparer les formations" : "Compare courses"}<ArrowRight className="size-4" />
              </a>
            </div>
            <ul className="home-hero__reassurance mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-700">
              {[fr ? "Sans compte pour essayer" : "Try without an account", fr ? "Code sauvegardé localement" : "Code saved locally", fr ? "En français et en anglais" : "In French and English"].map((item) => (
                <li className="flex items-center gap-2" key={item}><CheckCircle2 className="size-4 shrink-0 text-indigoPop" aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>

          <WorkshopPreview locale={locale} />
        </div>
      </section>

      <section className="home-paths px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="starting-points-title">
        <div className="mx-auto max-w-7xl">
          <div className="home-section-heading grid gap-5 lg:grid-cols-[1fr_.65fr] lg:items-end">
            <div>
              <p className="eyebrow">{fr ? "Choisis ton point de départ" : "Choose your starting point"}</p>
              <h2 id="starting-points-title" className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                {fr ? "Un premier pas, puis le suivant." : "One first step, then the next."}
              </h2>
            </div>
            <p className="max-w-lg text-base leading-7 text-slate-600 lg:justify-self-end">
              {fr ? "Tes outils sont prêts ? Va directement vers HTML. Tu connais la structure d’une page ? Passe à CSS." : "Tools already set up? Go straight to HTML. Know your way around a page? Move on to CSS."}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {tracks.map((track, index) => {
              const visual = trackVisuals[track.id];
              return (
                <a href={track.firstHref || "/catalog"} key={track.id} className={`home-path-card home-path-card--${visual.tone} group flex min-w-0 flex-col p-6 sm:p-7`}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="home-path-card__symbol" aria-hidden="true">{visual.symbol}</span>
                    <span className="font-mono text-xs font-semibold tracking-[.14em] text-slate-600">0{index + 1} / {visual.label}</span>
                  </div>
                  <h3 className="mt-9 font-display text-2xl font-semibold leading-tight sm:text-3xl">{track.title[locale]}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{track.summary[locale]}</p>
                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/15 pt-5">
                    <span className="font-mono text-xs text-slate-700">{track.modules} {track.modules === 1 ? "module" : "modules"} · {track.lessons} {fr ? "leçons" : "lessons"}</span>
                    <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-method px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8" aria-labelledby="method-title">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div>
            <p className="home-method__kicker">{fr ? "Une leçon, quatre gestes" : "One lesson, four actions"}</p>
            <h2 id="method-title" className="mt-5 max-w-lg font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">{fr ? "Tu écris. Tu vois. Tu comprends." : "Write it. See it. Understand it."}</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-slate-300">{fr ? "Chaque étape relie une consigne à un résultat que tu peux vérifier toi-même." : "Every step connects a task to a result you can check yourself."}</p>
          </div>
          <ol className="home-method__steps grid gap-px sm:grid-cols-2">
            {methodSteps.map((step, index) => (
              <li className="home-method__step p-5 sm:p-6" key={step.title.fr}>
                <span className="font-mono text-sm text-emerald-300">0{index + 1} / 04</span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{step.title[locale]}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{step.text[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-final px-4 py-14 sm:px-6 sm:py-16 lg:px-8" aria-labelledby="home-final-title">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{fr ? "À toi d’essayer" : "Your turn"}</p>
            <h2 id="home-final-title" className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">{fr ? "Ta première page commence ici." : "Your first page starts here."}</h2>
            <p className="mt-3 text-base text-slate-700">{fr ? "Un exercice HTML guidé, accessible sans créer de compte." : "A guided HTML exercise you can try without creating an account."}</p>
          </div>
          <a href="/learn/html/html-getting-started/html-00-what-html-does" className="primary-button shrink-0">{fr ? "Ouvrir la leçon" : "Open lesson"}<ArrowRight className="size-4" aria-hidden="true" /></a>
        </div>
      </section>
    </div>
  );
}

function WorkshopPreview({ locale }) {
  const fr = locale === "fr";
  return (
    <figure className="home-workshop min-w-0 overflow-hidden" aria-label={fr ? "Exemple illustré de l’atelier PulsaTeach" : "Illustrated PulsaTeach workshop example"}>
      <figcaption className="home-workshop__bar flex items-center justify-between gap-3 px-4 py-3 text-white sm:px-5">
        <span className="flex items-center gap-2 font-mono text-xs"><span className="home-workshop__lights" aria-hidden="true"><i /><i /><i /></span><Code2 className="ml-2 size-4 text-emerald-300" aria-hidden="true" />index.html</span>
        <span className="font-mono text-[11px] text-slate-300">{fr ? "Exemple de leçon" : "Lesson example"}</span>
      </figcaption>
      <div className="home-workshop__task flex items-center gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
        <span className="home-workshop__task-icon"><BookOpenCheck className="size-5" aria-hidden="true" /></span>
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-indigoPop">{fr ? "La mission" : "The task"}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{fr ? "Créer une carte de conférence accessible" : "Build an accessible conference card"}</p>
        </div>
      </div>
      <div className="home-workshop__body grid">
        <div className="home-workshop__code min-w-0 px-5 py-6 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[.14em] text-emerald-300">01 / {fr ? "Tu écris" : "You write"}</p>
          <pre className="mt-6 overflow-x-auto font-mono text-[13px] leading-7 text-slate-100"><code><span className="text-sky-300">&lt;main&gt;</span>{"\n  "}<span className="text-sky-300">&lt;article&gt;</span>{"\n    "}<span className="text-sky-300">&lt;h1&gt;</span>PulsaConf<span className="text-sky-300">&lt;/h1&gt;</span>{"\n    "}<span className="text-sky-300">&lt;p&gt;</span>{fr ? "Atelier CSS" : "CSS workshop"}<span className="text-sky-300">&lt;/p&gt;</span>{"\n  "}<span className="text-sky-300">&lt;/article&gt;</span>{"\n"}<span className="text-sky-300">&lt;/main&gt;</span></code></pre>
        </div>
        <div className="home-workshop__output min-w-0 px-5 py-6 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[.14em] text-slate-600">02 / {fr ? "Tu vois" : "You see"}</p>
          <div className="home-workshop__render mt-6 bg-white p-5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-indigoPop">PulsaConf / 01</p>
            <p className="mt-4 font-display text-3xl font-semibold leading-none text-ink">PulsaConf</p>
            <p className="mt-3 text-sm text-slate-700">{fr ? "Atelier CSS" : "CSS workshop"}</p>
            <span className="mt-5 block h-1 w-12 rounded-full bg-orangePop" aria-hidden="true" />
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-700"><CheckCircle2 className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />{fr ? "Un résultat visible, pas juste du code" : "A visible result, not just code"}</p>
        </div>
      </div>
    </figure>
  );
}
