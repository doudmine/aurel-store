import { Link } from "react-router";
import { formatMoney, type CartLine } from "@shopify/hydrogen";

import { Container } from "~/components/ui/Container";
import { Breadcrumbs } from "~/components/ui/Breadcrumbs";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { EmptyState } from "~/components/ui/EmptyState";
import { useCart, useCartForm } from "~/lib/cart";

export function meta() {
  return [{ title: "Cart — AUREL" }];
}

export default function Cart() {
  const lines = useCart((state) => state.data.lines.nodes);
  const totalQuantity = useCart((state) => state.data.totalQuantity ?? 0);
  const subtotal = useCart((state) => state.data.cost?.subtotalAmount);
  const checkoutUrl = useCart((state) => state.data.checkoutUrl);
  const totalsPending = useCart(
    (state) => state.pending.cost === true || state.revalidating === true,
  );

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
              action={<ButtonLink to="/products">Browse products</ButtonLink>}
            />
          ) : (
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <ul className="divide-y divide-line border-y border-line">
                  {lines.map((line) => (
                    <CartLineItem key={line.id} line={line} />
                  ))}
                </ul>
              </div>

              <aside className="lg:col-span-3 lg:col-start-10">
                <div className="border border-line p-6">
                  <h2 className="font-display text-xl">Summary</h2>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-6 text-sm">
                    <span>Subtotal</span>
                    {subtotal ? (
                      <span className={totalsPending ? "font-medium opacity-40" : "font-medium"}>
                        {formatMoney(subtotal, { locale: "en-US" }).toString()}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-xs text-muted">
                    Shipping and taxes are calculated at Shopify checkout.
                  </p>
                  {checkoutUrl ? (
                    <a
                      href={checkoutUrl}
                      className="mt-8 inline-flex h-11 w-full items-center justify-center bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
                    >
                      Proceed to checkout
                    </a>
                  ) : (
                    <p className="mt-8 text-xs text-muted">
                      Checkout will be available once the cart is confirmed.
                    </p>
                  )}
                </div>
              </aside>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function CartLineItem({ line }: { line: CartLine }) {
  const { formProps, register } = useCartForm();
  const isPending = useCart((state) => state.pending.lines.has(line.id));
  const errors = useCart((state) => state.errors.lines.get(line.id));
  const title = line.merchandise?.product?.title ?? "Product";
  const messages = errors?.userErrors.map((error) => error.message) ?? [];

  return (
    <li
      aria-busy={isPending || undefined}
      className={isPending ? "opacity-40" : undefined}
    >
      <div className="grid gap-5 py-6 sm:grid-cols-12 sm:items-center">
        <Link
          to={`/products/${line.merchandise?.product?.handle ?? ""}`}
          className="block h-32 w-24 overflow-hidden bg-surface sm:col-span-2"
        >
          {line.merchandise?.image?.url ? (
            <img src={line.merchandise.image.url} alt="" className="h-full w-full object-cover" />
          ) : null}
        </Link>
        <div className="sm:col-span-4">
          <Link
            to={`/products/${line.merchandise?.product?.handle ?? ""}`}
            className="font-display text-xl transition-colors hover:text-accent"
          >
            {title}
          </Link>
          <p className="mt-1 text-xs text-muted">{line.merchandise?.title}</p>
        </div>
        <form {...formProps()} className="flex flex-wrap items-center gap-3 sm:col-span-3">
          <button {...register("set")} className="sr-only" type="submit" />
          <input type="hidden" {...register("lineId", { value: line.id })} />
          <button
            type="submit"
            {...register("decrease")}
            aria-label={`Decrease quantity: ${title}`}
            className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:text-ink"
          >
            −
          </button>
          <input
            {...register("quantity", { value: line.quantity, interactive: true })}
            aria-label={`Quantity: ${title}`}
            className="h-10 w-12 border border-line bg-transparent text-center text-sm tabular-nums focus:outline-none"
          />
          <button
            type="submit"
            {...register("increase")}
            aria-label={`Increase quantity: ${title}`}
            className="grid h-10 w-10 place-items-center border border-line text-muted transition-colors hover:text-ink"
          >
            +
          </button>
        </form>
        <div className="sm:col-span-2">
          {line.cost?.totalAmount
            ? formatMoney(line.cost.totalAmount, { locale: "en-US" }).toString()
            : null}
        </div>
        <RemoveLine lineId={line.id} title={title} />
      </div>
      {messages.length > 0 ? (
        <p role="alert" className="pb-4 text-xs text-accent">
          {messages.join(" ")}
        </p>
      ) : null}
    </li>
  );
}

function RemoveLine({ lineId, title }: { lineId: string; title: string }) {
  const { formProps, register } = useCartForm();
  return (
    <form {...formProps()} className="sm:col-span-1">
      <input type="hidden" {...register("lineId", { value: lineId })} />
      <button
        type="submit"
        {...register("remove")}
        aria-label={`Remove ${title}`}
        className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
      >
        ×
      </button>
    </form>
  );
}
