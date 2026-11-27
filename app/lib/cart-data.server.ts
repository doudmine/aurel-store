import type { StorefrontClient } from "@shopify/hydrogen";

import { cartHandlers } from "~/lib/cart-handlers.server";

export async function loadCartData(
  storefrontClient: StorefrontClient,
  request: Request,
) {
  const { data } = await cartHandlers.get({ storefrontClient, request });
  return data;
}

export type CartData = Awaited<ReturnType<typeof loadCartData>>;
