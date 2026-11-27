import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const root = resolve(process.cwd());
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const allDependencies = {
  ...pkg.dependencies,
  ...pkg.devDependencies,
};

describe("dependency discipline", () => {
  it("uses Hydrogen and Wrangler, but no browser-automation or 3D stacks", () => {
    expect(allDependencies).toHaveProperty("@shopify/hydrogen");
    expect(allDependencies).toHaveProperty("wrangler");
    for (const forbidden of [
      "playwright",
      "@playwright/test",
      "@shopify/hydrogen-react",
      "@shopify/mini-oxygen",
      "three",
      "@react-three/fiber",
    ]) {
      expect(allDependencies).not.toHaveProperty(forbidden);
    }
  });

  it("keeps React Router framework mode as the foundation", () => {
    expect(allDependencies).toHaveProperty("react-router");
    expect(allDependencies).toHaveProperty("@react-router/dev");
    expect(allDependencies).toHaveProperty("@react-router/node");
    expect(allDependencies).toHaveProperty("@react-router/serve");
  });
});

describe("image delivery", () => {
  const read = (path: string) =>
    readFileSync(resolve(root, path), "utf8");

  it("self-hosts fonts without external stylesheet requests", () => {
    const css = read("app/app.css");
    expect(css).toContain("@fontsource-variable/inter");
    expect(css).toContain("@fontsource-variable/space-grotesk");
    expect(css).not.toContain("fonts.googleapis.com");
  });

  it("lazy-loads images in the reusable image components", () => {
    for (const path of [
      "app/components/commerce/ProductCard.tsx",
      "app/components/commerce/ProductGallery.tsx",
      "app/components/editorial/CollectionCard.tsx",
      "app/components/motion/Parallax.tsx",
    ]) {
      expect(read(path)).toContain('loading="lazy"');
    }
  });

  it("declares stable dimensions for product images", () => {
    const card = read("app/components/commerce/ProductCard.tsx");
    expect(card).toContain("width={product.image.width}");
    expect(card).toContain("height={product.image.height}");
  });
});
