import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ProductCard,
  type ProductCardData,
} from "~/components/commerce/ProductCard";

const product: ProductCardData = {
  handle: "reference-monitor-one",
  title: "Reference Monitor One",
  vendor: "AUREL Audio",
  price: "$1,299",
  available: true,
  badge: "Featured",
  image: {
    src: "https://example.com/speaker.png",
    alt: "A studio monitor",
    width: 768,
    height: 1344,
  },
};

describe("ProductCard", () => {
  it("renders product identity, price and a product link", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => <ProductCard product={product} />,
      },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByText("Reference Monitor One")).toBeInTheDocument();
    expect(screen.getByText("AUREL Audio")).toBeInTheDocument();
    expect(screen.getByText("$1,299")).toBeInTheDocument();
    expect(screen.getByText("Featured")).toBeInTheDocument();
    expect(screen.getAllByRole("link")[0]).toHaveAttribute(
      "href",
      "/products/reference-monitor-one",
    );
  });

  it("shows a sold-out state for unavailable products", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <ProductCard product={{ ...product, available: false }} />
        ),
      },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});
