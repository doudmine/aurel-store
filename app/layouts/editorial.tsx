import { Link, Outlet } from "react-router";

import { Container } from "~/components/ui/Container";

export default function EditorialLayout() {
  return (
    <>
      <div className="border-b border-line bg-surface">
        <Container className="flex h-11 items-center gap-6 text-xs text-muted">
          <Link to="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/journal" className="transition-colors hover:text-ink">
            Journal
          </Link>
          <Link to="/guides" className="transition-colors hover:text-ink">
            Guides
          </Link>
        </Container>
      </div>
      <Outlet />
    </>
  );
}
