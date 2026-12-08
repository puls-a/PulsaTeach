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

function safeText(value, limit) {
  return [...String(value)].filter((character) => character === "\n" || (character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127)).join("").replace(/@/g, "@\u200b").trim().slice(0, limit);
}

export function announcement(sha, title, kind = "announcement") {
  const lines = String(title || "Mise à jour du site").split("\n");
  const headline = safeText(lines[0], 170) || "Mise à jour du site";
  const details = safeText(lines.slice(1).join("\n").trim(), 1600);
  return {
    username: "PulsaTeach",
    allowed_mentions: { parse: [] },
    embeds: [{
      title: kind === "devblog" ? "Journal de développement" : "Mise à jour de PulsaTeach",
      description: kind === "devblog"
        ? `**${headline}**\n\n${details || "Les détails de cette modification sont disponibles dans le commit associé."}`
        : `Une nouvelle version du site est disponible.\n\n**${headline}**`,
      color: 4405450,
      fields: [
        { name: "Site", value: `[Découvrir PulsaTeach](${site})`, inline: true },
        { name: "Version", value: `[${sha.slice(0, 7)}](https://github.com/${repository}/commit/${sha})`, inline: true }
      ],
      footer: { text: kind === "devblog" ? "PulsaTeach · Journal de développement" : "PulsaTeach · Notes de mise à jour" }
    }]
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

export async function notifyDeployment(event, { token, destinations, devblogDestinations, fetchImpl = fetch, waitForSha = waitForPublishedSha } = {}) {
  const deployment = productionDeployment(event);
  if (!deployment) return "ignored";
  const urls = webhookDestinations(destinations);
  const devblogUrls = webhookDestinations(devblogDestinations);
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
  if (!devblogUrls.length) throw new Error("Discord devblog webhooks are not configured in GitHub Actions secrets.");
  if (urls.some((url) => devblogUrls.some((other) => other.href === url.href))) throw new Error("The announcement and devblog destinations must be different webhooks.");
  const firstSuccess = statuses.filter((status) => status.state === "success").sort((left, right) => left.id - right.id)[0];
  if (firstSuccess?.id !== deployment.statusId) return "ignored";
  if (!await waitForSha(deployment.sha, { fetchImpl })) throw new Error("The production domain did not serve the expected deployment commit in time.");
  for (const [kind, endpoints] of [["announcement", urls], ["devblog", devblogUrls]]) {
    const body = JSON.stringify(announcement(deployment.sha, commit.commit?.message, kind));
    for (const [index, endpoint] of endpoints.entries()) {
      let response;
      try { response = await fetchImpl(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(10000) }); }
      catch { throw new Error(`Discord ${kind} destination ${index + 1} could not be reached.`); }
      if (!response.ok) throw new Error(`Discord ${kind} destination ${index + 1} returned status ${response.status}.`);
    }
  }
  return `sent-to-${urls.length + devblogUrls.length}`;
}

export async function testDelivery({ destinations, devblogDestinations, fetchImpl = fetch } = {}) {
  const groups = [["announcement", webhookDestinations(destinations)], ["devblog", webhookDestinations(devblogDestinations)]];
  if (groups.some(([, urls]) => !urls.length)) throw new Error("Both Discord webhook secrets must be configured.");
  if (groups[0][1].some((url) => groups[1][1].some((other) => other.href === url.href))) throw new Error("The announcement and devblog destinations must be different webhooks.");
  for (const [kind, urls] of groups) {
    const body = JSON.stringify({ username: "PulsaTeach", allowed_mentions: { parse: [] }, embeds: [{
      title: kind === "devblog" ? "Journal de développement — test" : "Annonces PulsaTeach — test",
      description: "Ce message confirme la configuration du salon. Les prochaines mises à jour du site seront annoncées ici après vérification de leur publication.",
      color: 4405450, footer: { text: "PulsaTeach · Vérification de configuration" }
    }] });
    for (const [index, endpoint] of urls.entries()) {
      let response;
      try { response = await fetchImpl(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(10000) }); }
      catch { throw new Error(`Discord ${kind} destination ${index + 1} could not be reached.`); }
      if (!response.ok) throw new Error(`Discord ${kind} destination ${index + 1} returned status ${response.status}.`);
    }
  }
  return `sent-to-${groups.reduce((sum, [, urls]) => sum + urls.length, 0)}`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = { token: process.env.GITHUB_TOKEN, destinations: process.env.DISCORD_DEPLOY_WEBHOOK_URLS, devblogDestinations: process.env.DISCORD_DEVBLOG_WEBHOOK_URLS };
  const result = process.env.DISCORD_TEST_DELIVERY === "true"
    ? await testDelivery(options)
    : await notifyDeployment(JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, "utf8")), options);
  console.log(`Discord deployment announcement: ${result}`);
}
