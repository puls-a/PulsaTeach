import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repository = "puls-a/PulsaTeach";
const site = "https://pulsateach.com";
const shaPattern = /^[a-f\d]{40}$/i;

export function productionDeployment(event) {
  const deployment = event?.deployment;
  const status = event?.deployment_status;
  if (event?.repository?.full_name !== repository || deployment?.environment !== "Production" || status?.environment !== "Production") return null;
  if (status?.state !== "success" || deployment?.creator?.login !== "vercel[bot]" || status?.creator?.login !== "vercel[bot]") return null;
  if (!shaPattern.test(deployment.sha || "") || !Number.isInteger(deployment.id) || !Number.isInteger(status.id)) return null;
  return { sha: deployment.sha.toLowerCase(), deploymentId: deployment.id, statusId: status.id };
}

export function changesWebsite(files) {
  if (!Array.isArray(files)) return false;
  return files.some(({ filename }) => /^(?:src\/|server\/|public\/|supabase\/migrations\/|index\.html$|vite\.config\.js$|tailwind\.config\.js$|vercel\.json$)/.test(filename || ""));
}

export function webhookDestinations(value) {
  return [...new Set(String(value || "").split(/\r?\n/).map((item) => item.trim()).filter(Boolean))].map((item) => {
    let url;
    try { url = new URL(item); }
    catch { throw new Error("A Discord deployment destination is invalid."); }
    if (url.protocol !== "https:" || !["discord.com", "discordapp.com"].includes(url.hostname) || url.username || url.password || url.search || url.hash || !/^\/api\/(?:v\d+\/)?webhooks\/[0-9]{17,20}\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) {
      throw new Error("A Discord deployment destination is invalid.");
    }
    return url;
  });
}

export function announcement(sha, title) {
  const headline = [...String(title || "Mise à jour du site").split("\n")[0]].filter((character) => character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127).join("").trim().slice(0, 170);
  return {
    username: "PulsaTeach",
    allowed_mentions: { parse: [] },
    content: `🚀 **PulsaTeach a été mis à jour**\n${headline}\n🌐 ${site}\n🔎 https://github.com/${repository}/commit/${sha}`
  };
}

export async function publishedSha(fetchImpl = fetch) {
  const response = await fetchImpl(site, { headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(10000) });
  if (!response.ok) return null;
  const html = await response.text();
  const asset = html.match(/<script[^>]+src="(\/assets\/index-[A-Za-z0-9_-]+\.js)"/i)?.[1];
  if (!asset) return null;
  const script = await fetchImpl(new URL(asset, site), { headers: { "Cache-Control": "no-cache" }, signal: AbortSignal.timeout(10000) });
  if (!script.ok) return null;
  return (await script.text()).match(/\bcommit:[`'"]([a-f\d]{40})[`'"]/)?.[1]?.toLowerCase() || null;
}

export async function waitForPublishedSha(sha, { fetchImpl = fetch, attempts = 20, sleep = (ms) => new Promise((done) => setTimeout(done, ms)) } = {}) {
  for (let attempt = 0; attempt < attempts; attempt++) {
    try { if (await publishedSha(fetchImpl) === sha) return true; }
    catch { /* The deployment may still be propagating. */ }
    if (attempt + 1 < attempts) await sleep(15000);
  }
  return false;
}

export async function notifyDeployment(event, { token, destinations, fetchImpl = fetch, waitForSha = waitForPublishedSha } = {}) {
  const deployment = productionDeployment(event);
  if (!deployment) return "ignored";
  const urls = webhookDestinations(destinations);
  if (!token) throw new Error("GitHub token unavailable for deployment verification.");
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  async function github(path) {
    const response = await fetchImpl(`https://api.github.com/repos/${repository}${path}`, { headers, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`GitHub verification failed with status ${response.status}.`);
    return response.json();
  }
  const [branch, commit, statuses] = await Promise.all([
    github("/git/ref/heads/main"),
    github(`/commits/${deployment.sha}`),
    github(`/deployments/${deployment.deploymentId}/statuses?per_page=100`)
  ]);
  if (branch?.object?.sha !== deployment.sha || !changesWebsite(commit?.files)) return "ignored";
  if (!urls.length) throw new Error("Discord deployment webhooks are not configured in GitHub Actions secrets.");
  const firstSuccess = statuses.filter((status) => status.state === "success").sort((left, right) => left.id - right.id)[0];
  if (firstSuccess?.id !== deployment.statusId) return "ignored";
  if (!await waitForSha(deployment.sha, { fetchImpl })) throw new Error("The production domain did not serve the expected deployment commit in time.");
  const body = JSON.stringify(announcement(deployment.sha, commit.commit?.message));
  for (const [index, endpoint] of urls.entries()) {
    const response = await fetchImpl(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`Discord destination ${index + 1} returned status ${response.status}.`);
  }
  return `sent-to-${urls.length}`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
  const result = await notifyDeployment(event, { token: process.env.GITHUB_TOKEN, destinations: process.env.DISCORD_DEPLOY_WEBHOOK_URLS });
  console.log(`Discord deployment announcement: ${result}`);
}
