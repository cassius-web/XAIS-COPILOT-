import { describe, expect, it } from "vitest";

import { validateAppConfig } from "../../lib/config";

describe("application configuration", () => {
  it("accepts the public development defaults", () => {
    expect(validateAppConfig({ NODE_ENV: "test" }).ok).toBe(true);
  });

  it("does not require GitHub credentials for the base application", () => {
    const result = validateAppConfig({ NODE_ENV: "test", GITHUB_CLIENT_ID: "" });
    expect(result.ok).toBe(true);
  });
});
