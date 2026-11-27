import {
  createShopifyRequestContext,
  createStorefrontClient,
} from "@shopify/hydrogen";

import { assertStorefrontEnv, serverEnv } from "~/lib/env.server";

/**
 * One public Storefront client per request.
 *
 * The supplied `shpat_…` credential is an Admin API token, not a Storefront
 * token, so this storefront intentionally uses the public Storefront token.
 * Public tokens are browser-safe and can read products, collections,
 * metafields and carts with the Headless channel's unauthenticated scopes.
 */
export function createRequestStorefront(request: Pick<Request, "headers">) {
  assertStorefrontEnv();

  return createStorefrontClient({
    type: "public",
    requestContext: createShopifyRequestContext({
      request,
      i18n: { country: "US", language: "EN" },
    }),
    config: {
      storeDomain: serverEnv.storeDomain,
      publicStorefrontToken: serverEnv.storefrontToken,
      storefrontId: serverEnv.storefrontId || undefined,
      apiVersion: serverEnv.apiVersion,
      defaultTimeoutInMs: 10_000,
    },
  });
}
