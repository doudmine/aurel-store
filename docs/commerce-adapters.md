# Commerce adapter

Contracts: `app/commerce/adapters/types.ts` — `ProductRepository`,
`CollectionRepository`, `SearchService`, `CommerceAdapter`.

Implementation: `app/commerce/adapters/shopify/index.server.ts` uses the
Hydrogen `StorefrontClient` from React Router context and returns **internal
models only** (`app/commerce/models/*`). GraphQL documents are in
`queries/catalog.ts`; normalization is in `mappers.ts`.

## Rules

1. Never import GraphQL response shapes into UI components.
2. Keep `gql()` documents in server modules so they don't reach the browser bundle.
3. Read environment only in `app/lib/env.server.ts` or server-only middleware.
4. Create the client per request; never store tokens in module scope.
5. Validate queries in CI with `hydrogen gql check --fail-on-warn`.
6. Tests inject a Hydrogen client with a mocked `fetch`; no live network needed.

## Mapping highlights

- Shopify `vendor` → `Product.brand` / `brandHandle`.
- `aurel_category` metafield (or category tag) → `CategoryId`.
- `custom.*` metafields → `AudioSpecs`; missing values yield `specs: null`.
- `availableForSale` and variant prices/images → internal variants.
- `frontpage` and non-AUREL collections are filtered out.
- Checkout URLs are never synthesized; only Shopify's `cart.checkoutUrl` is used.
