import { Form, Link } from "react-router";

import type { Route } from "./+types/search";
import { productService } from "~/commerce/services/products.server";
import { searchService } from "~/commerce/services/search.server";
import { Container } from "~/components/ui/Container";
import { Button } from "~/components/ui/Button";
import { EmptyState } from "~/components/ui/EmptyState";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { toProductCardData } from "~/lib/product-view";

export function meta() {
  return [{ title: "Search — AUREL" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!query) return { query, products: [] };

  const suggestions = await searchService.query(query, 12);
  const matches = await productService.getManyByHandles(
    suggestions.map((result) => result.handle),
  );

  return {
    query,
    products: matches.map(toProductCardData),
  };
}

export default function Search({ loaderData }: Route.ComponentProps) {
  const { query, products } = loaderData;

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
