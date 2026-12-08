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
  return [...String(value)].filter((character) => character === "\n" || (character.charCodeAt(0) >= 32 && character.charCodeAt(0) !== 127)).join("").replace(/\p{Extended_Pictographic}/gu, "").replace(/@/g, "@\u200b").trim().slice(0, limit);
}

export function releaseDetails(pulls, sha, files) {
  const pull = Array.isArray(pulls) ? pulls.find((item) => item.merged_at && item.base?.ref === "main" && item.merge_commit_sha === sha) : null;
  const body = String(pull?.body || "");
  const section = body.match(/(?:^|\n)#{1,3}\s*(?:summary|résumé|changements|modifications|what changed)\s*\n([\s\S]*?)(?=\n#{1,3}\s|$)/i)?.[1];
  const details = safeText((section || "").replace(/<!--.*?-->/gs, "").trim(), 1400);
  const areas = [];
  if (files.some((item) => /^src\//.test(item.filename))) areas.push("Interface et parcours d’apprentissage");
  if (files.some((item) => /^server\//.test(item.filename))) areas.push("Services du site");
  if (files.some((item) => /^public\//.test(item.filename))) areas.push("Ressources publiques");
  if (files.some((item) => /^supabase\/migrations\//.test(item.filename))) areas.push("Données et migrations");
  if (!areas.length) areas.push("Maintenance ou configuration du projet");
  return { headline: safeText(pull?.title || "Mise à jour du site", 170), details, areas, pullNumber: pull?.number };
}

export function announcement(sha, title, kind = "announcement", release = {}) {
  const headline = safeText(release.headline || String(title || "Mise à jour du site").split("\n")[0], 170) || "Mise à jour du site";
  const details = safeText(release.details || "", 1400);
  const areas = release.areas || [];
  const sourceUrl = release.pullNumber ? `https://github.com/${repository}/pull/${release.pullNumber}` : `https://github.com/${repository}/commit/${sha}`;
  return {
    username: "PulsaTeach",
    allowed_mentions: { parse: [] },
    embeds: [{
      author: { name: "PULSATEACH  /  NOTES DE VERSION", icon_url: `${site}/assets/pwa-192.png` },
      title: kind === "devblog" ? "Dans les coulisses de cette version" : "Une nouvelle version est en ligne",
      description: kind === "devblog"
        ? `**${headline}**\n\n${details || "Le résumé détaillé n’a pas été renseigné dans la PR. Consulte les changements associés pour en savoir plus."}`
        : `**${headline}**\n\nRetrouve les dernières améliorations directement sur PulsaTeach.`,
      color: 4405450,
      fields: [
        ...(kind === "devblog" && areas.length ? [{ name: "Périmètre", value: areas.map((area) => `• ${area}`).join("\n"), inline: false }] : []),
        { name: "Découvrir", value: `[Ouvrir PulsaTeach](${site})`, inline: true },
        { name: "Détails", value: `[Voir les changements](${sourceUrl})`, inline: true }
      ],
      footer: { text: `PULSATEACH  ·  VERSION ${sha.slice(0, 7).toUpperCase()}` }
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
  const [commit, statuses, pulls] = await Promise.all([
    github(`/commits/${deployment.sha}`),
    github(`/deployments/${deployment.deploymentId}/statuses?per_page=100`),
    github(`/commits/${deployment.sha}/pulls?per_page=100`)
  ]);
  if (!Array.isArray(commit?.files)) throw new Error("GitHub did not return the deployment's changed files.");
  if (!urls.length) throw new Error("Discord deployment webhooks are not configured in GitHub Actions secrets.");
  if (!devblogUrls.length) throw new Error("Discord devblog webhooks are not configured in GitHub Actions secrets.");
  if (urls.some((url) => devblogUrls.some((other) => other.href === url.href))) throw new Error("The announcement and devblog destinations must be different webhooks.");
  const firstSuccess = statuses.filter((status) => status.state === "success").sort((left, right) => left.id - right.id)[0];
  if (firstSuccess?.id !== deployment.statusId) return "ignored";
  if (!await waitForSha(deployment.sha, { fetchImpl })) throw new Error("The production domain did not serve the expected deployment commit in time.");
  const release = releaseDetails(pulls, deployment.sha, commit.files);
  if (!release.headline || release.headline === "Mise à jour du site") release.headline = commit.commit?.message?.split("\n")[0] || "Mise à jour du site";
  for (const [kind, endpoints] of [["announcement", urls], ["devblog", devblogUrls]]) {
    const body = JSON.stringify(announcement(deployment.sha, commit.commit?.message, kind, release));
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
    const example = announcement("0".repeat(40), "Exemple de mise à jour", kind, { details: "• Présentation plus claire des parcours.\n• Navigation adaptée aux petits écrans.", areas: ["Interface et parcours d’apprentissage"] });
    example.embeds[0].title += " · TEST";
    example.embeds[0].description = `**Aucune mise à jour n’est annoncée : ceci est un exemple.**\n\n${example.embeds[0].description}`;
    example.embeds[0].fields = example.embeds[0].fields.filter((field) => field.name !== "Détails");
    example.embeds[0].footer = { text: "PULSATEACH  ·  MESSAGE DE TEST" };
    const body = JSON.stringify(example);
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
