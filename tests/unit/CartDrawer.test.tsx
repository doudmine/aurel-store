import { createRoutesStub } from "react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { CartDrawer } from "~/components/commerce/CartDrawer";
import { useCartStore } from "~/store/cart";
import { useUIStore } from "~/store/ui";

describe("CartDrawer", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.getState().clear();
    useUIStore.getState().setCartOpen(true);
  });

  it("shows cart lines, quantity and subtotal", () => {
    useCartStore.getState().add({
      productHandle: "speaker",
      variantId: "variant-1",
      title: "Reference Monitor One",
      variantTitle: "Titanium",
      imageUrl: null,
      unitPrice: { amount: 1299, currencyCode: "USD" },
      quantity: 1,
      available: true,
    });

    const Stub = createRoutesStub([
      { path: "/", Component: () => <CartDrawer /> },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByRole("dialog")).toHaveAccessibleName("Cart (1)");
    expect(screen.getByText("Reference Monitor One")).toBeInTheDocument();
    expect(screen.getAllByText("$1,299")).toHaveLength(2);
    expect(screen.getByText("Proceed to checkout")).toBeInTheDocument();
  });

  it("removes a line and shows the empty state", () => {
    useCartStore.getState().add({
      productHandle: "speaker",
      variantId: "variant-2",
      title: "Speaker",
      variantTitle: "Default",
      imageUrl: null,
      unitPrice: { amount: 100, currencyCode: "USD" },
      quantity: 1,
      available: true,
    });

    const Stub = createRoutesStub([
      { path: "/", Component: () => <CartDrawer /> },
    ]);
    render(<Stub initialEntries={["/"]} />);

    fireEvent.click(screen.getByRole("button", { name: "Remove Speaker" }));
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });
});
