# Quality assurance report — Phase 7

## Automated checks

| Check | Command | Result |
| --- | --- | --- |
| Route type generation + TypeScript | `npm run typecheck` | Pass |
| Unit / integration suite | `npm test` | 25 files, 89 tests passing |
| Production build | `npm run build` | Pass (client + SSR) |
| Bundle budget | `npm run audit:bundle` | 248 kB gzip total across all chunks, under 300 kB budget |
| Dependency audit | included in `npm test` | No Playwright, Hydrogen, Oxygen, Cloudflare or 3D packages |
| Responsive class audit | included in `npm test` | Mobile-first grid, breakpoints and gutter tokens present |
| Image delivery audit | included in `npm test` | Fonts self-hosted; reusable images lazy-loaded with stable dimensions |
| Accessibility | included in `npm test` | axe-core WCAG 2.0/2.1 A/AA checks on six key component compositions; zero violations |
| Colour contrast | included in `npm test` | All token pairs used for text meet AA; raw hex confined to tokens.css |
| Error boundaries | included in `npm test` | Catch-all 404 and root boundary render recovery links |

## HTTP smoke (production server)

All 28 checked paths returned the expected status:

- 200 for every intended route, including filter/sort query variants.
- 404 for unknown product, collection, brand and article slugs, unknown paths,
  and the dev-only `/design-system` route in production.
- Checkout action: valid submission → 302 to confirmation with a demo
  reference; invalid fields → 400 with field errors; empty cart → 400.

## Browser verification and fixes (post-delivery pass)

A real Chromium session was used to re-check the running dev server. This found
and fixed three issues:

1. **Invisible text in dark sections.** Tailwind v4 resolves
   `--color-*: var(--aurel-*)` at `:root`, so `data-theme="dark"` overrides did
   not reach semantic utilities. Dark themes now re-bind `--color-*` inside
   `[data-theme="dark"]`, and dark sections use `text-ink` for foreground text.
   A regression test asserts the re-binding.
2. **500 errors when mock.shop times out.** The GraphQL transport now falls
   back to a recorded local catalogue (`app/commerce/adapters/mock-shop/fallback/`)
   on timeout or GraphQL failure, so routes keep working offline.
3. **Content hidden before scroll reveals fire.** GSAP reveals now use
   `immediateRender: false`, and the route-entry effect is CSS-only, so content
   is never left invisible by an animation state.

Verified in-browser after the fixes: homepage, catalogue, product detail,
collections, builder and checkout all render with no console errors; add-to-cart,
cart drawer, Escape dismissal, mobile menu and the full checkout → confirmation
flow work end to end.

## Known limitations

- **No browser automation:** Playwright is deliberately not used. axe-core runs
  in jsdom, and contrast is verified mathematically against tokens; a real
  browser axe/Lighthouse run and manual device testing are still recommended.
- **Responsive verification** is a static audit of breakpoints and layout
  primitives plus manual review; no visual regression or device-lab run was
  performed.
- **Performance audit** is a bundle-size budget and asset-attribute audit, not
  a Lighthouse field audit.
- **Data remains fictional:** mock.shop supplies the catalogue; brands, specs,
  collections and articles are sample overlays. Checkout is simulated.

## Residual risks

- React Router 8 is a recent major; pinned to 8.5.3.
- TypeScript is pinned to 5.9.3 rather than the newest 7.x to avoid tooling risk.
- mock.shop availability and image CDN are external dependencies.
- Hydrogen migration requires the changes listed in
  `docs/hydrogen-migration.md`; none of those packages are installed yet.
