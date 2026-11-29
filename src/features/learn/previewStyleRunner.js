import { isAllowedPreviewMessage } from "../../security/sandboxPolicy.js";

export function readComputedStyles(frame, tests) {
  const checks = tests.filter((test) => test.type === "computedStyle").map((test) => test.value);
  if (!checks.length || !frame?.contentWindow) return Promise.resolve([]);
  const requestId = crypto.randomUUID();
  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => { window.removeEventListener("message", receive); resolve([]); }, 800);
    const receive = (event) => {
      if (!isAllowedPreviewMessage(event, frame.contentWindow) || event.data?.type !== "pulsateach-computed-style-result" || event.data.requestId !== requestId) return;
      window.clearTimeout(timeout);
      window.removeEventListener("message", receive);
      resolve(event.data.results || []);
    };
    window.addEventListener("message", receive);
    frame.contentWindow.postMessage({ type: "pulsateach-computed-style-request", requestId, checks }, "*");
  });
}
