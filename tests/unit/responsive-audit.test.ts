import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(resolve(process.cwd(), path), "utf8");

describe("responsive foundation", () => {
  it("uses a fluid page gutter", () => {
    expect(read("app/styles/tokens.css")).toContain(
      "--page-gutter: clamp(20px, 4.2vw, 64px)",
    );
  });

  it("starts from a four-column mobile grid with tablet and desktop variants", () => {
    const global = read("app/styles/global.css");
    expect(global).toContain("repeat(var(--aurel-cols, 4)");

    const home = read("app/routes/home.tsx");
    expect(home).toContain("sm:grid-cols-2");
    expect(home).toContain("md:grid-cols-12");
    expect(home).toContain("lg:grid-cols-3");
  });

  it("keeps primary pages responsive", () => {
    for (const path of [
      "app/routes/products._index.tsx",
      "app/routes/products.$handle.tsx",
      "app/routes/cart.tsx",
    ]) {
      expect(read(path)).toContain("md:");
    }

    // ProductGrid owns the large-screen layout for listing pages.
    expect(read("app/components/commerce/ProductGrid.tsx")).toContain("lg:");
    expect(read("app/routes/products.$handle.tsx")).toContain("lg:");
    expect(read("app/routes/cart.tsx")).toContain("lg:");

    // Navigation switches from a mobile sheet to a desktop bar.
    expect(read("app/components/layout/Header.tsx")).toContain("lg:block");
    expect(read("app/components/layout/MobileNav.tsx")).toContain("lg:hidden");
  });

  it("disables motion and smooth scrolling for reduced-motion users", () => {
    const global = read("app/styles/global.css");
    expect(global).toContain("prefers-reduced-motion: reduce");
    expect(global).toContain("scroll-behavior: auto");
  });
});
