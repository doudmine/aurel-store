import { describe, expect, it } from "vitest";

import {
  normalizeCollection,
  normalizeMoney,
  normalizeProduct,
} from "~/commerce/adapters/mock-shop/normalize";
import collectionsResponse from "../fixtures/mockshop-collections.json";
import productsResponse from "../fixtures/mockshop-products.json";

type RawProduct = (typeof productsResponse.data.products.nodes)[number];
type RawCollection = (typeof collectionsResponse.data.collections.nodes)[number];

const rawProducts = productsResponse.data.products.nodes as RawProduct[];
const products = rawProducts.map(normalizeProduct);

describe("normalizeProduct", () => {
  it("converts Shopify shapes into the internal model", () => {
    const product = products[0];

    expect(product).not.toHaveProperty("priceRange");
    expect(product).not.toHaveProperty("selectedOptions");
    expect(product.price.min.amount).toBeTypeOf("number");
    expect(product.isSampleData).toBe(true);
    expect(product.variants[0].options).toEqual({ Finish: "Matte Black" });
    expect(product.images[0].altText).toBeTruthy();
  });

  it("maps mock categories into the six AUREL categories", () => {
    const categoryOf = (needle: string) =>
      products.find((product) => product.title.toLowerCase().includes(needle))
        ?.category;

    expect(categoryOf("speaker")).toBe("loudspeakers");
    expect(categoryOf("turntable")).toBe("analog");
    expect(categoryOf("headphones")).toBe("headphones");
    expect(categoryOf("amplifier")).toBe("amplification");
    expect(categoryOf("cable")).toBe("accessories");
    expect(categoryOf("audio interface")).toBe("digital-audio");
  });

  it("only attaches specs from the explicit sample overlay", () => {
    const withSpecs = products.find(
      (product) => product.handle === "sleek-sound-system-speaker",
    );
    const withoutSpecs = products.find(
      (product) => product.handle === "pop-filter",
    );

    expect(withSpecs?.specsSource).toBe("sample-overlay");
    expect(withSpecs?.specs?.impedance).toBe("6 Ω");
    expect(withoutSpecs?.specs).toBeNull();
    expect(withoutSpecs?.specsSource).toBe("none");
  });

  it("assigns fictional brands deterministically", () => {
    const brands = new Set(products.map((product) => product.brandHandle));
    expect(brands.size).toBeGreaterThanOrEqual(8);
    expect(products.every((product) => product.brandHandle.length > 0)).toBe(
      true,
    );
  });
});

describe("normalizeMoney", () => {
  it("parses decimal amounts", () => {
    expect(normalizeMoney({ amount: "1299.0", currencyCode: "USD" })).toEqual({
      amount: 1299,
      currencyCode: "USD",
    });
  });
});

describe("normalizeCollection", () => {
  it("maps a source collection to an AUREL collection", () => {
    const raw = collectionsResponse.data.collections
      .nodes as RawCollection[];
    const collection = normalizeCollection(raw[0], 8);

    expect(collection.handle).toBe("digital-audio");
    expect(collection.title).toBe("Digital audio");
    expect(collection.productCount).toBe(8);
    expect(collection.sourceCollectionHandles).toEqual([
      "reference-monitor-series",
    ]);
    expect(collection.isSampleData).toBe(true);
  });
});
