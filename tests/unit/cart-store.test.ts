import { beforeEach, describe, expect, it } from "vitest";

import { createCartService } from "~/commerce/services/cart.client";
import type { CartLineInput } from "~/commerce/models/cart";
import { selectCart, useCartStore } from "~/store/cart";

const line: CartLineInput = {
  productHandle: "reference-monitor-one",
  variantId: "variant-1",
  title: "Reference Monitor One",
  variantTitle: "Matte Black",
  imageUrl: null,
  unitPrice: { amount: 1299, currencyCode: "USD" },
  quantity: 1,
  available: true,
};

describe("cart store", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.getState().clear();
  });

  it("adds a line and computes the subtotal", () => {
    const state = useCartStore.getState();
    state.add(line);

    const cart = selectCart(useCartStore.getState().lines);
    expect(cart.lines).toHaveLength(1);
    expect(cart.totalQuantity).toBe(1);
    expect(cart.subtotal).toEqual({ amount: 1299, currencyCode: "USD" });
  });

  it("merges repeated variants and clamps quantity", () => {
    const state = useCartStore.getState();
    state.add(line);
    state.add({ ...line, quantity: 2 });

    expect(selectCart(useCartStore.getState().lines).totalQuantity).toBe(3);

    state.updateQuantity("variant-1", 500);
    expect(selectCart(useCartStore.getState().lines).totalQuantity).toBe(99);
  });

  it("removes lines and clears the cart", () => {
    const state = useCartStore.getState();
    state.add(line);
    state.updateQuantity("variant-1", 0);
    expect(useCartStore.getState().lines).toHaveLength(0);

    state.add(line);
    state.remove("variant-1");
    expect(useCartStore.getState().lines).toHaveLength(0);
  });

  it("persists lines to localStorage", () => {
    useCartStore.getState().add(line);
    const stored = JSON.parse(localStorage.getItem("aurel-cart") ?? "{}");

    expect(stored.state.lines).toHaveLength(1);
    expect(stored.version).toBe(1);
  });
});

describe("cart service", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.getState().clear();
  });

  it("adds an available variant only", () => {
    const service = createCartService();
    const product = {
      handle: "speaker",
      title: "Speaker",
      available: true,
      images: [{ url: "speaker.png" }],
      variants: [
        {
          id: "v1",
          title: "Default",
          available: true,
          price: { amount: 500, currencyCode: "USD" },
        },
      ],
    } as Parameters<typeof service.addProduct>[0];

    expect(service.addProduct(product, product.variants[0])).toBe(true);
    expect(useCartStore.getState().lines).toHaveLength(1);

    const unavailable = {
      ...product,
      variants: [{ ...product.variants[0], available: false }],
    };
    expect(service.addProduct(unavailable, unavailable.variants[0])).toBe(
      false,
    );
  });
});
