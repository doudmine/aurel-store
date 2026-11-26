import { MotionConfig } from "motion/react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { AnnouncementBar } from "~/components/layout/AnnouncementBar";
import { Header } from "~/components/layout/Header";
import { Footer } from "~/components/layout/Footer";
import { CartDrawer } from "~/components/commerce/CartDrawer";
import { PageTransition } from "~/components/motion/PageTransition";
import { Container } from "~/components/ui/Container";
import { brand } from "~/data/brand";
import "./app.css";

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
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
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
