import { describe, expect, test, vi } from "vitest";
import { createDeploymentInfo } from "../../src/deploymentInfo.js";

const commit = "0123456789abcdef0123456789abcdef01234567";

describe("deployment footer metadata", () => {
  test("formats a Vercel build in Paris time and points to its exact Git commit", () => {
    const info = createDeploymentInfo({ isoDate: "2026-11-29T20:13:00.000Z", deploymentId: "dpl_example", commit });
    expect(info).toMatchObject({ isoDate: "2026-11-29T20:13:00.000Z", commit });
    expect(info.label.fr).toContain("29 novembre 2026");
    expect(info.label.fr).toContain("21:13");
    expect(info.label.en).toContain("November 29, 2026");
    expect(createDeploymentInfo({ isoDate: "2026-07-06T13:09:00.000Z", deploymentId: "dpl_example" }).label.fr).toContain("15:09");
  });

  test("never presents a local build or invalid metadata as a published deployment", () => {
    expect(createDeploymentInfo()).toBeNull();
    expect(createDeploymentInfo({ isoDate: "2026-11-29T20:13:00Z" })).toBeNull();
    expect(createDeploymentInfo({ isoDate: "not-a-date", deploymentId: "dpl_example" })).toBeNull();
    expect(createDeploymentInfo({ isoDate: "2026-11-29T20:13:00Z", deploymentId: "dpl_example", commit: "javascript:alert(1)" }).commit).toBeNull();
  });

  test("Vite embeds a fresh timestamp only when Vercel identifies a deployment", async () => {
    vi.stubEnv("VERCEL_DEPLOYMENT_ID", "dpl_build");
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", commit);
    vi.resetModules();
    const { default: config } = await import("../../vite.config.js");
    const embedded = JSON.parse(config.define.__PULSATEACH_DEPLOYMENT__);
    expect(embedded).toMatchObject({ deploymentId: "dpl_build", commit });
    expect(Math.abs(Date.now() - Date.parse(embedded.isoDate))).toBeLessThan(10_000);
    vi.unstubAllEnvs();
    vi.resetModules();
  });
});
