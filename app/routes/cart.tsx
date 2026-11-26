import { Link } from "react-router";
import { X } from "lucide-react";

import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { EmptyState } from "~/components/ui/EmptyState";
import { Price } from "~/components/commerce/Price";
import { QuantitySelector } from "~/components/commerce/QuantitySelector";
import { useCart } from "~/hooks/useCart";

export function meta() {
  return [{ title: "Cart — AUREL" }];
}

export default function Cart() {
  const { lines, subtotal, totalQuantity, updateQuantity, remove, clear } =
    useCart();

  return (
    <section className="bg-canvas text-ink">
      <Container className="py-14 md:py-20">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <header className="mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="aurel-eyebrow mb-6">Cart</p>
            <h1 className="text-page max-w-[16ch]">Your selection.</h1>
          </div>
          <p className="text-muted md:col-span-4 md:col-start-9 md:text-right">
            {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
          </p>
        </header>

        <div className="mt-16">
          {lines.length === 0 ? (
            <EmptyState
              title="Your cart is empty."
              description="Add a component from the catalogue or assemble a system to begin."
              action={
                <ButtonLink to="/products">Browse products</ButtonLink>
              }
            />
          ) : (
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ul className="divide-y divide-line border-y border-line">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="grid gap-5 py-6 sm:grid-cols-12 sm:items-center"
                    >
                      <Link
                        to={`/products/${line.productHandle}`}
                        className="block h-32 w-24 overflow-hidden bg-surface sm:col-span-2"
                      >
                        {line.imageUrl ? (
                          <img
                            src={line.imageUrl}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </Link>
                      <div className="sm:col-span-5">
                        <Link
                          to={`/products/${line.productHandle}`}
                          className="font-display text-xl transition-colors hover:text-accent"
                        >
                          {line.title}
                        </Link>
                        <p className="mt-1 text-xs text-muted">
                          {line.variantTitle}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <QuantitySelector
                          value={line.quantity}
                          onChange={(quantity) =>
                            updateQuantity(line.id, quantity)
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <Price
                          amount={line.unitPrice.amount * line.quantity}
                          currencyCode={line.unitPrice.currencyCode}
                          className="font-medium"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        aria-label={`Remove ${line.title}`}
                        className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink sm:col-span-1"
                      >
                        <X size={16} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-6 text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Clear cart
                </button>
              </div>

              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="border border-line p-6">
                  <h2 className="font-display text-xl">Summary</h2>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-6 text-sm">
                    <span>Subtotal</span>
                    <Price
                      amount={subtotal.amount}
                      currencyCode={subtotal.currencyCode}
                      className="font-medium"
                    />
                  </div>
                  <p className="mt-3 text-xs text-muted">
                    Shipping and taxes are not calculated in this demonstration.
                  </p>
                  <ButtonLink to="/checkout" className="mt-8 w-full">
                    Proceed to checkout
                  </ButtonLink>
                </div>
              </aside>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
