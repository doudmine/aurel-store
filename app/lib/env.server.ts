/**
 * Server-only environment abstraction.
 * Storefront credentials never leave this module; client code receives only
 * serializable loader data.
 */
export const serverEnv = {
  storeDomain: process.env.PUBLIC_STORE_DOMAIN ?? "",
  storefrontToken: process.env.PUBLIC_STOREFRONT_API_TOKEN ?? "",
  storefrontId: process.env.PUBLIC_STOREFRONT_ID ?? "",
  shopId: process.env.SHOP_ID ?? "",
  apiVersion: process.env.STOREFRONT_API_VERSION ?? "2026-10",
  isProduction: process.env.NODE_ENV === "production",
} as const;

export function assertStorefrontEnv(): void {
  if (!serverEnv.storeDomain || !serverEnv.storefrontToken) {
    throw new Error(
      "Missing PUBLIC_STORE_DOMAIN or PUBLIC_STOREFRONT_API_TOKEN. Copy .env.example to .env and set the real Storefront values.",
    );
  }
}
