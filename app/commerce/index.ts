import { createMockShopAdapter } from "~/commerce/adapters/mock-shop";
import type { CommerceAdapter } from "~/commerce/adapters/types";

/**
 * Single composition root. Replacing this adapter with a Shopify Storefront
 * adapter is the only change needed at the data layer during Hydrogen migration.
 */
export const commerce: CommerceAdapter = createMockShopAdapter();
