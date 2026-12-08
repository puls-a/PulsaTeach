import { describe, expect, test, vi } from "vitest";
import { announcement, notifyDeployment, productionDeployment, publishedSha, releaseDetails, testDelivery, webhookDestinations, waitForPublishedSha } from "../../scripts/notify-discord-deployment.mjs";

const sha = "a".repeat(40);
const webhook = "https://discord.com/api/webhooks/12345678901234567/offline-token";
const devblog = "https://discord.com/api/webhooks/12345678901234568/offline-token";
const event = {
  repository: { full_name: "puls-a/PulsaTeach" },
  deployment: { id: 21, sha, environment: "Production", creator: { login: "vercel[bot]" } },
  deployment_status: { id: 42, state: "success", environment: "Production", creator: { login: "vercel[bot]" } }
};

const response = (data) => ({ ok: true, json: async () => data, text: async () => data });
const github = (files = [{ filename: "src/LandingPage.jsx" }], deployed = sha, statuses = [{ id: 42, state: "success" }]) => vi.fn(async (url, options) => {
  const path = String(url);
  if (path.endsWith("/git/ref/heads/main")) return response({ object: { sha: deployed } });
  if (path.includes(`/commits/${sha}/pulls`)) return response([{ number: 12, title: "Nouveau parcours", body: "## Summary\n- Un parcours plus clair\n\n## Verification\n- Tests", merged_at: "2026-12-08T12:00:00Z", merge_commit_sha: sha, base: { ref: "main" } }]);
  if (path.endsWith(`/commits/${sha}`)) return response({ files, commit: { message: "feat: Nouveau parcours\nDetails" } });
  if (path.includes("/deployments/21/statuses")) return response(statuses);
  if (path.startsWith(webhook) || path.startsWith(devblog)) {
    expect(options.method).toBe("POST");
    return response("");
  }
  throw new Error(`Unexpected request: ${path}`);
});

describe("Discord production deployment announcements", () => {
  test("manual test sends clearly identified messages to both destinations", async () => {
    const fetchImpl = github();
    expect(await testDelivery({ destinations: webhook, devblogDestinations: devblog, fetchImpl })).toBe("sent-to-2");
    for (const [, options] of fetchImpl.mock.calls) {
      const payload = JSON.parse(options.body);
      expect(payload.embeds[0].title).toContain("TEST");
      expect(payload.allowed_mentions).toEqual({ parse: [] });
    }
  });
  test("accepts only successful Vercel production statuses in the right repository", () => {
    expect(productionDeployment(event)).toEqual({ sha, deploymentId: 21, statusId: 42 });
    for (const changes of [
      { deployment_status: { ...event.deployment_status, state: "failure" } },
      { deployment: { ...event.deployment, environment: "Preview" } },
      { deployment: { ...event.deployment, creator: { login: "another-bot" } } },
      { repository: { full_name: "someone/other" } }
    ]) expect(productionDeployment({ ...event, ...changes })).toBeNull();
  });

  test("sends once per successful live site update to unique channels, without mentions", async () => {
    const fetchImpl = github();
    const liveCheck = vi.fn(async () => true);
    expect(await notifyDeployment(event, { token: "offline-token", destinations: `${webhook}\n${webhook}`, devblogDestinations: devblog, fetchImpl, waitForSha: liveCheck })).toBe("sent-to-2");
    expect(liveCheck).toHaveBeenCalledWith(sha, { fetchImpl });
    const posts = fetchImpl.mock.calls.filter(([url]) => String(url).startsWith(webhook));
    expect(posts).toHaveLength(1);
    const payload = JSON.parse(posts[0][1].body);
    expect(payload.allowed_mentions).toEqual({ parse: [] });
    expect(payload.embeds[0].description).toContain("Nouveau parcours");
    expect(JSON.stringify(payload)).toContain("https://github.com/puls-a/PulsaTeach/pull/12");
    expect(payload.embeds[0].description).not.toContain("Details");
    const journal = JSON.parse(fetchImpl.mock.calls.find(([url]) => String(url).startsWith(devblog))[1].body);
    expect(journal.embeds[0].description).toContain("Un parcours plus clair");
    expect(journal.embeds[0].description).not.toContain("Tests");
    expect(journal.allowed_mentions).toEqual({ parse: [] });
  });

  test("announces production deployments including documentation and refuses preview, duplicate or stale alias events", async () => {
    const noConfig = vi.fn();
    await expect(notifyDeployment(event, { token: "offline-token", destinations: "", fetchImpl: github() })).rejects.toThrow("not configured");
    expect(await notifyDeployment(event, { token: "offline-token", destinations: webhook, devblogDestinations: devblog, fetchImpl: github([{ filename: "docs/README.md" }]), waitForSha: async () => true })).toBe("sent-to-2");
    expect(await notifyDeployment({ ...event, deployment_status: { ...event.deployment_status, state: "failure" } }, { destinations: webhook, fetchImpl: noConfig })).toBe("ignored");
    expect(noConfig).not.toHaveBeenCalled();
    for (const fetchImpl of [
      github([{ filename: "src/LandingPage.jsx" }], sha, [{ id: 40, state: "success" }, { id: 42, state: "success" }])
    ]) {
      expect(await notifyDeployment(event, { token: "offline-token", destinations: webhook, devblogDestinations: devblog, fetchImpl })).toBe("ignored");
      expect(fetchImpl.mock.calls.some(([url]) => String(url).startsWith(webhook))).toBe(false);
    }
    await expect(notifyDeployment(event, { token: "offline-token", destinations: webhook, devblogDestinations: devblog, fetchImpl: github(), waitForSha: async () => false })).rejects.toThrow("production domain");
    await expect(notifyDeployment(event, { token: "offline-token", destinations: webhook, fetchImpl: github() })).rejects.toThrow("devblog");
    await expect(notifyDeployment(event, { token: "offline-token", destinations: webhook, devblogDestinations: webhook, fetchImpl: github() })).rejects.toThrow("different");
  });

  test("validates webhook destinations and reads the commit from the published client bundle", async () => {
    expect(webhookDestinations(`${webhook}\n${webhook}`)).toHaveLength(1);
    expect(() => webhookDestinations("https://evil.example/api/webhooks/12345678901234567/token")).toThrow("invalid");
    expect(() => webhookDestinations("not-a-url")).toThrow("invalid");
    const fetchImpl = vi.fn(async (url) => String(url).endsWith(".js")
      ? response(`const build={commit:\`${sha}\`};`)
      : response('<script type="module" crossorigin src="/assets/index-test.js"></script>'));
    expect(await publishedSha(fetchImpl)).toBe(sha);
    expect(await waitForPublishedSha(sha, { fetchImpl, attempts: 2, sleep: vi.fn() })).toBe(true);
    expect(announcement(sha, "@everyone\nIgnored").allowed_mentions).toEqual({ parse: [] });
    expect(announcement(sha, "Update", "devblog").embeds[0].description).toContain("résumé détaillé");
    expect(releaseDetails([], sha, [{ filename: "server/index.js" }]).areas).toEqual(["Services du site"]);
    expect(releaseDetails([{ merged_at: "now", merge_commit_sha: "b".repeat(40), base: { ref: "main" }, body: "## Summary\nFake" }], sha, []).details).toBe("");
  });
});
