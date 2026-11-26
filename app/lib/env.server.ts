/**
 * Server-only environment abstraction.
 * Keep every external-service setting behind this module so the future
 * Shopify/Hydrogen adapter can read its own variables without touching UI code.
 */
export const serverEnv = {
  mockShopApiUrl:
    process.env.MOCK_SHOP_API_URL ?? "https://audio.mock.shop/api",
  isProduction: process.env.NODE_ENV === "production",
} as const;
