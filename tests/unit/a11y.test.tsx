import axe from "axe-core";
import { EMPTY_CART_DATA } from "@shopify/hydrogen";
import { createRoutesStub } from "react-router";
import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { ComponentProps, ReactNode } from "react";

import { Header } from "~/components/layout/Header";
import { ProductCard } from "~/components/commerce/ProductCard";
import { ProductGallery } from "~/components/commerce/ProductGallery";
import { ComparisonTable } from "~/components/commerce/ComparisonTable";
import { Newsletter } from "~/components/editorial/Newsletter";
import { CartDrawer } from "~/components/commerce/CartDrawer";
import { CartProvider } from "~/lib/cart";
import { useUIStore } from "~/store/ui";
import type { Product } from "~/commerce/models/product";

async function expectAccessible(container: HTMLElement) {
  const results = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
    // Contrast is verified separately against the design tokens.
    rules: { "color-contrast": { enabled: false } },
  });

  expect(
    results.violations.map((violation) => ({
      id: violation.id,
      nodes: violation.nodes.map((node) => node.target.join(" ")),
    })),
  ).toEqual([]);
}

function renderWithRouter(children: ReactNode) {
  const Stub = createRoutesStub([{ path: "/", Component: () => children }]);
  return render(<Stub initialEntries={["/"]} />);
}

const product = {
  handle: "speaker",
  title: "Reference Monitor One",
  vendor: "AUREL Reference",
  price: "$1,299",
  available: true,
  image: { src: "speaker.png", alt: "A loudspeaker" },
};

const comparisonProduct = {
  handle: "speaker",
  title: "Speaker One",
  brandHandle: "northline-audio",
  category: "loudspeakers",
  available: true,
  price: { min: { amount: 1000, currencyCode: "USD" } },
  specs: { impedance: "6 Ω" },
} as Product;

describe("accessibility", () => {
  beforeEach(() => {
    localStorage.clear();
    useUIStore.getState().setCartOpen(false);
  });

  it("header has labelled controls and navigation", async () => {
    const { container } = renderWithRouter(
      <CartProvider
        initialData={
          { cart: EMPTY_CART_DATA } as ComponentProps<typeof CartProvider>["initialData"]
        }
      >
        <Header />
      </CartProvider>,
    );
    await expectAccessible(container);
  });

  it("product card exposes alt text and a product link", async () => {
    const { container } = renderWithRouter(<ProductCard product={product} />);
    await expectAccessible(container);
  });

  it("product gallery has labelled image controls", async () => {
    const { container } = renderWithRouter(
      <ProductGallery
        images={[
          { url: "a.png", altText: "Front", width: 100, height: 100 },
          { url: "b.png", altText: "Side", width: 100, height: 100 },
        ]}
        title="Speaker"
      />,
    );
    await expectAccessible(container);
  });

  it("comparison table uses table semantics", async () => {
    const { container } = render(
      <ComparisonTable products={[comparisonProduct]} onRemove={() => {}} />,
    );
    await expectAccessible(container);
  });

  it("newsletter form has a labelled field", async () => {
    const { container } = render(<Newsletter />);
    await expectAccessible(container);
  });

  it("cart dialog is labelled when open", async () => {
    useUIStore.getState().setCartOpen(true);
    const { container } = renderWithRouter(
      <CartProvider
        initialData={
          { cart: EMPTY_CART_DATA } as ComponentProps<typeof CartProvider>["initialData"]
        }
      >
        <CartDrawer />
      </CartProvider>,
    );
    await expectAccessible(container);
  });
});
