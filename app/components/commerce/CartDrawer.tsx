import { Link } from "react-router";
import { X } from "lucide-react";

import { Drawer } from "~/components/ui/Drawer";
import { ButtonLink } from "~/components/ui/ButtonLink";
import { EmptyState } from "~/components/ui/EmptyState";
import { Price } from "~/components/commerce/Price";
import { QuantitySelector } from "~/components/commerce/QuantitySelector";
import { useCart } from "~/hooks/useCart";
import { useUIStore } from "~/store/ui";

export function CartDrawer() {
  const open = useUIStore((state) => state.cartOpen);
  const setOpen = useUIStore((state) => state.setCartOpen);
  const { lines, subtotal, totalQuantity, updateQuantity, remove } = useCart();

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
              <li key={line.id} className="flex gap-4 py-5">
                <div className="h-24 w-20 shrink-0 overflow-hidden bg-surface">
                  {line.imageUrl ? (
                    <img
                      src={line.imageUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-base">
                        {line.title}
                      </p>
                      <p className="text-xs text-muted">{line.variantTitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(line.id)}
                      aria-label={`Remove ${line.title}`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <QuantitySelector
                      value={line.quantity}
                      onChange={(quantity) => updateQuantity(line.id, quantity)}
                    />
                    <Price
                      amount={line.unitPrice.amount * line.quantity}
                      currencyCode={line.unitPrice.currencyCode}
                      className="text-sm font-medium"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-line pt-6">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <Price
                amount={subtotal.amount}
                currencyCode={subtotal.currencyCode}
                className="font-medium"
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Shipping calculated at checkout. This is a demonstration store.
            </p>
            <ButtonLink
              to="/checkout"
              onClick={() => setOpen(false)}
              className="mt-6 w-full"
            >
              Proceed to checkout
            </ButtonLink>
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
