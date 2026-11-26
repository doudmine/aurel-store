# Commerce adapter contract

The contracts themselves are defined in `app/commerce/adapters/types.ts`:

- `ProductRepository` — `list`, `getByHandle`, `getManyByHandles`, `getRelated`.
- `CollectionRepository` — `list`, `getByHandle`, `getProducts`.
- `SearchService` — `query`.
- `CommerceAdapter` — the three above.
- `GraphQLFetcher` — injectable transport, used by tests with recorded fixtures.

`MockShopAdapter` implements these contracts. It fetches Storefront GraphQL,
normalises responses into `app/commerce/models/*`, and applies local category,
brand, search, sort and related-product logic. No Shopify response shape escapes
the adapter.

## Rules for new adapters

1. Return internal models only.
2. Keep GraphQL documents inside the adapter directory.
3. Never import adapter code from UI components — use `commerce/services/*`.
4. Keep the adapter injectable so unit tests can supply a fetcher.
5. To migrate, implement the same interface and replace the single export in
   `app/commerce/index.ts`.
