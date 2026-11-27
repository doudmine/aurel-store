import { Link } from "react-router";
import { formatMoney, type CartLine } from "@shopify/hydrogen";

import { Drawer } from "~/components/ui/Drawer";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { EmptyState } from "~/components/ui/EmptyState";
import { useCart, useCartForm } from "~/lib/cart";
import { useUIStore } from "~/store/ui";

export function CartDrawer() {
  const open = useUIStore((state) => state.cartOpen);
  const setOpen = useUIStore((state) => state.setCartOpen);
  const lines = useCart((state) => state.data.lines.nodes);
  const totalQuantity = useCart((state) => state.data.totalQuantity ?? 0);
  const subtotal = useCart((state) => state.data.cost?.subtotalAmount);
  const totalsPending = useCart(
    (state) => state.pending.cost === true || state.revalidating === true,
  );

  return (
    <Drawer open={open} onClose={() => setOpen(false)} title={`Cart (${totalQuantity})`}>
      {lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty."
          description="Explore the catalogue and add a component to begin."
          action={
            <ButtonLink to="/products" onClick={() => setOpen(false)}>
              Browse products
            </ButtonLink>
          }
        />
      ) : (
        <div className="flex min-h-full flex-col">
          <ul className="flex flex-col divide-y divide-line">
            {lines.map((line) => (
              <CartLineItem key={line.id} line={line} />
            ))}
          </ul>

          <div className="mt-auto border-t border-line pt-6">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              {subtotal ? (
                <span className={totalsPending ? "font-medium opacity-40" : "font-medium"}>
                  {formatMoney(subtotal, { locale: "en-US" }).toString()}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-xs text-muted">
              Shipping and taxes are calculated at Shopify checkout.
            </p>
            <CheckoutLink />
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="mt-4 block text-center text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
            >
              View full cart
            </Link>
          </div>
        </div>
      )}
    </Drawer>
  );
}

function CheckoutLink() {
  const checkoutUrl = useCart((state) => state.data.checkoutUrl);
  if (!checkoutUrl) {
    return (
      <p className="mt-6 text-xs text-muted">
        Checkout will be available once your cart has been confirmed.
      </p>
    );
  }
  return (
    <a
      href={checkoutUrl}
      className="mt-6 inline-flex h-11 w-full items-center justify-center bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
    >
      Proceed to checkout
    </a>
  );
}

function CartLineItem({ line }: { line: CartLine }) {
  const { formProps, register } = useCartForm();
  const isPending = useCart((state) => state.pending.lines.has(line.id));
  const errors = useCart((state) => state.errors.lines.get(line.id));
  const title = line.merchandise?.product?.title ?? "Product";
  const messages = errors?.userErrors.map((error) => error.message) ?? [];

  return (
    <li className={isPending ? "opacity-40" : undefined} aria-busy={isPending || undefined}>
      <div className="flex gap-4 py-5">
        <div className="h-24 w-20 shrink-0 overflow-hidden bg-surface">
          {line.merchandise?.image?.url ? (
            <img src={line.merchandise.image.url} alt="" className="h-full w-full object-cover" />
          ) : null}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-base">
                <Link to={`/products/${line.merchandise?.product?.handle ?? ""}`}>
                  {title}
                </Link>
              </p>
              <p className="text-xs text-muted">{line.merchandise?.title}</p>
            </div>
          </div>
          <form {...formProps()} className="flex flex-wrap items-center justify-between gap-3">
            <button {...register("set")} className="sr-only" type="submit" />
            <input type="hidden" {...register("lineId", { value: line.id })} />
            <div className="inline-flex h-10 items-center border border-line">
              <button
                type="submit"
                {...register("decrease")}
                aria-label={`Decrease quantity: ${title}`}
                className="grid h-full w-10 place-items-center text-muted transition-colors hover:text-ink"
              >
                −
              </button>
              <input
                {...register("quantity", { value: line.quantity, interactive: true })}
                aria-label={`Quantity: ${title}`}
                className="w-10 bg-transparent text-center text-sm tabular-nums focus:outline-none"
              />
              <button
                type="submit"
                {...register("increase")}
                aria-label={`Increase quantity: ${title}`}
                className="grid h-full w-10 place-items-center text-muted transition-colors hover:text-ink"
              >
                +
              </button>
            </div>
            <span className="text-sm font-medium">
              {line.cost?.totalAmount
                ? formatMoney(line.cost.totalAmount, { locale: "en-US" }).toString()
                : null}
            </span>
            <button
              type="submit"
              {...register("remove")}
              className="text-xs text-muted underline underline-offset-4 transition-colors hover:text-ink"
            >
              Remove
            </button>
          </form>
          {messages.length > 0 ? (
            <p role="alert" className="text-xs text-accent">
              {messages.join(" ")}
            </p>
          ) : null}
        </div>
      </div>
    </li>
  );
}
