import { readFile } from "node:fs/promises";
import { describe, expect, test } from "vitest";

const config = JSON.parse(await readFile(new URL("../../vercel.json", import.meta.url), "utf8"));

describe("deployed JavaScript exercise worker isolation", () => {
  test("only the worker can evaluate learner code, without outbound network access", () => {
    const policies = config.headers.flatMap((route) => route.headers
      .filter((header) => header.key.toLowerCase() === "content-security-policy")
      .map((header) => ({ source: route.source, value: header.value })));
    expect(policies).toHaveLength(2);
    const worker = policies.find((item) => item.source === "/assets/jsSandboxWorker-(.*)");
    const document = policies.find((item) => item.source === "/((?!assets/jsSandboxWorker-).*)");
    expect(worker?.value).toContain("script-src 'self' 'unsafe-eval'");
    expect(worker?.value).toContain("connect-src 'none'");
    expect(worker?.value).toContain("worker-src 'none'");
    expect(document?.value).not.toContain("'unsafe-eval'");
    expect(document?.value).toContain("worker-src 'self' blob:");
  });
});
