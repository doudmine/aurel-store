import {
  createShopifyRequestContext,
  createStorefrontClient,
} from "@shopify/hydrogen";

import type { RuntimeEnv } from "~/lib/runtime-env";

/**
 * One public Storefront client per request. The environment is injected by the
 * server entry, never read from module scope, so this works in Node and Workers.
 */
export function createRequestStorefront(
  request: Pick<Request, "headers">,
  env: RuntimeEnv,
) {
  if (!env.PUBLIC_STORE_DOMAIN || !env.PUBLIC_STOREFRONT_API_TOKEN) {
    throw new Error(
      "Missing PUBLIC_STORE_DOMAIN or PUBLIC_STOREFRONT_API_TOKEN in runtime env.",
    );
  }

  return createStorefrontClient({
    type: "public",
    requestContext: createShopifyRequestContext({
      request,
      i18n: { country: "US", language: "EN" },
    }),
    config: {
      storeDomain: env.PUBLIC_STORE_DOMAIN,
      publicStorefrontToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontId: env.PUBLIC_STOREFRONT_ID || undefined,
      apiVersion: env.STOREFRONT_API_VERSION,
      defaultTimeoutInMs: 10_000,
    },
  });
}
