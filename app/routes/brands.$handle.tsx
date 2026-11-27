import { isRouteErrorResponse, Link } from "react-router";

import type { Route } from "./+types/brands.$handle";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { toProductCardData } from "~/lib/product-view";

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: loaderData ? `${loaderData.brand.name} — AUREL` : "Brand — AUREL",
    },
  ];
}

export async function loader({ params, context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const catalogue = await productService.list({ first: 50 });
  const match = catalogue.items.find((item) => item.brandHandle === params.handle);
  if (!match) throw new Response("Brand not found", { status: 404 });

  const products = await productService.list({
    first: 50,
    brand: params.handle,
  });

  return {
    brand: {
      name: match.brand,
      description: `Products by ${match.brand} in the current catalogue.`,
    },
    products: products.items.map(toProductCardData),
  };
}

export default function BrandDetail({ loaderData }: Route.ComponentProps) {
  const { brand, products } = loaderData;

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Brands", to: "/brands" },
            { label: brand.name },
          ]}
        />
        <header className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">Brand</p>
            <h1 className="text-page">{brand.name}</h1>
          </div>
          <p className="max-w-[46ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
            {brand.description}
          </p>
        </header>
        <div className="mt-16">
          <ProductGrid products={products} />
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
        {status === 404 ? "Brand not found." : "Something went wrong."}
      </h1>
      <Link to="/brands" className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent">
        All brands
      </Link>
    </Container>
  );
}
