import { Link } from "react-router";
import { X } from "lucide-react";

import type { Route } from "./+types/wishlist";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { EmptyState } from "~/components/ui/EmptyState";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { ProductCard } from "~/components/commerce/ProductCard";
import { useWishlist } from "~/hooks/useWishlist";
import { toProductCardData } from "~/lib/product-view";

export function meta() {
  return [{ title: "Wishlist — AUREL" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const catalogue = await productService.list({ first: 50 });
  return { products: catalogue.items.map(toProductCardData) };
}

export default function Wishlist({ loaderData }: Route.ComponentProps) {
  const { handles, remove } = useWishlist();
  const saved = loaderData.products.filter((product) =>
    handles.includes(product.handle),
  );

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs
          items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]}
        />
        <header className="mt-12">
          <p className="aurel-eyebrow mb-6">Wishlist</p>
          <h1 className="text-page max-w-[16ch]">Saved for later.</h1>
        </header>

        <div className="mt-16">
          {saved.length === 0 ? (
            <EmptyState
              title="Nothing saved yet."
              description="Use ‘Save to wishlist’ on a product page to keep it here."
              action={<ButtonLink to="/products">Browse products</ButtonLink>}
            />
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {saved.map((product) => (
                <div key={product.handle} className="flex flex-col gap-3">
                  <ProductCard product={product} />
                  <button
                    type="button"
                    onClick={() => remove(product.handle)}
                    className="flex w-fit items-center gap-2 text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    <X size={13} aria-hidden="true" />
                    Remove from wishlist
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {saved.length > 0 ? (
          <Link
            to="/products"
            className="mt-14 inline-block border-b border-accent pb-1 text-sm text-accent"
          >
            Continue browsing
          </Link>
        ) : null}
      </Container>
    </section>
  );
}
