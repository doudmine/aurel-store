import { Form, Link } from "react-router";

import type { Route } from "./+types/search";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Button } from "~/components/ui/Button";
import { EmptyState } from "~/components/ui/EmptyState";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { toProductCardData } from "~/lib/product-view";

export function meta() {
  return [{ title: "Search — AUREL" }];
}

export async function loader({ request, context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!query) return { query, products: [] };

  try {
    // One catalog query is safer than one request per predictive suggestion.
    const matches = await productService.list({ first: 50, search: query });
    return {
      query,
      products: matches.items.map(toProductCardData),
    };
  } catch (error) {
    console.error("Search failed", error);
    return { query, products: [], failed: true };
  }
}

export default function Search({ loaderData }: Route.ComponentProps) {
  const { query, products, failed } = loaderData;

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <p className="aurel-eyebrow mb-6">Search</p>
        <h1 className="text-page max-w-[18ch]">Find your next component.</h1>

        <Form method="get" className="mt-12 flex max-w-2xl items-end gap-4 border-b border-line pb-3 focus-within:border-accent">
          <label htmlFor="search-q" className="sr-only">
            Search term
          </label>
          <input
            id="search-q"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Try ‘turntable’ or ‘headphones’"
            className="h-12 flex-1 bg-transparent text-sm placeholder:text-muted focus:outline-none"
          />
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </Form>

        {failed ? (
          <p role="alert" className="mt-8 text-sm text-accent">
            The catalogue is temporarily unavailable. Please try again.
          </p>
        ) : null}

        <div className="mt-14">
          {query ? (
            products.length > 0 ? (
              <>
                <p className="mb-8 text-sm text-muted">
                  {products.length} results for “{query}”
                </p>
                <ProductGrid products={products} />
              </>
            ) : (
              <EmptyState
                title={`No results for “${query}”.`}
                description="Try a broader term, or browse the catalogue by category."
                action={
                  <Link to="/products" className="border-b border-accent pb-1 text-sm text-accent">
                    Browse all products
                  </Link>
                }
              />
            )
          ) : (
            <EmptyState
              title="Start with a word."
              description="Search by product name, brand or category."
            />
          )}
        </div>
      </Container>
    </section>
  );
}
