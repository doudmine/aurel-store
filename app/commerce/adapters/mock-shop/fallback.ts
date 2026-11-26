/**
 * Offline fallback for the mock catalogue.
 *
 * mock.shop is an external sample service and can be slow or unavailable.
 * These responses were recorded from the live catalog and let the storefront
 * keep working with identical sample data when the service times out.
 */
import type { GraphQLFetcher } from "~/commerce/adapters/types";
import collectionsResponse from "./fallback/collections.json";
import productsResponse from "./fallback/products.json";

type RawProduct = (typeof productsResponse.data.products.nodes)[number];
const products = productsResponse.data.products.nodes as RawProduct[];

export const fallbackFetcher: GraphQLFetcher = async <T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> => {
  if (query.includes("query Products(")) {
    return productsResponse.data as T;
  }

  if (query.includes("query ProductByHandle")) {
    const handle = variables.handle as string;
    return {
      product: products.find((product) => product.handle === handle) ?? null,
    } as T;
  }

  if (query.includes("query Collections")) {
    return collectionsResponse.data as T;
  }

  if (query.includes("query PredictiveSearch")) {
    const needle = String(variables.query ?? "").toLowerCase();
    return {
      predictiveSearch: {
        products: products
          .filter((product) =>
            `${product.title} ${product.vendor} ${product.tags.join(" ")}`
              .toLowerCase()
              .includes(needle),
          )
          .map((product) => ({
            id: product.id,
            title: product.title,
            handle: product.handle,
            vendor: product.vendor,
            description: product.description,
          })),
      },
    } as T;
  }

  throw new Error(`No fallback response for query: ${query.slice(0, 60)}`);
};
