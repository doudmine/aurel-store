# Cloudflare Workers readiness

The application is now runtime-compatible with Cloudflare Workers. No
Cloudflare/Oxygen packages, configuration or deployment were added in this task.

## What was changed

1. **Web-standard SSR entry** — `app/entry.server.tsx` uses
   `renderToReadableStream`, `Request`, `Response` and `Headers` only. No
   `node:stream`, `PassThrough` or `@react-router/node` in the request path.
2. **Injected runtime env** — `app/lib/runtime-env.ts` defines `RuntimeEnv` and
   `runtimeEnvContext`. Server code no longer reads `process.env` at module
   scope. Root middleware prefers env supplied in React Router context and
   falls back to `process.env` only for local Node development.
3. **Request-scoped Hydrogen client** — `createRequestStorefront(request, env)`
   receives env as an argument.
4. **Design-system guard** — reads `mode` from the injected env instead of a
   server-only module.

## Future Worker entry (example, not added)

When deployment is approved, add a Worker entry using the documented React
Router pattern:

```ts
import {
  RouterContextProvider,
  createContext,
  createRequestHandler,
} from "react-router";
import { createRuntimeEnv, runtimeEnvContext } from "./app/lib/runtime-env";

const cloudflareContext = createContext<{ env: Env; ctx: ExecutionContext }>();
const handler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default {
  async fetch(request, env, ctx) {
    const routerContext = new RouterContextProvider();
    routerContext.set(cloudflareContext, { env, ctx });
    routerContext.set(
      runtimeEnvContext,
      createRuntimeEnv(env as Record<string, string | undefined>),
    );
    return handler(request, routerContext);
  },
};
```

Then install Wrangler and add deployment config in that separate phase.

## Compatibility notes

- `fetch`, `AbortSignal.timeout`, `Request`/`Response`, Web Streams and
  `localStorage` (browser) are used instead of Node-specific APIs.
- Node-only scripts (`scripts/seed-aurel-catalog.mjs`, `scripts/audit-bundle.mjs`,
  `scripts/verify-storefront.mjs`) are development tools and are not imported by
  the application bundle.
- `@react-router/serve` remains only for local `npm run start`; a Worker uses its
  own entry.
- Hydrogen caching would use a Web Cache binding (`caches.default`) when added;
  no `waitUntil` is required today because the app does not cache.

## Before deploying

- Run `npm run typecheck && npm test && npm run build && npm run audit:bundle`.
- Add the Worker entry and Wrangler config only in the deployment phase.
- Store Cloudflare secrets as Worker env bindings, never in source control.
- Re-check `ShopifyScripts`, buyer-IP headers (`CF-Connecting-IP`) and checkout
  redirects against the deployed domain.
