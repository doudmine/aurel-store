# Architecture

## Runtime

React Router **framework mode** with SSR enabled (`react-router.config.ts`),
Vite, TypeScript, Tailwind CSS v4. Entry points are `app/root.tsx` and
`app/routes.ts`; route modules live in `app/routes/` and use generated
`Route.*` types from `./+types/...`.

## Layers

```
Route loaders / actions
        ↓
commerce/services/*.server.ts   (route-facing API)
        ↓
CommerceAdapter interfaces       (app/commerce/adapters/types.ts)
        ↓
MockShopAdapter                  (GraphQL + normalisation)
        ↓
internal models                  (app/commerce/models/*)

Client-only state (Zustand): cart, wishlist, comparison, UI overlays
```

- UI never imports GraphQL documents or Shopify response shapes.
- `.server.ts` modules are loader/action-only.
- Environment access is isolated in `app/lib/env.server.ts`.
- `app/commerce/index.ts` is the single adapter composition root.

## Routes

`app/routes.ts` uses nested layouts:

- `storefront` — products, collections, brands, search, cart, wishlist,
  comparison, builder, checkout.
- `editorial` — journal, guides, about, contact.
- root — home, design-system preview (dev only), catch-all 404.

Data routes use loaders; the checkout uses an action. Client stores handle
local interactions and persistence.

## Design system

Tokens live only in `app/styles/tokens.css`; components use semantic Tailwind
utilities. `app/styles/global.css` provides base styles, layout utilities and
reduced-motion behaviour. Primitives are in `app/components/ui/`, composed
components in `commerce/`, `editorial/`, `layout/` and `motion/`.

## State boundaries

| State | Owner | Persistence |
| --- | --- | --- |
| Catalogue, collections, articles | Route loaders | Server cache (production, 60s) |
| Cart | Zustand `useCartStore` | localStorage `aurel-cart` |
| Wishlist | Zustand `useWishlistStore` | localStorage `aurel-wishlist` |
| Comparison | Zustand `useComparisonStore` | localStorage `aurel-comparison` |
| Overlays | Zustand `useUIStore` | none |
| Builder slots | Route-local React state | none |

## Motion

See `docs/motion.md`. Compatibility rules are documented in
`docs/compatibility-rules.md`; Hydrogen migration notes in
`docs/hydrogen-migration.md`.
