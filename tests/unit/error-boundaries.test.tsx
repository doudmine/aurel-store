import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  ErrorBoundary as NotFoundBoundary,
  loader as catchAllLoader,
} from "~/routes/$";
import { ErrorBoundary as RootBoundary } from "~/root";

describe("error boundaries", () => {
  it("the catch-all loader throws a 404 response", async () => {
    try {
      await catchAllLoader();
      throw new Error("loader did not throw");
    } catch (error) {
      expect(error).toBeInstanceOf(Response);
      expect((error as Response).status).toBe(404);
    }
  });

  it("the catch-all boundary renders a recovery link", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <NotFoundBoundary
            params={{ "*": "" }}
            error={new Response("Not Found", { status: 404 })}
          />
        ),
      },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByText(/404 — Not found/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Return to the homepage/ }),
    ).toHaveAttribute("href", "/");
  });

  it("the root boundary handles unknown errors", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <RootBoundary params={{}} error={new Error("unexpected")} />
        ),
      },
    ]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByText(/Something interrupted the signal/)).toBeInTheDocument();
  });
});
