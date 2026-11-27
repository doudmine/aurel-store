import { isRouteErrorResponse, Link } from "react-router";

import type { Route } from "./+types/collections.$handle";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { toProductCardData } from "~/lib/product-view";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: loaderData
        ? `${loaderData.collection.title} — AUREL`
        : "Collection — AUREL",
    },
  ];
}

export async function loader({ params, context }: Route.LoaderArgs) {
  const { collections: collectionService } =
    servicesFor(context.get(storefrontContext));
  const collection = await collectionService.getByHandle(params.handle);
  if (!collection) throw new Response("Collection not found", { status: 404 });

  const products = await collectionService.getProducts(params.handle, {
    first: 50,
  });

  return {
    collection: {
      title: collection.title,
      description: collection.description,
      productCount: collection.productCount,
    },
    products: products.items.map(toProductCardData),
  };
}

export default function CollectionDetail({ loaderData }: Route.ComponentProps) {
  const { collection, products } = loaderData;

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Collections", to: "/collections" },
            { label: collection.title },
          ]}
        />
        <header className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">Collection</p>
            <h1 className="text-page">{collection.title}</h1>
          </div>
          <p className="max-w-[46ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
            {collection.description}
          </p>
        </header>
        <div className="mt-16">
          <ProductGrid
            products={products}
            emptyTitle="Nothing in this collection yet."
            emptyDescription="Browse the full catalogue to find another component."
            emptyAction={
              <Link to="/products" className="border-b border-accent pb-1 text-sm text-accent">
                View all products
              </Link>
            }
          />
        </div>
      </Container>
    </section>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <Container className="py-32">
      <h1 className="text-page max-w-[18ch]">
        {status === 404 ? "Collection not found." : "Something went wrong."}
      </h1>
      <Link to="/collections" className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent">
        All collections
      </Link>
    </Container>
  );
}
