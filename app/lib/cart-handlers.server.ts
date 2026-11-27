import { createCartServerHandlers } from "@shopify/hydrogen";

/** Hydrogen-owned /api/cart endpoint. Server-only. */
export const cartHandlers = createCartServerHandlers();
