# Quality assurance report — Hydrogen integration

## Automated checks (actually executed)

| Check | Result |
| --- | --- |
| `npm run typecheck` (typegen + tsc + `hydrogen gql check --fail-on-warn`) | Pass |
| `npm test` | 21 files, 64 tests passing |
| `npm run build` | Pass (client + SSR) |
| `npm run audit:bundle` | 266 kB gzip total across chunks (300 kB budget) |
| `npm run verify:storefront` | Live Hydrogen query returned shop `aurel` |
| `npm run seed:catalog` | 30 products, 6 collections, 9 brands, 12 metafield definitions seeded |

## Live store verification

- Storefront API 2026-10 responded 200 with the public token.
- 30 published products and 7 collections (6 AUREL collections + `frontpage`);
  `frontpage` is filtered out by the adapter.
- Real variants, SKUs, prices (MAD), images and `availableForSale` values returned.
- Product metafields (`custom.*`, including audio specs) readable via Storefront API.

## Browser verification (Chromium, dev server)

- All 18 checked routes rendered without console errors; unknown path returned a 404.
- Homepage, catalogue, collection, brand and search pages showed real Shopify data.
- Product detail showed real variant options and a real Shopify variant GID.
- Add to cart updated the Hydrogen cart; cart drawer and `/cart` showed real
  Shopify line items, subtotal and a real `cart.checkoutUrl`.
- Quantity increase and line removal worked through Hydrogen cart forms.
- `ShopifyScripts` standard-actions script loaded and enabled cart mutations.
- `/checkout` was handled by Hydrogen and redirected to the Shopify store.

## Known limitation (store configuration)

The store is currently **password protected**. Visiting `/checkout` redirected
to `https://aurel-cxfwrvnt.myshopify.com/password`, so a real order cannot be
completed until password protection is removed for the storefront/checkout
domain. This is not an application issue; no checkout was bypassed or simulated.

## Test boundaries

- Tests mock GraphQL responses through a Hydrogen client with injected `fetch`;
  no test depends on live network availability.
- axe-core runs in jsdom; contrast is verified mathematically against tokens.
- No Playwright, no device lab, no Lighthouse field run (per project decision).
- Customer accounts were intentionally not implemented.

## Deployed Worker verification

Live at `https://aurel-store.driss-oudmine.workers.dev`:

- 9 key routes checked: real products/brands/MAD prices rendered, 200 statuses.
- `/design-system` and unknown paths returned 404; `/api/cart` returned `{"cart":null}`; `/admin` redirected to Shopify.
- Static assets and Shopify standard-actions script loaded from the Worker.
- Store password still blocks real checkout completion (store-side setting).

See `docs/cloudflare-workers.md` for full deployment details.

## Security

- No credentials are committed. `.env` is gitignored; `.env.example` contains
  placeholders only.
- Admin credentials are used only by the one-off seed script.
- Private/client secrets were never printed in logs or reports. They were shared
  in chat earlier and should be rotated at project end as agreed.
