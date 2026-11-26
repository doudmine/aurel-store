import { describe, expect, it } from "vitest";

import { evaluateSystem } from "~/commerce/adapters/local/compatibility";
import type { Product } from "~/commerce/models/product";

function product(overrides: Partial<Product> = {}): Product {
  return { handle: "sample", category: "loudspeakers", specs: null, ...overrides } as Product;
}

describe("evaluateSystem", () => {
  it("reports compatible when impedance is inside the published range", () => {
    const checks = evaluateSystem({
      speakers: product({ specs: { impedance: "6 Ω", powerHandling: "120 W" } }),
      amplifier: product({
        specs: {
          supportedImpedance: "4–8 Ω",
          powerHandling: "120 W / channel into 8 Ω",
        },
      }),
    });

    expect(checks.find((check) => check.id === "impedance")?.status).toBe(
      "compatible",
    );
    expect(checks.find((check) => check.id === "power")?.status).toBe(
      "compatible",
    );
  });

  it("reports caution for an unsupported impedance and a missing phono stage", () => {
    const checks = evaluateSystem({
      speakers: product({ specs: { impedance: "2 Ω" } }),
      amplifier: product({
        specs: { supportedImpedance: "4–8 Ω", hasPhonoInput: false },
      }),
      "analog-source": product({ specs: {} }),
    });

    expect(checks.find((check) => check.id === "impedance")?.status).toBe(
      "caution",
    );
    expect(checks.find((check) => check.id === "phono")?.status).toBe("caution");
  });

  it("never infers compatibility from missing data", () => {
    const checks = evaluateSystem({
      speakers: product({ specs: { impedance: "6 Ω" } }),
      amplifier: product({ specs: { hasPhonoInput: true } }),
      "analog-source": product({ specs: {} }),
    });

    expect(checks.find((check) => check.id === "impedance")?.status).toBe(
      "unknown",
    );
    expect(checks.find((check) => check.id === "power")?.status).toBe("unknown");
    expect(checks.find((check) => check.id === "phono")?.status).toBe(
      "compatible",
    );
  });

  it("returns no checks without the relevant pairings", () => {
    expect(evaluateSystem({ speakers: product() })).toEqual([]);
  });
});
