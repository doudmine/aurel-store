import { describe, expect, it } from "vitest";

import { createMockShopAdapter } from "~/commerce/adapters/mock-shop";
import { fixtureFetcher } from "../fixtures/fetcher";

const adapter = createMockShopAdapter(fixtureFetcher);

describe("MockShopAdapter products", () => {
  it("lists the full sample catalogue", async () => {
    const result = await adapter.products.list();

    expect(result.items).toHaveLength(30);
    expect(result.pageInfo.hasNextPage).toBe(false);
    expect(result.items.every((item) => item.relatedHandles.length > 0)).toBe(
      true,
    );
  });

  it("filters by category and brand locally", async () => {
    const speakers = await adapter.products.list({ category: "loudspeakers" });
    expect(speakers.items).toHaveLength(3);
    expect(
      speakers.items.every((item) => item.category === "loudspeakers"),
    ).toBe(true);

    const branded = await adapter.products.list({ brand: "northline-audio" });
    expect(branded.items.length).toBeGreaterThan(0);
    expect(
      branded.items.every((item) => item.brandHandle === "northline-audio"),
    ).toBe(true);
  });

  it("ranks search matches locally", async () => {
    const result = await adapter.products.list({ search: "turntable" });
    expect(result.items.length).toBeGreaterThan(0);
    expect(
      result.items[0].title.toLowerCase().includes("turntable"),
    ).toBe(true);
  });

  it("sorts deterministically", async () => {
    const ascending = await adapter.products.list({ sortKey: "price-asc" });
    const descending = await adapter.products.list({ sortKey: "price-desc" });

    expect(ascending.items[0].price.min.amount).toBeLessThanOrEqual(
      ascending.items.at(-1)!.price.min.amount,
    );
    expect(descending.items[0].price.min.amount).toBeGreaterThanOrEqual(
      descending.items.at(-1)!.price.min.amount,
    );
  });

  it("loads a product by handle with related products", async () => {
    const product = await adapter.products.getByHandle(
      "high-fidelity-audio-speaker",
    );

    expect(product?.title).toBe("High-Fidelity Audio Speaker");
    expect(product?.relatedHandles).not.toContain(product?.handle);
    expect(product?.relatedHandles.length).toBeGreaterThan(0);
  });

  it("returns null for an unknown handle", async () => {
    expect(await adapter.products.getByHandle("does-not-exist")).toBeNull();
  });

  it("returns related products from the same category", async () => {
    const related = await adapter.products.getRelated(
      "high-fidelity-audio-speaker",
      2,
    );

    expect(related).toHaveLength(2);
    expect(related.every((item) => item.category === "loudspeakers")).toBe(true);
    expect(related.some((item) => item.handle === "high-fidelity-audio-speaker")).toBe(false);
  });
});

describe("MockShopAdapter collections", () => {
  it("builds all six AUREL collections from four source collections", async () => {
    const collections = await adapter.collections.list();

    expect(collections).toHaveLength(6);
    expect(collections.map((collection) => collection.handle)).toEqual([
      "loudspeakers",
      "amplification",
      "analog",
      "digital-audio",
      "headphones",
      "accessories",
    ]);
    expect(
      collections.reduce((total, collection) => total + collection.productCount, 0),
    ).toBe(30);
  });

  it("lists products within a collection", async () => {
    const result = await adapter.collections.getProducts("loudspeakers");
    expect(result.items).toHaveLength(3);
  });

  it("returns a collection by handle", async () => {
    const collection = await adapter.collections.getByHandle("headphones");
    expect(collection?.title).toBe("Headphones");
    expect(await adapter.collections.getByHandle("unknown")).toBeNull();
  });
});

describe("MockShopAdapter search", () => {
  it("uses predictive search results", async () => {
    const results = await adapter.search.query("headphones");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0]).toHaveProperty("handle");
  });

  it("returns an empty list for a term with no matches", async () => {
    expect(await adapter.search.query("zzzznotreal")).toEqual([]);
  });
});
