import { Link } from "react-router";

import { brand } from "~/data/brand";
import { footerGroups } from "~/data/navigation";
import { Container } from "~/components/ui/Container";

export function Footer() {
  return (
    <footer data-theme="dark" className="bg-dark text-ink">
      <Container className="py-20 md:py-28">
        <div className="aurel-grid gap-y-12 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[-0.04em]">
              {brand.name}
            </p>
            <p className="aurel-eyebrow mt-4">{brand.tagline}</p>
            <p className="mt-8 max-w-[42ch] text-muted">
              {brand.description}
            </p>
          </div>

          {footerGroups.map((group) => (
            <div
              key={group.title}
              className="col-span-2 md:col-span-2 lg:col-span-2"
            >
              <h2 className="aurel-eyebrow mb-5">{group.title}</h2>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="aurel-rule my-12" />

        <div className="flex flex-col gap-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name}. A fictional audio house.</p>
          <p>{brand.founded} · Sample catalogue for demonstration only.</p>
        </div>
      </Container>
    </footer>
  );
}
