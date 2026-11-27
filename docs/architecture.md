# Architecture

## Runtime

React Router 8 framework mode with SSR, Vite, TypeScript and Tailwind 4.
Hydrogen 2026.10.3 is a server-handler library layered into the existing app;
React Router remains the framework.

## Request lifecycle

```
Request
  → root middleware: handleRequest() creates Hydrogen Storefront client
  → handleShopifyRoutes() answers Shopify-owned routes (/api/cart, /checkout…)
  → React Router loader/action with client in context
  → handleShopifyRedirects() on 404
  → requestContext.applyResponseHeaders()
```

Shop identity and the Storefront client are stored in React Router context by
root middleware; no server-only module is imported by client-shared route code.

## Commerce layers

```
route loader → commerce/services/* → CommerceAdapter → ShopifyAdapter
                                                   → Hydrogen StorefrontClient
                                                   → internal models → UI
```

`app/commerce/index.ts` builds the adapter from the request's client. GraphQL
documents and mappers live only under `app/commerce/adapters/shopify/`.

## Cart / checkout

- `app/lib/cart-handlers.server.ts` registers Hydrogen `/api/cart`.
- `app/lib/cart.ts` derives typed `CartProvider`, `useCart`, `useCartForm` etc.
- Root `Layout` renders `CartProvider` around all cart consumers and
  `ShopifyScripts` in `<head>` so cart standard actions work.
- Cart drawer and `/cart` use Hydrogen line-item forms, pending state and
  Shopify-returned totals.
- Checkout is a plain link to `cart.checkoutUrl`; simulated order routes removed.

## State boundaries

| State | Owner |
| --- | --- |
| Catalogue, collections, cart | Shopify via loaders / Hydrogen cart store |
| Wishlist, comparison, UI overlays | Local Zustand stores |
| Builder slots | Route-local React state |
| Editorial articles | Local data modules |

## Local vs Shopify

Shopify-powered: products, collections, variants, prices, images, availability,
metafields, search, cart, checkout.
Local: wishlist, comparison, builder rules, editorial content, UI preferences.

## Future deployment

No Cloudflare config is installed. `app/entry.server.tsx` uses only Web APIs,
and runtime configuration is injected through `runtimeEnvContext` instead of
module-level `process.env`. See `docs/cloudflare-workers.md` for the future
Worker entry pattern.
