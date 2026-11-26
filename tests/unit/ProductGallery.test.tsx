import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductGallery } from "~/components/commerce/ProductGallery";
import type { ProductImage } from "~/commerce/models/common";

const images: ProductImage[] = [
  { url: "one.png", altText: "Front view", width: 768, height: 1024 },
  { url: "two.png", altText: "Side view", width: 768, height: 1024 },
];

describe("ProductGallery", () => {
  it("shows the first image and advances with the next control", () => {
    render(<ProductGallery images={images} title="Speaker" />);

    expect(screen.getByRole("img", { name: "Front view" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByRole("img", { name: "Side view" })).toBeInTheDocument();
  });

  it("offers an accessible fallback without images", () => {
    render(<ProductGallery images={[]} title="Speaker" />);
    expect(screen.getByText("No image available")).toBeInTheDocument();
  });
});
