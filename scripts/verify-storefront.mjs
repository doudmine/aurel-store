/** Verifies the real Shopify Storefront connection through Hydrogen. */
import { resolve } from "node:path";
import { build } from "esbuild";
import {
  createShopifyRequestContext,
  createStorefrontClient,
} from "@shopify/hydrogen";

const bundle = await build({
  stdin: {
    contents: `export { SHOP_QUERY } from '${resolve("app/commerce/adapters/shopify/queries/shop.ts")}';`,
    resolveDir: process.cwd(),
    sourcefile: "verify-entry.ts",
    loader: "ts",
  },
  bundle: true,
  platform: "node",
  format: "esm",
  write: false,
  logLevel: "silent",
});
const { SHOP_QUERY } = await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`
);

const storeDomain = process.env.PUBLIC_STORE_DOMAIN;
const token = process.env.PUBLIC_STOREFRONT_API_TOKEN;
if (!storeDomain || !token) {
  throw new Error("PUBLIC_STORE_DOMAIN and PUBLIC_STOREFRONT_API_TOKEN are required");
}

const client = createStorefrontClient({
  type: "public",
  requestContext: createShopifyRequestContext({
    request: { headers: new Headers() },
    i18n: { country: "US", language: "EN" },
  }),
  config: {
    storeDomain,
    publicStorefrontToken: token,
    storefrontId: process.env.PUBLIC_STOREFRONT_ID || undefined,
    apiVersion: process.env.STOREFRONT_API_VERSION || "2026-10",
    defaultTimeoutInMs: 10_000,
  },
});

const { data, errors } = await client.graphql(SHOP_QUERY);
if (errors?.length) {
  throw new Error(`Storefront API errors: ${errors.map((e) => e.message).join("; ")}`);
}
console.log(`Storefront OK: ${data?.shop?.name ?? "unknown"} (${client.apiUrl})`);
