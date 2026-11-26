import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Button } from "~/components/ui/Button";

describe("Button", () => {
  it("renders its children and accepts a click handler", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Add to cart</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("exposes loading state and prevents interaction", () => {
    render(<Button loading>Adding</Button>);
    const button = screen.getByRole("button", { name: "Adding" });

    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toBeDisabled();
  });

  it("applies the requested variant", () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole("button")).toHaveClass("border", "border-line");
  });
});
