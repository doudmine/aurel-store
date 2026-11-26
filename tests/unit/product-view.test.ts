import { describe, expect, it } from "vitest";

import { toProductCardData } from "~/lib/product-view";
import type { Product } from "~/commerce/models/product";

const product = {
  handle: "speaker-one",
  title: "Speaker One",
  brandHandle: "northline-audio",
  available: true,
  price: { min: { amount: 1299, currencyCode: "USD" } },
  images: [
    {
      url: "https://cdn.shopify.com/example.png?v=1",
      altText: "Speaker One, front view",
      width: 768,
      height: 1344,
    },
  ],
  specsSource: "sample-overlay",
} as Product;

describe("toProductCardData", () => {
  it("maps commerce data into display data", () => {
    const card = toProductCardData(product);

    expect(card.title).toBe("Speaker One");
    expect(card.vendor).toBe("Northline Audio");
    expect(card.price).toBe("$1,299");
    expect(card.available).toBe(true);
    expect(card.badge).toBe("Sample specs");
    expect(card.image.srcSet).toContain("width=800");
  });

  it("omits the badge when no sample specs exist", () => {
    const card = toProductCardData({
      ...product,
      specsSource: "none",
    });
    expect(card.badge).toBeUndefined();
  });
});
