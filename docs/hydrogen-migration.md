# Hydrogen integration (completed)

Hydrogen 2026.10.3 is integrated into the existing React Router framework-mode
app. It is used as a server-handler library, not as a replacement framework.

## Integrated

- `@shopify/hydrogen` + `hydrogen gql check` in `typecheck`.
- `createShopifyRequestContext()` and `createStorefrontClient()` per request.
- Root middleware with `handleShopifyRoutes()` / `handleShopifyRedirects()` and
  `applyResponseHeaders()`.
- Route templates manifest (`productInCollection` only).
- Typed `gql()` queries with fragment composition and `StorefrontApi` types.
- Hydrogen cart handlers, provider, forms, pending/error state and real
  `checkoutUrl`.
- `ShopifyScripts` for cart standard actions and analytics bus.
- Real Shopify catalog for products, collections, variants, search and metafields.

## Not installed

`@shopify/mini-oxygen`, `@shopify/hydrogen-react`, Wrangler, Cloudflare config,
customer accounts. None are required for this scope.

## Configuration

Copy `.env.example` to `.env` and set `PUBLIC_STORE_DOMAIN`,
`PUBLIC_STOREFRONT_API_TOKEN`, `PUBLIC_STOREFRONT_ID`, `SHOP_ID` and
`STOREFRONT_API_VERSION`. Admin credentials are only for the one-off seed script.

## Remaining work for a real launch

- Replace seeded sample products with the merchant's real catalogue.
- Define audio metafield definitions in the store if richer specs are needed.
- Configure customer accounts and consent if required.
- Add deployment configuration in a separate phase.
