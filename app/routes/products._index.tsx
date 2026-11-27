import { Form, Link, useSearchParams } from "react-router";

import type { Route } from "./+types/products._index";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { Container } from "~/components/ui/Container";
import { Button } from "~/components/ui/Button";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { toProductCardData } from "~/lib/product-view";
import type { CategoryId, ProductSortKey } from "~/commerce/models/product";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
  { value: "title", label: "Title" },
];

export function meta() {
  return [{ title: "Catalogue — AUREL" }];
}

export async function loader({ request, context }: Route.LoaderArgs) {
  const { products: productService, collections: collectionService } =
    servicesFor(context.get(storefrontContext));
  const url = new URL(request.url);
  const category = url.searchParams.get("category") as CategoryId | null;
  const brand = url.searchParams.get("brand") ?? undefined;
  const sort = url.searchParams.get("sort") as ProductSortKey | null;
  const search = url.searchParams.get("q") ?? undefined;

  const [result, catalogue, realCollections] = await Promise.all([
    productService.list({
      first: 50,
      category: category ?? undefined,
      brand,
      sortKey: sort ?? "featured",
      search,
    }),
    productService.list({ first: 50 }),
    collectionService.list(),
  ]);

  const brands = Array.from(
    new Map(
      catalogue.items.map((product) => [product.brandHandle, {
        handle: product.brandHandle,
        name: product.brand,
      }]),
    ).values(),
  );

  return {
    total: result.items.length,
    products: result.items.map(toProductCardData),
    collections: realCollections.map((collection) => ({
      handle: collection.handle,
      title: collection.title,
    })),
    brands,
  };
}

export default function ProductsIndex({ loaderData }: Route.ComponentProps) {
  const { products, total, collections, brands: allBrands } = loaderData;
  const [searchParams] = useSearchParams();

  const activeCategory = searchParams.get("category") ?? "";
  const activeBrand = searchParams.get("brand") ?? "";
  const activeSort = searchParams.get("sort") ?? "featured";
  const activeQuery = searchParams.get("q") ?? "";

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs
          items={[{ label: "Home", to: "/" }, { label: "Catalogue" }]}
        />

        <header className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">Catalogue</p>
            <h1 className="text-page max-w-[16ch]">
              Every component, in one place.
            </h1>
          </div>
          <p className="max-w-[46ch] text-muted md:col-span-4 md:col-start-9">
            {total} {total === 1 ? "product" : "products"} from the connected
            Shopify catalogue. Prices and availability come from Shopify.
          </p>
        </header>

        <nav aria-label="Categories" className="mt-12 flex flex-wrap gap-2">
          <Link
            to="/products"
            className={`min-h-10 border px-4 py-2 text-xs transition-colors ${
              activeCategory === ""
                ? "border-accent bg-accent text-white"
                : "border-line text-muted hover:border-accent"
            }`}
          >
            All
          </Link>
          {collections.map((collection) => (
            <Link
              key={collection.handle}
              to={`/products?category=${collection.handle}`}
              className={`min-h-10 border px-4 py-2 text-xs transition-colors ${
                activeCategory === collection.handle
                  ? "border-accent bg-accent text-white"
                  : "border-line text-muted hover:border-accent"
              }`}
            >
              {collection.title}
            </Link>
          ))}
        </nav>

        <Form method="get" className="mt-8 grid gap-5 border-y border-line py-8 md:grid-cols-4">
          <input type="hidden" name="category" value={activeCategory} />
          <label className="flex flex-col gap-2">
            <span className="aurel-eyebrow">Search</span>
            <input
              type="search"
              name="q"
              defaultValue={activeQuery}
              placeholder="Model or keyword"
              className="h-12 border border-line bg-transparent px-4 text-sm focus:border-accent focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="aurel-eyebrow">Brand</span>
            <select
              name="brand"
              defaultValue={activeBrand}
              className="h-12 border border-line bg-transparent px-4 text-sm focus:border-accent focus:outline-none"
            >
              <option value="">All brands</option>
              {allBrands.map((item) => (
                <option key={item.handle} value={item.handle}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="aurel-eyebrow">Sort</span>
            <select
              name="sort"
              defaultValue={activeSort}
              className="h-12 border border-line bg-transparent px-4 text-sm focus:border-accent focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end">
            <Button type="submit" variant="secondary" className="w-full">
              Apply filters
            </Button>
          </div>
        </Form>

        <div className="mt-14">
          <ProductGrid
            products={products}
            emptyTitle="No matching components."
            emptyDescription="Clear a filter or search for another term to continue."
            emptyAction={
              <Link
                to="/products"
                className="border-b border-accent pb-1 text-sm font-medium text-accent"
              >
                Reset filters
              </Link>
            }
          />
        </div>
      </Container>
    </section>
  );
}
