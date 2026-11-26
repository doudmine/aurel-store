import { Link, isRouteErrorResponse } from "react-router";

import type { Route } from "./+types/$";
import { Container } from "~/components/ui/Container";
import { brand } from "~/data/brand";

export function loader() {
  throw new Response("Not Found", { status: 404 });
}

function NotFound({ status }: { status: number }) {
  return (
    <div data-theme="dark" className="bg-dark text-ink">
      <Container className="flex min-h-[60vh] flex-col justify-center py-24">
        <p className="aurel-eyebrow mb-6">{brand.name}</p>
        <h1 className="text-page">{status} — Not found</h1>
        <p className="mt-8 max-w-[52ch] text-muted">
          That frequency isn't in our range. The page may have moved or never
          existed.
        </p>
        <Link
          to="/"
          className="mt-10 w-fit border-b border-accent pb-1 text-sm font-medium text-accent transition-colors hover:text-accent-strong"
        >
          Return to the homepage
        </Link>
      </Container>
    </div>
  );
}

export default function CatchAll() {
  return <NotFound status={404} />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 404;
  return <NotFound status={status} />;
}
