import { createPreview } from "../../lessonRuntime.js";
import { PREVIEW_IFRAME_SANDBOX } from "../../security/sandboxPolicy.js";

export async function runDomScenarios(lesson, source, locale) {
  const scenarios = [...new Set(lesson.tests.filter((item) => item.type === "domScenario").map((item) => item.value))];
  const results = [];
  for (const scenario of scenarios) {
    results.push({ scenario, pass: await runOne(lesson, source, locale, scenario) });
  }
  return results;
}

function runOne(lesson, source, locale, scenario) {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", PREVIEW_IFRAME_SANDBOX);
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.style.cssText = "position:fixed;width:1px;height:1px;left:-10000px;top:0";
  return new Promise((resolve) => {
    const requestId = crypto.randomUUID();
    let done = false;
    const finish = (pass) => {
      if (done) return;
      done = true;
      window.clearTimeout(timeout);
      window.removeEventListener("message", receive);
      frame.remove();
      resolve(pass);
    };
    const receive = (event) => {
      if (event.source !== frame.contentWindow || event.origin !== "null" || event.data?.type !== "pulsateach-dom-scenario-result" || event.data.requestId !== requestId) return;
      finish(event.data.pass === true);
    };
    const timeout = window.setTimeout(() => finish(false), 1800);
    window.addEventListener("message", receive);
    frame.addEventListener("load", () => frame.contentWindow?.postMessage({ type: "pulsateach-dom-scenario-request", requestId, scenario }, "*"), { once: true });
    frame.srcdoc = createPreview(lesson, source, locale);
    document.body.appendChild(frame);
  });
}
