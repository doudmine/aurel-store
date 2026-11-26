import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { VariantSelector } from "~/components/commerce/VariantSelector";
import type { ProductOption, ProductVariant } from "~/commerce/models/product";

const options: ProductOption[] = [
  { name: "Finish", values: ["Black", "Silver"] },
];
const variants: ProductVariant[] = [
  {
    id: "v1",
    title: "Black",
    sku: null,
    available: true,
    price: { amount: 100, currencyCode: "USD" },
    options: { Finish: "Black" },
  },
];

describe("VariantSelector", () => {
  it("marks the selected option and disables unavailable ones", () => {
    const onChange = vi.fn();
    render(
      <VariantSelector
        options={options}
        variants={variants}
        selected={{ Finish: "Black" }}
        onChange={onChange}
      />,
    );

    const black = screen.getByRole("button", { name: "Black" });
    const silver = screen.getByRole("button", { name: "Silver" });

    expect(black).toHaveAttribute("aria-pressed", "true");
    expect(silver).toBeDisabled();

    fireEvent.click(silver);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("reports selection changes", () => {
    const onChange = vi.fn();
    render(
      <VariantSelector
        options={options}
        variants={[...variants, { ...variants[0], id: "v2", title: "Silver", available: true, options: { Finish: "Silver" } }]}
        selected={{ Finish: "Black" }}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Silver" }));
    expect(onChange).toHaveBeenCalledWith("Finish", "Silver");
  });
});
