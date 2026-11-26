import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CollectionCard } from "~/components/editorial/CollectionCard";

describe("CollectionCard", () => {
  it("renders a numbered, linked collection", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <CollectionCard
            handle="loudspeakers"
            title="Loudspeakers"
            description="Acoustic projection systems."
            index={0}
          />
        ),
      },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByText("Loudspeakers")).toBeInTheDocument();
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/collections/loudspeakers",
    );
  });
});
