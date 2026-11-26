import { serverEnv } from "~/lib/env.server";
import { fallbackFetcher } from "~/commerce/adapters/mock-shop/fallback";
import type { GraphQLFetcher } from "~/commerce/adapters/types";

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

const cache = new Map<string, { value: unknown; expires: number }>();
const CACHE_TTL_MS = 60_000;

function cacheKey(query: string, variables: Record<string, unknown>): string {
  return `${query}|${JSON.stringify(variables)}`;
}

/** Server-only GraphQL transport for the mock.shop Storefront API. */
export async function graphqlFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const key = cacheKey(query, variables);
  const cached = cache.get(key);
  if (cached && cached.expires > Date.now()) {
    return cached.value as T;
  }

  const response = await fetch(serverEnv.mockShopApiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": "public",
    },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(6_000),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Mock Shop request failed with status ${response.status}`);
  }

  const body = (await response.json()) as GraphQLResponse<T>;
  if (body.errors?.length) {
    throw new Error(body.errors.map((error) => error.message).join("; "));
  }
  if (!body.data) {
    throw new Error("Mock Shop response contained no data");
  }

  if (serverEnv.isProduction) {
    cache.set(key, { value: body.data, expires: Date.now() + CACHE_TTL_MS });
  }
  return body.data;
}

/**
 * Live-first transport with a recorded local fallback. A timeout or GraphQL
 * failure degrades to sample data instead of taking down the route.
 */
export const resilientFetcher: GraphQLFetcher = async <T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> => {
  try {
    return await graphqlFetch<T>(query, variables);
  } catch (error) {
    console.warn(
      "[commerce] mock.shop unavailable; using local sample fallback:",
      error instanceof Error ? error.message : error,
    );
    return fallbackFetcher<T>(query, variables);
  }
};

export const graphqlFetcher: GraphQLFetcher = graphqlFetch;
