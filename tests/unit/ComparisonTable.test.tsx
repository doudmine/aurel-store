import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ComparisonTable } from "~/components/commerce/ComparisonTable";
import type { Product } from "~/commerce/models/product";

const first = {
  handle: "speaker-one",
  title: "Speaker One",
  brandHandle: "northline-audio",
  category: "loudspeakers",
  available: true,
  price: { min: { amount: 1000, currencyCode: "USD" } },
  specs: { impedance: "6 Ω" },
} as Product;

const second = {
  handle: "speaker-two",
  title: "Speaker Two",
  brandHandle: "aurel-reference",
  category: "loudspeakers",
  available: false,
  price: { min: { amount: 2000, currencyCode: "USD" } },
  specs: null,
} as Product;

describe("ComparisonTable", () => {
  it("renders product columns and supplied specifications", () => {
    render(
      <ComparisonTable products={[first, second]} onRemove={() => {}} />,
    );

    expect(screen.getByText("Speaker One")).toBeInTheDocument();
    expect(screen.getByText("Speaker Two")).toBeInTheDocument();
    expect(screen.getByText("6 Ω")).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });

  it("calls onRemove with the product handle", () => {
    const onRemove = vi.fn();
    render(<ComparisonTable products={[first]} onRemove={onRemove} />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Remove Speaker One from comparison",
      }),
    );
    expect(onRemove).toHaveBeenCalledWith("speaker-one");
  });
});
