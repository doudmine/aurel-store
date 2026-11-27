import { defineShopifyRouteTemplates } from "@shopify/hydrogen";

/** AUREL uses Shopify's standard paths except collection-scoped products. */
export const routeTemplates = defineShopifyRouteTemplates({
  productInCollection: "/products/:productHandle",
});
