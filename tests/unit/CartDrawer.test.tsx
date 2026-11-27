import type { ComponentProps } from "react";
import { EMPTY_CART_DATA, type CartData } from "@shopify/hydrogen";
import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { CartDrawer } from "~/components/commerce/CartDrawer";
import { CartProvider } from "~/lib/cart";
import { useUIStore } from "~/store/ui";

const money = { amount: "199.99", currencyCode: "USD" };

const cartWithLine: CartData = {
  ...EMPTY_CART_DATA,
  id: "gid://shopify/Cart/1",
  checkoutUrl: "https://shop.example.com/checkout",
  totalQuantity: 1,
  cost: {
    subtotalAmount: money,
    totalAmount: money,
    checkoutChargeAmount: money,
  },
  lines: {
    nodes: [
      {
        id: "gid://shopify/CartLine/1",
        quantity: 1,
        cost: {
          totalAmount: money,
          subtotalAmount: money,
          amountPerQuantity: money,
          compareAtAmountPerQuantity: null,
        },
        merchandise: {
          id: "gid://shopify/ProductVariant/1",
          title: "Titanium",
          product: { title: "Reference Monitor One", handle: "reference-monitor-one" },
        },
      },
    ],
  },
};

function renderDrawer(cart: CartData) {
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => (
        <CartProvider
          initialData={
            { cart } as ComponentProps<typeof CartProvider>["initialData"]
          }
        >
          <CartDrawer />
        </CartProvider>
      ),
    },
  ]);
  return render(<Stub initialEntries={["/"]} />);
}

describe("CartDrawer (Hydrogen cart)", () => {
  beforeEach(() => {
    useUIStore.getState().setCartOpen(true);
  });

  it("shows Shopify cart lines, subtotal and checkout link", () => {
    renderDrawer(cartWithLine);

    expect(screen.getByRole("dialog")).toHaveAccessibleName("Cart (1)");
    expect(screen.getByText("Reference Monitor One")).toBeInTheDocument();
    expect(screen.getAllByText("$199.99").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Proceed to checkout" })).toHaveAttribute(
      "href",
      "https://shop.example.com/checkout",
    );
  });

  it("shows an empty state without a cart", () => {
    renderDrawer(EMPTY_CART_DATA);
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });
});
