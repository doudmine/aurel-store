import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "~/components/ui/Input";

describe("Input", () => {
  it("associates its label with the field", () => {
    render(<Input label="Model" placeholder="Reference Monitor One" />);
    expect(screen.getByLabelText("Model")).toBeInTheDocument();
  });

  it("links hint text through aria-describedby", () => {
    render(<Input label="Serial" hint="Found on the rear panel" />);
    expect(screen.getByLabelText("Serial")).toHaveAccessibleDescription(
      "Found on the rear panel",
    );
  });

  it("marks the field invalid and describes the error", () => {
    render(<Input label="Serial" error="Serial number is required" />);
    const field = screen.getByLabelText("Serial");

    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Serial number is required");
  });
});
