# Cloudflare Workers deployment

## Deployed

- Worker: `aurel-store`
- URL: `https://aurel-store.driss-oudmine.workers.dev`
- Version deployed from commit on `main` (see git log).
- Account: Driss.oudmine@gmail.com's Account

## Files

- `workers/app.ts` — Worker entry. Creates a `RouterContextProvider`, injects
  `RuntimeEnv` from the Worker `env` binding into `runtimeEnvContext`, then calls
  React Router's `createRequestHandler(build, "production")`.
- `wrangler.jsonc` — `main: ./workers/app.ts`, `assets.directory: ./build/client`,
  compatibility date `2026-11-27`, observability enabled. Non-sensitive values
  are `vars`; the Storefront token is a Worker secret.
- `app/entry.server.tsx` — Web-only SSR entry shared by Node and Workers.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run deploy:dry` | Build and bundle-check without publishing |
| `npm run deploy` | Build and publish to Cloudflare Workers |
| `npm run tail` | Stream live Worker logs |
| `npx wrangler secret put PUBLIC_STOREFRONT_API_TOKEN` | Rotate the Storefront token |

Set secrets from a local env file without printing them:

```bash
set -a; . ./.env; set +a
printf '%s' "$PUBLIC_STOREFRONT_API_TOKEN" | npx wrangler secret put PUBLIC_STOREFRONT_API_TOKEN
```

## Non-secret vars

`PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_ID`, `SHOP_ID`,
`STOREFRONT_API_VERSION` and `MODE=production` are in `wrangler.jsonc`. Change
them there if the store changes, then redeploy.

## Verification performed

- `npm run typecheck`, `npm test`, `npm run build`, `npm run audit:bundle` — pass.
- `npm run deploy:dry` — bundle built successfully.
- Live routes returned expected statuses: homepage, catalogue, PDP, collections,
  brand, search, cart, builder, about → 200; `/design-system` → 404;
  `/does-not-exist` → 404.
- `/api/cart` → `{"cart":null}`; `/admin` → Shopify admin redirect.
- Real Shopify products, brands and MAD prices rendered in the deployed HTML.
- Static assets and `ShopifyScripts` standard-actions script load from the Worker.

## Known limitation

The Shopify store is password protected, so `/checkout` (and Shopify checkout)
redirects to `.../password`. Remove password protection for the deployed domain
before accepting real orders. No payment is processed by AUREL.

## Notes

- No custom domain was configured; the `workers.dev` route is active.
- Preview URLs are enabled by default; set `preview_urls: false` in
  `wrangler.jsonc` to disable.
- `@react-router/serve` remains only for local `npm run start`.
