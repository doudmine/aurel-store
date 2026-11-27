import { Link } from "react-router";

import type { Route } from "./+types/compare";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { MAX_COMPARISON_ITEMS } from "~/store/comparison";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { EmptyState } from "~/components/ui/EmptyState";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { ComparisonTable } from "~/components/commerce/ComparisonTable";
import { useComparison } from "~/hooks/useComparison";

export function meta() {
  return [{ title: "Compare — AUREL" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const catalogue = await productService.list({ first: 50 });
  return {
    products: catalogue.items,
    options: catalogue.items.map((product) => ({
      handle: product.handle,
      title: product.title,
      brand: product.brand,
    })),
  };
}

export default function Compare({ loaderData }: Route.ComponentProps) {
  const { handles, toggle, remove, clear } = useComparison();
  const selected = loaderData.products.filter((product) =>
    handles.includes(product.handle),
  );

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Compare" }]} />
        <header className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">Comparison</p>
            <h1 className="text-page max-w-[18ch]">Side by side.</h1>
          </div>
          <p className="max-w-[46ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
            Compare up to {MAX_COMPARISON_ITEMS} products using the sample
            specifications supplied for this catalogue. “Not supplied” means
            the data is absent, not that a product lacks the feature.
          </p>
        </header>

        <div className="mt-16">
          {selected.length === 0 ? (
            <EmptyState
              title="No products selected."
              description="Add products from a product page or from the list below."
              action={<ButtonLink to="/products">Browse products</ButtonLink>}
            />
          ) : (
            <>
              <ComparisonTable products={selected} onRemove={remove} />
              <button
                type="button"
                onClick={clear}
                className="mt-6 text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
              >
                Clear comparison
              </button>
            </>
          )}
        </div>

        <div className="mt-20 border-t border-line pt-10">
          <h2 className="aurel-eyebrow mb-6">Add products</h2>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {loaderData.options.map((option) => {
              const isSelected = handles.includes(option.handle);
              const isFull = handles.length >= MAX_COMPARISON_ITEMS;
              return (
                <li key={option.handle} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => toggle(option.handle)}
                    disabled={!isSelected && isFull}
                    aria-pressed={isSelected}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>
                      <span className="font-display">{option.title}</span>
                      <span className="ml-3 text-xs text-muted">
                        {option.brand}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs text-muted">
                      {isSelected ? "Remove" : "Add"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <Link
            to="/products"
            className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent"
          >
            View the full catalogue
          </Link>
        </div>
      </Container>
    </section>
  );
}
