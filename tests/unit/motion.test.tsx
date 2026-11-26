import { createRoutesStub } from "react-router";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { prefersReducedMotion } from "~/motion/gsap";
import { Reveal } from "~/components/motion/Reveal";
import { PageTransition } from "~/components/motion/PageTransition";

const originalMatchMedia = window.matchMedia;

function setReducedMotion(matches: boolean) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

describe("reduced motion", () => {
  it("detects the user preference", () => {
    setReducedMotion(true);
    expect(prefersReducedMotion()).toBe(true);
    setReducedMotion(false);
    expect(prefersReducedMotion()).toBe(false);
  });

  it("keeps revealed content visible when motion is reduced", () => {
    setReducedMotion(true);
    const { container } = render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );

    expect(screen.getByText("Visible content")).toBeInTheDocument();
    expect(container.firstElementChild).not.toHaveStyle("opacity: 0");
  });
});

describe("PageTransition", () => {
  it("renders its children inside a router", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <PageTransition>
            <p>Route content</p>
          </PageTransition>
        ),
      },
    ]);
    render(<Stub initialEntries={["/"]} />);
    expect(screen.getByText("Route content")).toBeInTheDocument();
  });
});
