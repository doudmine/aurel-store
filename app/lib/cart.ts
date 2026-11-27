import { createCartComponents } from "@shopify/hydrogen/react";

import type { cartHandlers } from "~/lib/cart-handlers.server";

/** Typed Hydrogen cart bindings. Server handlers stay server-only (type import). */
export const {
  CartProvider,
  useCart,
  useOptionalCart,
  useSuspenseCart,
  useCartActions,
  useCartForm,
} = createCartComponents<typeof cartHandlers>();
