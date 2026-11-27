# AUREL

Premium high-fidelity storefront built with React Router framework mode and
Shopify Hydrogen 2026.10.3, connected to a real Shopify store through the
Storefront API.

## Requirements

- Node.js `>=22.22.0` (`.nvmrc`), npm 12+.
- A Shopify store with a public Storefront API token (Headless/Hydrogen channel)
  and `unauthenticated_read_product_listings`, `unauthenticated_read_product_inventory`,
  `unauthenticated_read_product_tags`, `unauthenticated_read_checkouts` and
  `unauthenticated_write_checkouts` permissions.

```bash
nvm use
cp .env.example .env   # then fill in real values locally; never commit .env
npm install
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server (SSR + Hydrogen middleware) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Route typegen, TypeScript and `hydrogen gql check` |
| `npm test` | Vitest unit/integration suite with mocked GraphQL |
| `npm run audit:bundle` | Client JavaScript gzip budget |
| `npm run seed:catalog` | One-off Admin API catalogue seeding |
| `npm run seed:catalog:dry` | Preview seeding without API calls |
| `npm run verify:storefront` | Live read-only Hydrogen query against the store |
| `npm run deploy:dry` | Build and bundle-check the Worker |
| `npm run deploy` | Build and publish to Cloudflare Workers |
| `npm run tail` | Stream live Worker logs |

## Architecture

```
React Router loaders/actions
        ↓
commerce/services/* (request-scoped)
        ↓
CommerceAdapter interface
        ↓
Shopify Hydrogen adapter → Storefront API 2026-10
        ↓
internal TypeScript models → AUREL UI
```

- Storefront client is created per request in root middleware and shared via
  React Router context (`app/lib/context.ts`).
- Hydrogen request handlers own `/api/cart`, `/checkout` and cart permalinks.
- The cart is managed by Hydrogen `CartProvider`/`useCart`/`useCartForm`; there
  is no competing local cart. Checkout uses the real `cart.checkoutUrl`.
- Products, collections, variants, prices, images and availability come from
  Shopify. Audio specifications are read from Shopify metafields when present.
- Wishlist, comparison, the system builder, journal, guides and editorial pages
  remain local, but reference real Shopify handles.
- No Playwright. Tests use Vitest, axe-core and mocked GraphQL responses; live
  verification is a separate explicit script.

## Configuration

See `.env.example`. `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_API_TOKEN`,
`PUBLIC_STOREFRONT_ID`, `SHOP_ID` and `STOREFRONT_API_VERSION` are required for
the storefront. Admin credentials (`SHOPIFY_CLIENT_ID`/`SHOPIFY_CLIENT_SECRET`
or `ADMIN_API_TOKEN`) are used **only** by `npm run seed:catalog` and are never
imported by application code.

## Deployment

Deployed to Cloudflare Workers at `https://aurel-store.driss-oudmine.workers.dev`.
See `docs/cloudflare-workers.md` for configuration, secret rotation and the
store password limitation.

## Documentation

- `docs/architecture.md`
- `docs/commerce-adapters.md`
- `docs/hydrogen-migration.md`
- `docs/compatibility-rules.md`
- `docs/motion.md`
- `docs/qa-report.md`
- `docs/cloudflare-workers.md` (future deployment readiness; no config added)

**Never commit real tokens.** Rotate credentials that were shared in chat.
