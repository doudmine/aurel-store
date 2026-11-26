import type { GraphQLFetcher } from "~/commerce/adapters/types";
import collectionsResponse from "./mockshop-collections.json";
import productsResponse from "./mockshop-products.json";

type RawProduct = (typeof productsResponse.data.products.nodes)[number];

const products = productsResponse.data.products.nodes as RawProduct[];

export const fixtureFetcher: GraphQLFetcher = async <T>(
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
          .slice(0, 8)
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

  throw new Error(`Unexpected fixture query: ${query.slice(0, 80)}`);
};
