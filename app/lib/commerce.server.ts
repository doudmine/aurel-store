import type { StorefrontClient } from "@shopify/hydrogen";

import { createCommerce } from "~/commerce";
import { createCollectionService } from "~/commerce/services/collections.server";
import { createProductService } from "~/commerce/services/products.server";
import { createSearchService } from "~/commerce/services/search.server";

/** Builds request-scoped commerce services from the Hydrogen client in context. */
export function servicesFor(storefront: StorefrontClient) {
  const adapter = createCommerce(storefront);
  return {
    products: createProductService(adapter),
    collections: createCollectionService(adapter),
    search: createSearchService(adapter),
  };
}
