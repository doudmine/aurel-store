import {
  createShopifyRequestContext,
  createStorefrontClient,
} from "@shopify/hydrogen";
import { describe, expect, it, vi } from "vitest";

import { createShopifyAdapter } from "~/commerce/adapters/shopify/index.server";

const money = { amount: "199.99", currencyCode: "USD" };
const rawProduct = {
  id: "gid://shopify/Product/1",
  handle: "reference-monitor",
  title: "Reference Monitor",
  vendor: "Northline Audio",
  description: "A loudspeaker.",
  descriptionHtml: "<p>A loudspeaker.</p><ul><li>Precise</li></ul>",
  tags: ["aurel-sample", "loudspeakers"],
  availableForSale: true,
  publishedAt: "2026-11-27T00:00:00Z",
  featuredImage: { url: "one.png", altText: null, width: 768, height: 1024 },
  images: { nodes: [] },
  priceRange: { minVariantPrice: money, maxVariantPrice: money },
  variants: {
    nodes: [
      {
        id: "gid://shopify/ProductVariant/1",
        title: "Titanium",
        sku: "RM-1",
        availableForSale: true,
        price: money,
        selectedOptions: [{ name: "Finish", value: "Titanium" }],
        image: null,
      },
    ],
  },
  options: [{ name: "Finish", optionValues: [{ name: "Titanium" }] }],
  metafields: [
    { namespace: "custom", key: "aurel_category", value: "loudspeakers", type: "single_line_text_field" },
    { namespace: "custom", key: "aurel_brand", value: "northline-audio", type: "single_line_text_field" },
    { namespace: "custom", key: "impedance", value: "6 Ω", type: "single_line_text_field" },
    null,
  ],
};

function clientWith(handler: (operation: string) => unknown) {
  const fetchMock = vi.fn(async (_url: unknown, init: { body: string }) => {
    const body = JSON.parse(init.body) as { query: string };
    const operation = body.query.match(/query (\w+)/)?.[1] ?? "";
    return new Response(
      JSON.stringify({ data: handler(operation) }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  });

  const client = createStorefrontClient({
    type: "public",
    requestContext: createShopifyRequestContext({
      request: { headers: new Headers() },
      i18n: { country: "US", language: "EN" },
    }),
    config: {
      storeDomain: "test.myshopify.com",
      publicStorefrontToken: "test-token",
      fetch: fetchMock as unknown as typeof fetch,
    },
  });
  return createShopifyAdapter(client);
}

describe("ShopifyAdapter mapping", () => {
  it("normalizes products and metafields into AUREL models", async () => {
    const adapter = clientWith((operation) => {
      if (operation === "AurelProducts") {
        return { products: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [rawProduct] } };
      }
      return { products: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] } };
    });

    const result = await adapter.products.list();
    const product = result.items[0];

    expect(result.items).toHaveLength(1);
    expect(product.brand).toBe("Northline Audio");
    expect(product.category).toBe("loudspeakers");
    expect(product.specs?.impedance).toBe("6 Ω");
    expect(product.specsSource).toBe("shopify-metafields");
    expect(product.isSampleData).toBe(false);
    expect(product.variants[0].id).toBe("gid://shopify/ProductVariant/1");
  });

  it("returns an empty list when the API returns no products", async () => {
    const adapter = clientWith(() => ({
      products: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] },
    }));
    expect((await adapter.products.list()).items).toEqual([]);
  });

  it("filters out non-AUREL collections", async () => {
    const adapter = clientWith((operation) => {
      if (operation === "AurelCollections") {
        return {
          collections: {
            nodes: [
              { id: "1", handle: "frontpage", title: "Home page", description: "", image: null },
              { id: "2", handle: "loudspeakers", title: "Loudspeakers", description: "", image: null },
            ],
          },
        };
      }
      return { products: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] } };
    });
    const collections = await adapter.collections.list();
    expect(collections.map((collection) => collection.handle)).toEqual(["loudspeakers"]);
  });

  it("maps search results", async () => {
    const adapter = clientWith((operation) => {
      if (operation === "AurelSearch") {
        return {
          search: {
            nodes: [
              {
                __typename: "Product",
                id: "1",
                handle: "reference-monitor",
                title: "Reference Monitor",
                vendor: "Northline Audio",
                description: "A loudspeaker.",
              },
            ],
          },
        };
      }
      return { products: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: [] } };
    });
    const results = await adapter.search.query("monitor");
    expect(results[0]).toMatchObject({
      handle: "reference-monitor",
      title: "Reference Monitor",
    });
  });
});
