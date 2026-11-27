import { describe, expect, it } from "vitest";

import { createRuntimeEnv } from "~/lib/runtime-env";

describe("createRuntimeEnv", () => {
  it("normalizes a runtime env binding object", () => {
    const env = createRuntimeEnv({
      PUBLIC_STORE_DOMAIN: "shop.myshopify.com",
      PUBLIC_STOREFRONT_API_TOKEN: "public-token",
      PUBLIC_STOREFRONT_ID: "42",
      SHOP_ID: "gid://shopify/Shop/1",
      MODE: "production",
    });

    expect(env.PUBLIC_STORE_DOMAIN).toBe("shop.myshopify.com");
    expect(env.PUBLIC_STOREFRONT_API_TOKEN).toBe("public-token");
    expect(env.STOREFRONT_API_VERSION).toBe("2026-10");
    expect(env.mode).toBe("production");
  });

  it("uses safe defaults for missing values", () => {
    const env = createRuntimeEnv({});
    expect(env.PUBLIC_STORE_DOMAIN).toBe("");
    expect(env.mode).toBe("development");
  });
});
