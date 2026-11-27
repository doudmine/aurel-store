import { MotionConfig } from "motion/react";
import { ShopifyScripts } from "@shopify/hydrogen/react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router";

import type { Route } from "./+types/root";
import { AnnouncementBar } from "~/components/layout/AnnouncementBar";
import { Header } from "~/components/layout/Header";
import { Footer } from "~/components/layout/Footer";
import { CartDrawer } from "~/components/commerce/CartDrawer";
import { PageTransition } from "~/components/motion/PageTransition";
import { Container } from "~/components/ui/Container";
import { shopIdentityContext, storefrontContext } from "~/lib/context";
import {
  runtimeEnvContext,
  runtimeEnvFromProcess,
} from "~/lib/runtime-env";
import { routeTemplates } from "~/lib/route-templates";
import { handleRequest } from "~/lib/shopify";
import { loadCartData } from "~/lib/cart-data.server";
import { CartProvider } from "~/lib/cart";
import { brand } from "~/data/brand";
import "./app.css";

export const middleware: Route.MiddlewareFunction[] = [
  ({ request, context }, next) => {
    // Workers set this in the server entry; Node falls back to process.env.
    let env: ReturnType<typeof runtimeEnvFromProcess>;
    try {
      env = context.get(runtimeEnvContext);
    } catch {
      env = runtimeEnvFromProcess();
      context.set(runtimeEnvContext, env);
    }

    return handleRequest(
      request,
      async (_request, storefrontClient) => {
        context.set(storefrontContext, storefrontClient);
        context.set(shopIdentityContext, {
          shopId: env.SHOP_ID,
          storefrontId: env.PUBLIC_STOREFRONT_ID || "0",
          myshopifyDomain: env.PUBLIC_STORE_DOMAIN,
        });
        return next();
      },
      env,
    );
  },
];

export async function loader({ context, request }: Route.LoaderArgs) {
  const storefrontClient = context.get(storefrontContext);
  return {
    cartData: await loadCartData(storefrontClient, request),
    shopIdentity: context.get(shopIdentityContext),
  };
}

export function meta() {
  return [
    { title: `${brand.name} — ${brand.tagline}` },
    {
      name: "description",
      content: brand.description,
    },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  const rootData = useRouteLoaderData<typeof loader>("root");
  const cartData = rootData?.cartData;

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {rootData?.shopIdentity ? (
          <ShopifyScripts
            shop={rootData.shopIdentity}
            i18n={{ country: "US", language: "EN", currency: "MAD" }}
            routes={routeTemplates}
          />
        ) : null}
        <Meta />
        <Links />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <CartProvider initialData={cartData}>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to content
            </a>
            <AnnouncementBar />
            <Header />
            <CartDrawer />
            {children}
            <Footer />
            <ScrollRestoration />
            <Scripts />
          </CartProvider>
        </MotionConfig>
      </body>
    </html>
  );
}

export default function App() {
  return (
    <main id="main">
      <PageTransition>
        <Outlet />
      </PageTransition>
    </main>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let heading = "Something interrupted the signal.";
  let details = "An unexpected error occurred. Please try again.";

  if (isRouteErrorResponse(error)) {
    heading = error.status === 404 ? "404 — Not found" : `Error ${error.status}`;
    details =
      error.status === 404
        ? "The page you were looking for is not part of this catalogue."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }

  return (
    <main id="main" data-theme="dark" className="bg-dark text-ink">
      <Container className="flex min-h-[60vh] flex-col justify-center py-24">
        <p className="aurel-eyebrow mb-6">{brand.name}</p>
        <h1 className="text-page max-w-[18ch]">{heading}</h1>
        <p className="mt-8 max-w-[52ch] text-muted">{details}</p>
        <a
          href="/"
          className="mt-10 w-fit border-b border-accent pb-1 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
        >
          Return to the homepage
        </a>
      </Container>
    </main>
  );
}
