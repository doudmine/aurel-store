import { describe, expect, it } from "vitest";

import { fallbackFetcher } from "~/commerce/adapters/mock-shop/fallback";
import { PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY } from "~/commerce/adapters/mock-shop/queries";

describe("offline catalogue fallback", () => {
  it("returns the recorded product list", async () => {
    const data = await fallbackFetcher<{
      products: { nodes: Array<{ handle: string }> };
    }>(PRODUCTS_QUERY);
    expect(data.products.nodes).toHaveLength(30);
  });

  it("resolves a product by handle", async () => {
    const data = await fallbackFetcher<{
      product: { title: string } | null;
    }>(PRODUCT_BY_HANDLE_QUERY, { handle: "high-fidelity-audio-speaker" });
    expect(data.product?.title).toBe("High-Fidelity Audio Speaker");
  });

  it("returns null for an unknown handle", async () => {
    const data = await fallbackFetcher<{ product: unknown }>(
      PRODUCT_BY_HANDLE_QUERY,
      { handle: "missing" },
    );
    expect(data.product).toBeNull();
  });
});
