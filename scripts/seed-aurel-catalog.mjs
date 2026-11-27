/**
 * Seeds the AUREL sample catalogue into a real Shopify store via the Admin API.
 *
 * Usage:
 *   node --env-file=.env scripts/seed-aurel-catalog.mjs [--dry-run]
 *
 * Required env:
 *   PUBLIC_STORE_DOMAIN
 *   SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET  (or ADMIN_API_TOKEN)
 *
 * This script is a one-off data migration helper. It is never imported by the
 * storefront runtime and its credentials must never be committed.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";

const SHOP = process.env.PUBLIC_STORE_DOMAIN;
const DRY_RUN = process.argv.includes("--dry-run");
let TOKEN = process.env.ADMIN_API_TOKEN;

if (!DRY_RUN && !TOKEN) {
  const clientId = process.env.SHOPIFY_CLIENT_ID;
  const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;
  if (!SHOP || !clientId || !clientSecret) {
    throw new Error(
      "Set PUBLIC_STORE_DOMAIN and either ADMIN_API_TOKEN or SHOPIFY_CLIENT_ID/SHOPIFY_CLIENT_SECRET",
    );
  }
  const response = await fetch(`https://${SHOP}/admin/oauth/access_token`, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      accept: "application/json",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const auth = await response.json();
  if (!response.ok || !auth.access_token) {
    throw new Error(`Token request failed (${response.status})`);
  }
  TOKEN = auth.access_token;
  const scopes = String(auth.scope ?? "").split(",").map((scope) => scope.trim());
  const missing = ["write_products", "write_publications"].filter(
    (scope) => !scopes.includes(scope),
  );
  if (missing.length) throw new Error(`Missing Admin scopes: ${missing.join(", ")}`);
  console.log(`Admin token acquired (scopes: ${auth.scope})`);
}
if (!DRY_RUN && (!SHOP || !TOKEN)) {
  throw new Error("Store domain and Admin credentials are required");
}

const ADMIN_URL = `https://${SHOP}/admin/api/2026-10/graphql.json`;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function admin(query, variables = {}) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const response = await fetch(ADMIN_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-Shopify-Access-Token": TOKEN ?? "",
      },
      body: JSON.stringify({ query, variables }),
    });
    const json = await response.json();
    if (response.ok) {
      if (json.errors?.length) throw new Error(JSON.stringify(json.errors));
      return json.data;
    }
    lastError = new Error(`Admin API ${response.status}: ${JSON.stringify(json)}`);
    if (response.status === 429) {
      await sleep(1000 * (attempt + 1));
      continue;
    }
    throw lastError;
  }
  throw lastError;
}

function assertUserErrors(payload, context) {
  const errors = payload?.userErrors ?? [];
  if (errors.length) {
    throw new Error(`${context}: ${errors.map((error) => error.message).join("; ")}`);
  }
}

// Load the TS overlay modules through esbuild so the seed uses the same
// category/brand/spec logic as the application.
const overlay = await build({
  stdin: {
    contents: `
      export { brands, collectionSeeds, brandFor, brandName, categoryForTags } from '${resolve("app/commerce/adapters/local/catalog-overlay.ts")}';
      export { specsForHandle } from '${resolve("app/commerce/adapters/local/specs.sample.ts")}';
    `,
    resolveDir: process.cwd(),
    sourcefile: "overlay-entry.ts",
    loader: "ts",
  },
  bundle: true,
  platform: "node",
  format: "esm",
  write: false,
  logLevel: "silent",
});
const overlayUrl = `data:text/javascript;base64,${Buffer.from(overlay.outputFiles[0].text).toString("base64")}`;
const {
  brands,
  collectionSeeds,
  brandFor,
  brandName,
  categoryForTags,
  specsForHandle,
} = await import(overlayUrl);

const productsFixture = JSON.parse(
  readFileSync(resolve("tests/fixtures/mockshop-products.json"), "utf8"),
);
const collectionsFixture = JSON.parse(
  readFileSync(resolve("tests/fixtures/mockshop-collections.json"), "utf8"),
);
const products = productsFixture.data.products.nodes;
const sourceCollections = collectionsFixture.data.collections.nodes;

const SPEC_DEFINITIONS = [
  ["frequency_response", "Frequency response", "single_line_text_field", "PRODUCT"],
  ["impedance", "Impedance", "single_line_text_field", "PRODUCT"],
  ["sensitivity", "Sensitivity", "single_line_text_field", "PRODUCT"],
  ["power_handling", "Power handling", "single_line_text_field", "PRODUCT"],
  ["connectivity", "Connectivity", "list.single_line_text_field", "PRODUCT"],
  ["dimensions", "Dimensions", "single_line_text_field", "PRODUCT"],
  ["weight", "Weight", "single_line_text_field", "PRODUCT"],
  ["formats", "Supported formats", "list.single_line_text_field", "PRODUCT"],
  ["has_phono_input", "Phono input", "boolean", "PRODUCT"],
  ["supported_impedance", "Supported impedance", "single_line_text_field", "PRODUCT"],
  ["aurel_category", "AUREL category", "single_line_text_field", "PRODUCT"],
  ["aurel_brand", "AUREL brand", "single_line_text_field", "PRODUCT"],
];

const SPEC_KEYS = {
  frequencyResponse: "frequency_response",
  impedance: "impedance",
  sensitivity: "sensitivity",
  powerHandling: "power_handling",
  connectivity: "connectivity",
  dimensions: "dimensions",
  weight: "weight",
  formats: "formats",
  hasPhonoInput: "has_phono_input",
  supportedImpedance: "supported_impedance",
};

function sampleMetafields(product) {
  const category = categoryForTags(product.tags ?? []);
  const brandHandle = brandFor(product.handle, product.tags ?? []);
  const specs = specsForHandle(product.handle) ?? {};
  const fields = [
    { namespace: "custom", key: "aurel_category", type: "single_line_text_field", value: category },
    { namespace: "custom", key: "aurel_brand", type: "single_line_text_field", value: brandHandle },
  ];

  for (const [specKey, metafieldKey] of Object.entries(SPEC_KEYS)) {
    const value = specs[specKey];
    if (value === undefined) continue;
    const type = SPEC_DEFINITIONS.find(([key]) => key === metafieldKey)?.[3] === "PRODUCT"
      ? SPEC_DEFINITIONS.find(([key]) => key === metafieldKey)?.[2]
      : "single_line_text_field";
    fields.push({
      namespace: "custom",
      key: metafieldKey,
      type: type ?? "single_line_text_field",
      value: Array.isArray(value) ? JSON.stringify(value) : String(value),
    });
  }
  return fields;
}

console.log(
  `Loaded ${products.length} products, ${collectionSeeds.length} collections, ${brands.length} brands from the sample catalogue`,
);

if (DRY_RUN) {
  console.log("DRY RUN — no Admin API calls made");
  for (const product of products.slice(0, 8)) {
    console.log(`${product.handle}: ${categoryForTags(product.tags)} / ${brandName(brandFor(product.handle, product.tags))}`);
  }
  process.exit(0);
}

// ---- metafield definitions --------------------------------------------------
const DEF_CREATE = `
  mutation CreateDefinition($definition: MetafieldDefinitionInput!) {
    metafieldDefinitionCreate(definition: $definition) {
      createdDefinition { id }
      userErrors { field message }
    }
  }`;
for (const [key, name, type, ownerType] of SPEC_DEFINITIONS) {
  const data = await admin(DEF_CREATE, {
    definition: {
      namespace: "custom",
      key,
      name,
      type,
      ownerType,
      access: { storefront: "PUBLIC_READ" },
    },
  });
  const errors = data.metafieldDefinitionCreate.userErrors;
  const duplicate = errors.some((error) => /already exists|taken|in use/i.test(error.message));
  if (errors.length && !duplicate) {
    throw new Error(`Definition ${key}: ${JSON.stringify(errors)}`);
  }
  console.log(`metafield ${ownerType}.custom.${key}: ${duplicate ? "exists" : "created"}`);
}

// ---- publications ----------------------------------------------------------
const pubs = await admin(`query { publications(first: 20) { nodes { id name } } }`);
const publicationIds = pubs.publications.nodes.map((node) => node.id);
console.log(`publications: ${publicationIds.length}`);

const PUBLISH = `mutation Publish($id: ID!, $input: [PublicationInput!]!) {
  publishablePublish(id: $id, input: $input) { userErrors { field message } }
}`;
async function publish(id, label) {
  for (const publicationId of publicationIds) {
    const result = await admin(PUBLISH, { id, input: [{ publicationId }] });
    const errors = result.publishablePublish?.userErrors ?? [];
    if (errors.length) {
      console.warn(`publish ${label}: ${errors.map((error) => error.message).join("; ")}`);
    }
  }
}

// ---- collections -----------------------------------------------------------
const FIND_COLLECTION = `query FindCollection($handle: String!) {
  collections(first: 1, query: $handle) { nodes { id handle } }
}`;
const CREATE_COLLECTION = `mutation CreateCollection($input: CollectionInput!) {
  collectionCreate(input: $input) {
    collection { id handle }
    userErrors { field message }
  }
}`;

const collectionIds = new Map();
for (const seed of collectionSeeds) {
  const found = await admin(FIND_COLLECTION, { handle: `handle:${seed.handle}` });
  let id = found.collections.nodes[0]?.id;
  if (!id) {
    const source = sourceCollections.find((collection) =>
      seed.sourceCollectionHandles.includes(collection.handle),
    );
    const created = await admin(CREATE_COLLECTION, {
      input: {
        handle: seed.handle,
        title: seed.title,
        descriptionHtml: `<p>${seed.description}</p>`,
        ...(source?.image?.url ? { image: { src: source.image.url } } : {}),
      },
    });
    assertUserErrors(created.collectionCreate, `collection ${seed.handle}`);
    id = created.collectionCreate.collection.id;
  }
  collectionIds.set(seed.handle, id);
  await publish(id, `collection ${seed.handle}`);
  console.log(`collection ${seed.handle}: ${id}`);
}

// ---- products --------------------------------------------------------------
const FIND_PRODUCT = `query FindProduct($query: String!) {
  products(first: 1, query: $query) { nodes { id handle } }
}`;
const CREATE_PRODUCT = `mutation CreateProduct($input: ProductCreateInput!, $media: [CreateMediaInput!]) {
  productCreate(product: $input, media: $media) {
    product { id handle options { id name } variants(first: 1) { nodes { id } } }
    userErrors { field message }
  }
}`;
const CREATE_VARIANTS = `mutation CreateVariants($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkCreate(productId: $productId, variants: $variants, strategy: REMOVE_STANDALONE_VARIANT) {
    productVariants { id title sku }
    userErrors { field message }
  }
}`;
const UPDATE_VARIANT = `mutation UpdateVariant($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
  productVariantsBulkUpdate(productId: $productId, variants: $variants) {
    productVariants { id title sku }
    userErrors { field message }
  }
}`;

const summary = [];
for (const product of products) {
  const existing = await admin(FIND_PRODUCT, { query: `handle:${product.handle}` });
  if (existing.products.nodes.length) {
    console.log(`product ${product.handle}: already exists, skipped`);
    summary.push({ handle: product.handle, skipped: true });
    continue;
  }

  const category = categoryForTags(product.tags ?? []);
  const brandHandle = brandFor(product.handle, product.tags ?? []);
  const input = {
    title: product.title,
    handle: product.handle,
    descriptionHtml: product.descriptionHtml || `<p>${product.description}</p>`,
    productType: category,
    vendor: brandName(brandHandle),
    status: "ACTIVE",
    tags: [...new Set([...(product.tags ?? []), "aurel-sample", category])],
    productOptions: (product.options ?? []).map((option) => ({
      name: option.name,
      values: option.values.map((value) => ({ name: value })),
    })),
    metafields: sampleMetafields(product),
    collectionsToJoin: [collectionIds.get(category)].filter(Boolean),
  };
  const imageNodes = product.images?.nodes ?? [];
  const variantNodes = product.variants?.nodes ?? [];
  const media = imageNodes.slice(0, 4).map((image) => ({
    originalSource: image.url,
    alt: image.altText || product.title,
    mediaContentType: "IMAGE",
  }));

  const created = await admin(CREATE_PRODUCT, { input, media });
  assertUserErrors(created.productCreate, `product ${product.handle}`);
  const productId = created.productCreate.product.id;
  await publish(productId, product.handle);

  const variants = variantNodes.map((variant) => ({
    ...(variantNodes.length > 1
      ? {
          optionValues: (variant.selectedOptions ?? []).map((option) => ({
            name: option.value,
            optionName: option.name,
          })),
        }
      : {}),
    price: variant.price.amount,
    inventoryItem: { sku: variant.sku ?? undefined, tracked: false },
    inventoryPolicy: "CONTINUE",
  }));

  if (variants.length > 1) {
    const bulk = await admin(CREATE_VARIANTS, { productId, variants });
    assertUserErrors(bulk.productVariantsBulkCreate, `variants ${product.handle}`);
  } else if (variants.length === 1) {
    const first = created.productCreate.product.variants.nodes[0];
    if (first) {
      const update = await admin(UPDATE_VARIANT, {
        productId,
        variants: [{ id: first.id, ...variants[0] }],
      });
      assertUserErrors(update.productVariantsBulkUpdate, `variant ${product.handle}`);
    }
  }

  summary.push({ handle: product.handle, id: productId, variants: variants.length });
  console.log(`product ${product.handle}: created (${variants.length} variants)`);
  await sleep(250);
}

console.log("\nSEED COMPLETE");
console.log(JSON.stringify(summary, null, 2));
