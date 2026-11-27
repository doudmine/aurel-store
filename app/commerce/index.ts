import type { StorefrontClient } from "@shopify/hydrogen";

import { createShopifyAdapter } from "~/commerce/adapters/shopify/index.server";
import type { CommerceAdapter } from "~/commerce/adapters/types";

/**
 * Single composition root. The storefront client comes from React Router
 * context (created per request by root middleware), so no credentials or
 * request state live in module scope.
 */
export function createCommerce(storefront: StorefrontClient): CommerceAdapter {
  return createShopifyAdapter(storefront);
}
