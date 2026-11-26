# AUREL

A premium high-fidelity audio storefront, built as a React Router framework-mode
application with a deliberate migration path to Shopify Hydrogen.

**Phase 7 — Quality assurance and delivery complete.** Typecheck, 85 unit /
integration tests, production build, bundle budget, accessibility, responsive
and error-handling audits all pass. See `docs/qa-report.md` for results and
known limitations.

## Requirements

- **Node.js ≥ 22.22.0** (React Router 8 requirement). An `.nvmrc` is provided.
- npm 12+ (or a compatible package manager).

```bash
nvm use          # selects 22.23.4 from .nvmrc
npm install
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server (SSR enabled) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | `react-router typegen` followed by `tsc` |
| `npm test` | Vitest unit/integration suite (incl. axe-core accessibility checks) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run audit:bundle` | Client JavaScript gzip budget check (run after build) |

**Testing decision:** this project does not use Playwright. Verification uses
Vitest + Testing Library, recorded GraphQL fixtures, and manual dev/production
server checks.

## Architecture

```
app/
  routes.ts / root.tsx            React Router framework config + shell
  commerce/
    models/                       Provider-independent TypeScript models
    adapters/types.ts             CommerceAdapter interfaces
    adapters/mock-shop/           GraphQL client, queries, normalizers
    adapters/local/               Fictional AUREL brands, specs, collections
    services/                     Route-facing services; cart/wishlist helpers
  store/                          Zustand stores with localStorage persistence
  styles/tokens.css               All raw colour, type and spacing tokens
  lib/env.server.ts               Single server-only environment abstraction
```

### Commerce data flow

```
Route loader → commerce service → CommerceAdapter → MockShopAdapter
                                      ↓
                         normalized internal models → UI
```

- Catalogue source: `https://audio.mock.shop/api` (configurable with
  `MOCK_SHOP_API_URL`). No credentials are required for the sample catalogue.
  If the service times out, a recorded local fallback keeps the storefront
  working with the same sample data.
- All products, brands, collections, editorial content and audio specifications
  are **fictional sample data**. mock.shop supplies one vendor ("Sonic Haven")
  and four source collections; the AUREL overlay maps these into six
  collections and nine brands.
- Specifications are never invented for identifiable real products. They live
  in `app/commerce/adapters/local/specs.sample.ts`, are flagged as illustrative,
  and products without a record report `specsSource: "none"`.
- Cart, wishlist and comparison are local-only and persisted in `localStorage`.
  Checkout will be simulated in a later phase: no payments or real orders.

### Replacing the adapter for Hydrogen

`app/commerce/index.ts` is the single composition root. A future Shopify
Storefront adapter can be swapped in there without changing route modules,
models, stores or UI components. See `docs/hydrogen-migration.md` once written.

## Documentation

- `docs/architecture.md` — layers, routes and state boundaries.
- `docs/commerce-adapters.md` — adapter contract and swap point.
- `docs/hydrogen-migration.md` — future migration checklist.
- `docs/compatibility-rules.md` — system-builder rules.
- `docs/motion.md` — motion architecture and reduced-motion policy.
- `docs/qa-report.md` — Phase 7 results and known limitations.

## Notes

The dev-only `/design-system` route returns 404 in production.
