import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import type { Route } from "./+types/brands._index";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";

export function meta() {
  return [{ title: "Brands — AUREL" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const catalogue = await productService.list({ first: 50 });

  const grouped = new Map<string, { handle: string; name: string; count: number }>();
  for (const product of catalogue.items) {
    const existing = grouped.get(product.brandHandle);
    if (existing) existing.count += 1;
    else {
      grouped.set(product.brandHandle, {
        handle: product.brandHandle,
        name: product.brand,
        count: 1,
      });
    }
  }

  return {
    brands: Array.from(grouped.values()).map((brand) => ({
      ...brand,
      description: `Products by ${brand.name} in the current catalogue.`,
    })),
  };
}

export default function BrandsIndex({ loaderData }: Route.ComponentProps) {
  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Brands" }]} />
        <header className="mt-12 max-w-[22ch]">
          <p className="aurel-eyebrow mb-6">Brands</p>
          <h1 className="text-page">Nine points of view.</h1>
        </header>
        <ul className="mt-16 grid gap-x-10 md:grid-cols-2">
          {loaderData.brands.map((brand, index) => (
            <li key={brand.handle} className="border-t border-line">
              <Link
                to={`/brands/${brand.handle}`}
                className="group grid grid-cols-12 items-baseline gap-4 py-7"
              >
                <span className="col-span-1 text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="col-span-8 font-display text-2xl tracking-[-0.03em] transition-colors group-hover:text-accent md:text-product">
                  {brand.name}
                </span>
                <span className="col-span-2 text-xs text-muted">
                  {brand.count} products
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="col-span-1 justify-self-end text-muted transition-colors group-hover:text-accent"
                />
              </Link>
              <p className="pb-7 pl-[calc(8.333%+1rem)] text-sm text-muted">
                {brand.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
