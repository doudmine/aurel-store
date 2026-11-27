import { useState } from "react";
import { Link, isRouteErrorResponse } from "react-router";

import type { Route } from "./+types/products.$handle";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { useCartForm } from "~/lib/cart";
import { useUIStore } from "~/store/ui";
import type { AudioSpecs, Product } from "~/commerce/models/product";
import { ProductGallery } from "~/components/commerce/ProductGallery";
import { VariantSelector } from "~/components/commerce/VariantSelector";
import { QuantitySelector } from "~/components/commerce/QuantitySelector";
import { ProductGrid } from "~/components/commerce/ProductGrid";
import { Price } from "~/components/commerce/Price";
import { Badge } from "~/components/ui/Badge";
import { Button } from "~/components/ui/Button";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { Container } from "~/components/ui/Container";
import { SectionHeading } from "~/components/ui/SectionHeading";
import { Reveal } from "~/components/motion/Reveal";
import { toProductCardData } from "~/lib/product-view";
import { useComparison } from "~/hooks/useComparison";
import { useWishlist } from "~/hooks/useWishlist";

const SPEC_LABELS: Record<keyof AudioSpecs, string> = {
  frequencyResponse: "Frequency response",
  impedance: "Impedance",
  sensitivity: "Sensitivity",
  powerHandling: "Power handling",
  connectivity: "Connectivity",
  dimensions: "Dimensions",
  weight: "Weight",
  formats: "Supported formats",
  hasPhonoInput: "Phono input",
  supportedImpedance: "Supported impedance",
};

function featuresFromHtml(html: string | null): string[] {
  if (!html) return [];
  return Array.from(html.matchAll(/<li[^>]*>(.*?)<\/li>/g)).map((match) =>
    match[1].replace(/<[^>]*>/g, "").trim(),
  );
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: loaderData
        ? `${loaderData.product.title} — AUREL`
        : "Product — AUREL",
    },
  ];
}

export async function loader({ params, context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const product = await productService.getByHandle(params.handle);
  if (!product) {
    throw new Response("Product not found", { status: 404 });
  }

  const related = await productService.getRelated(params.handle, 4);

  return {
    product,
    brand: product.brand,
    features: featuresFromHtml(product.descriptionHtml),
    related: related.map(toProductCardData),
  };
}

export default function ProductDetail({ loaderData }: Route.ComponentProps) {
  const { product, brand, features, related } = loaderData;
  const initialSelection = Object.fromEntries(
    product.options.map((option) => [option.name, option.values[0]]),
  );
  const [selected, setSelected] = useState<Record<string, string>>(
    initialSelection,
  );
  const [quantity, setQuantity] = useState(1);
  const comparison = useComparison();
  const wishlist = useWishlist();
  const { formProps, register } = useCartForm();
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  const matchingVariant =
    product.variants.find((variant) =>
      Object.entries(selected).every(
        ([name, value]) => variant.options[name] === value,
      ),
    ) ?? product.variants.find((variant) => variant.available);

  const selectOption = (name: string, value: string) => {
    setSelected((current) => ({ ...current, [name]: value }));
  };

  const specEntries = product.specs
    ? (Object.entries(product.specs) as Array<[keyof AudioSpecs, unknown]>)
    : [];

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-12 md:py-16">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Catalogue", to: "/products" },
            { label: product.title },
          ]}
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="self-start lg:col-span-6 lg:sticky lg:top-24">
            <ProductGallery images={product.images} title={product.title} />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="aurel-eyebrow mb-4">{brand}</p>
            <h1 className="text-product font-medium">{product.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Price
                amount={product.price.min.amount}
                currencyCode={product.price.min.currencyCode}
                className="text-xl"
              />
              <Badge variant={product.available ? "outline" : "neutral"}>
                {product.available ? "Available" : "Sold out"}
              </Badge>
            </div>

            <p className="mt-8 max-w-[52ch] text-muted">{product.description}</p>

            <div className="mt-10">
              <VariantSelector
                options={product.options}
                variants={product.variants}
                selected={selected}
                onChange={selectOption}
              />
            </div>

            <form
              {...formProps({ beforeSubmit: () => setCartOpen(true) })}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <input
                type="hidden"
                {...register("merchandiseId", { value: matchingVariant?.id ?? "" })}
              />
              <input
                type="hidden"
                {...register("quantity", { value: quantity })}
              />
              <Button
                {...register("add")}
                disabled={!product.available || !matchingVariant?.available}
                size="lg"
              >
                Add to cart
              </Button>
            </form>

            <p className="mt-3 text-xs text-muted">
              Your cart is managed by Shopify. Opening the drawer shows the
              live cart.
            </p>

            <div className="mt-5 flex flex-wrap gap-6">
              <button
                type="button"
                onClick={() => wishlist.toggle(product.handle)}
                aria-pressed={wishlist.has(product.handle)}
                className="border-b border-line pb-1 text-xs text-muted transition-colors hover:text-accent aria-pressed:text-accent"
              >
                {wishlist.has(product.handle)
                  ? "Saved to wishlist"
                  : "Save to wishlist"}
              </button>
              <button
                type="button"
                onClick={() => comparison.toggle(product.handle)}
                aria-pressed={comparison.has(product.handle)}
                className="border-b border-line pb-1 text-xs text-muted transition-colors hover:text-accent aria-pressed:text-accent"
              >
                {comparison.has(product.handle)
                  ? "Remove from comparison"
                  : "Add to comparison"}
              </button>
            </div>

            {features.length > 0 ? (
              <div className="mt-12 border-t border-line pt-8">
                <h2 className="aurel-eyebrow mb-5">Features</h2>
                <ul className="flex flex-col gap-3 text-sm text-muted">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Container>

      <section className="border-y border-line bg-surface text-ink">
        <Container className="py-20">
          <Reveal className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionHeading eyebrow="Technical" title="Specifications." />
            </div>
            <div className="md:col-span-7 md:col-start-6">
              {specEntries.length > 0 ? (
                <>
                  <p className="mb-8 max-w-[52ch] text-xs text-muted">
                    Specifications are read from Shopify metafields supplied
                    for this catalogue. Missing values are never inferred.
                  </p>
                  <dl className="divide-y divide-line border-y border-line">
                    {specEntries.map(([key, value]) => (
                      <div
                        key={key}
                        className="grid gap-2 py-4 text-sm sm:grid-cols-12"
                      >
                        <dt className="text-muted sm:col-span-5">
                          {SPEC_LABELS[key]}
                        </dt>
                        <dd className="sm:col-span-7">
                          {Array.isArray(value)
                            ? value.join(", ")
                            : String(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <p className="max-w-[52ch] text-muted">
                  No technical specifications were supplied for this sample
                  catalogue record.
                </p>
              )}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-canvas text-ink">
        <Container className="py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Insured delivery",
                body: "Every order is packed for transport and shipped with insurance. Complimentary above £500.",
              },
              {
                title: "Two-year warranty",
                body: "Sample terms for this demonstration: two years covering manufacturing defects.",
              },
              {
                title: "Listening support",
                body: "Questions about pairing or setup are answered before and after purchase.",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-line pt-6">
                <h2 className="font-display text-xl">{item.title}</h2>
                <p className="mt-4 text-sm text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section data-theme="dark" className="bg-dark text-ink">
          <Container className="py-20 md:py-28">
            <div className="mb-12">
              <SectionHeading eyebrow="Also considered" title="Related components." />
            </div>
            <ProductGrid products={related} />
          </Container>
        </section>
      ) : null}
    </section>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <Container className="py-32">
      <p className="aurel-eyebrow mb-6">AUREL</p>
      <h1 className="text-page max-w-[18ch]">
        {status === 404 ? "Product not found." : "Something went wrong."}
      </h1>
      <Link
        to="/products"
        className="mt-10 inline-block border-b border-accent pb-1 text-sm text-accent"
      >
        Back to the catalogue
      </Link>
    </Container>
  );
}
