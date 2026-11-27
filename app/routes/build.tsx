import { useRef, useState } from "react";

import type { Route } from "./+types/build";
import { servicesFor } from "~/lib/commerce.server";
import { storefrontContext } from "~/lib/context";
import { useCartForm } from "~/lib/cart";
import {
  evaluateSystem,
  SYSTEM_SLOTS,
  type SystemSlot,
} from "~/commerce/adapters/local/compatibility";
import type { Product } from "~/commerce/models/product";
import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { Button } from "~/components/ui/Button";
import { Price } from "~/components/commerce/Price";

export function meta() {
  return [{ title: "System builder — AUREL" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const { products: productService } = servicesFor(context.get(storefrontContext));
  const catalogue = await productService.list({ first: 50 });
  return {
    products: catalogue.items,
    options: SYSTEM_SLOTS.map((slot) => ({
      id: slot.id,
      label: slot.label,
      products: catalogue.items
        .filter((product) => product.category === slot.category)
        .map((product) => ({ handle: product.handle, title: product.title })),
    })),
  };
}

const STATUS_STYLES = {
  compatible: "border-accent text-accent",
  caution: "border-line text-ink",
  unknown: "border-line text-muted",
} as const;

const STATUS_LABELS = {
  compatible: "Compatible",
  caution: "Check carefully",
  unknown: "Unknown",
} as const;

export default function Build({ loaderData }: Route.ComponentProps) {
  const [selections, setSelections] = useState<
    Partial<Record<SystemSlot, string>>
  >({});
  const [added, setAdded] = useState(0);
  const formRefs = useRef<Array<HTMLFormElement | null>>([]);
  const { formProps, register } = useCartForm();

  const byHandle = new Map<string, Product>(
    loaderData.products.map((product) => [product.handle, product]),
  );
  const selectedProducts = Object.values(selections)
    .map((handle) => (handle ? byHandle.get(handle) : undefined))
    .filter((product): product is Product => Boolean(product));

  const checks = evaluateSystem(
    Object.fromEntries(
      Object.entries(selections).map(([slot, handle]) => [
        slot,
        handle ? byHandle.get(handle) : undefined,
      ]),
    ) as Partial<Record<SystemSlot, Product>>,
  );

  const totalAmount = selectedProducts.reduce((total, product) => {
    const variant = product.variants.find((item) => item.available);
    return total + (variant?.price.amount ?? 0);
  }, 0);
  const currencyCode =
    selectedProducts.find((product) =>
      product.variants.some((item) => item.available),
    )?.variants.find((item) => item.available)?.price.currencyCode ?? "USD";

  const setSlot = (slot: SystemSlot, handle: string) => {
    setSelections((current) => ({ ...current, [slot]: handle || undefined }));
    setAdded(0);
  };

  const addSystem = () => {
    formRefs.current.forEach((form) => form?.requestSubmit());
    setAdded(selectedProducts.length);
  };

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Build" }]} />
        <header className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">System builder</p>
            <h1 className="text-page max-w-[16ch]">Assemble a system.</h1>
          </div>
          <p className="max-w-[46ch] text-muted md:col-span-4 md:col-start-9 md:self-end">
            Choose a component for each role. Guidance is drawn only from the
            illustrative sample specifications; where a value is missing, the
            result is shown as unknown.
          </p>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="flex flex-col gap-8">
              {loaderData.options.map((slot, index) => {
                const product = selections[slot.id]
                  ? byHandle.get(selections[slot.id] as string)
                  : undefined;

                return (
                  <li key={slot.id} className="border-t border-line pt-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-2xl">
                        {String(index + 1).padStart(2, "0")} · {slot.label}
                      </h2>
                      {product ? (
                        <button
                          type="button"
                          onClick={() => setSlot(slot.id, "")}
                          className="text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
                        >
                          Remove
                        </button>
                      ) : null}
                    </div>

                    <label className="mt-5 block">
                      <span className="sr-only">Choose {slot.label}</span>
                      <select
                        value={selections[slot.id] ?? ""}
                        onChange={(event) => setSlot(slot.id, event.target.value)}
                        className="h-12 w-full border border-line bg-transparent px-4 text-sm focus:border-accent focus:outline-none"
                      >
                        <option value="">— No selection —</option>
                        {slot.products.map((option) => (
                          <option key={option.handle} value={option.handle}>
                            {option.title}
                          </option>
                        ))}
                      </select>
                    </label>

                    {product ? (
                      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-12">
                        <div className="sm:col-span-5">
                          <p className="text-muted">
                            {product.brand}
                          </p>
                          <p className="mt-1 font-medium">{product.title}</p>
                        </div>
                        <dl className="sm:col-span-6 sm:col-start-7">
                          {Object.entries(product.specs ?? {}).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between gap-4 border-b border-line py-1.5 text-xs"
                            >
                              <dt className="text-muted">{key.replace(/([A-Z])/g, " $1")}</dt>
                              <dd>
                                {Array.isArray(value)
                                  ? value.join(", ")
                                  : String(value)}
                              </dd>
                            </div>
                          ))}
                          {!product.specs ? (
                            <dd className="text-xs text-muted">
                              No sample specifications supplied.
                            </dd>
                          ) : null}
                        </dl>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="border border-line p-6 lg:sticky lg:top-24">
              <h2 className="font-display text-xl">System summary</h2>
              <p className="mt-2 text-xs text-muted">
                {selectedProducts.length} of {SYSTEM_SLOTS.length} roles filled
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-6 text-sm">
                <span>Estimated total</span>
                <Price
                  amount={Math.round(totalAmount * 100) / 100}
                  currencyCode={currencyCode}
                  className="font-medium"
                />
              </div>

              <div className="mt-8">
                <h3 className="aurel-eyebrow mb-4">Compatibility</h3>
                {checks.length === 0 ? (
                  <p className="text-xs text-muted">
                    Select a loudspeaker and amplifier to see guidance.
                  </p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {checks.map((check) => (
                      <li
                        key={check.id}
                        className={`border-l-2 pl-3 text-xs ${STATUS_STYLES[check.status]}`}
                      >
                        <p className="font-medium">
                          {check.label} — {STATUS_LABELS[check.status]}
                        </p>
                        <p className="mt-1 text-muted">{check.detail}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Button
                onClick={addSystem}
                disabled={selectedProducts.length === 0}
                className="mt-8 w-full"
              >
                Add system to cart
              </Button>
              {added > 0 ? (
                <p role="status" className="mt-4 text-xs text-accent">
                  {added} {added === 1 ? "product" : "products"} added to your cart.
                </p>
              ) : null}
              <p className="mt-5 text-xs text-muted">
                Rules are documented in the sample data layer. This is not a
                guarantee of real-world compatibility.
              </p>
            </div>
          </aside>
        </div>

        <div className="hidden" aria-hidden="true">
          {selectedProducts.map((product, index) => {
            const variant = product.variants.find((item) => item.available);
            if (!variant) return null;
            return (
              <form
                key={product.id}
                ref={(element) => {
                  formRefs.current[index] = element;
                }}
                {...formProps()}
              >
                <input type="hidden" {...register("merchandiseId", { value: variant.id })} />
                <input type="hidden" {...register("quantity", { value: 1 })} />
                <button type="submit" {...register("add")} />
              </form>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
