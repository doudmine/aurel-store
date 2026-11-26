# Hydrogen migration notes (working draft)

React Router framework mode is already in use, so most of the application is
structurally compatible with Hydrogen 2026.10+.

## Carries over unchanged

- `app/routes.ts`, route modules, nested layouts and loaders/actions.
- `app/commerce/models/*` and `app/commerce/adapters/types.ts`.
- All UI components, design tokens and motion utilities.
- Wishlist, comparison and UI stores.

## Must change at migration time

1. Install `@shopify/hydrogen` (2026.10+) and MiniOxygen; add the `oxygen()`
   Vite plugin and `ssr.optimizeDeps.include` React interop settings.
2. Replace `MockShopAdapter` in `app/commerce/index.ts` with a Shopify
   Storefront adapter. No UI changes should be needed.
3. Add root middleware that creates a request-scoped Storefront client, runs
   Hydrogen route handlers, sets router context, applies response headers and
   handles Shopify redirects.
4. Add an Oxygen `server.ts` entry and a final splat route.
5. Replace the local cart store with Hydrogen cart handlers and a server-backed
   cart, keeping the `useCart()` hook surface stable.
6. Replace fictional brand/spec/editorial overlays with real Shopify data.
7. Replace the simulated checkout with the real Shopify checkout flow.

## Current constraints

No Hydrogen, Oxygen, Cloudflare or deployment packages are installed in this
prototype. Environment access is isolated in `app/lib/env.server.ts`.
