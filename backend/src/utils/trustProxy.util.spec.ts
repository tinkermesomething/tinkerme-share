import { resolveTrustProxy } from "./trustProxy.util";

describe("resolveTrustProxy", () => {
  it("trusts only loopback with the bundled Caddy", () => {
    expect(resolveTrustProxy({})).toBe("loopback");
    expect(resolveTrustProxy({ TRUST_PROXY: "false" })).toBe("loopback");
  });

  it("trusts the forwarded header when TRUST_PROXY=true", () => {
    expect(resolveTrustProxy({ TRUST_PROXY: "true" })).toBe(true);
    expect(
      resolveTrustProxy({ TRUST_PROXY: "true", CADDY_DISABLED: "true" }),
    ).toBe(true);
  });

  it("trusts nothing when Caddy is disabled and TRUST_PROXY is unset", () => {
    expect(resolveTrustProxy({ CADDY_DISABLED: "true" })).toBe(false);
  });
});
