import type { StorefrontApi } from "@shopify/hydrogen";

import type { Collection } from "~/commerce/models/collection";
import type { Money, ProductImage } from "~/commerce/models/common";
import type {
  AudioSpecs,
  CategoryId,
  Product,
  ProductVariant,
} from "~/commerce/models/product";
import type {
  COLLECTION_BY_HANDLE_QUERY,
  PRODUCTS_QUERY,
} from "~/commerce/adapters/shopify/queries/catalog";

type RawMoney = { amount: string; currencyCode: string };
type RawImage = { url: string; altText: string | null; width: number | null; height: number | null } | null;
type RawMetafield = { namespace: string; key: string; value: string | null } | null;

type ProductNode = NonNullable<
  StorefrontApi.ResultOf<typeof PRODUCTS_QUERY>["products"]["nodes"][number]
>;

const AUREL_CATEGORIES = new Set<CategoryId>([
  "loudspeakers",
  "amplification",
  "analog",
  "digital-audio",
  "headphones",
  "accessories",
]);

const SPEC_KEYS: Record<string, keyof AudioSpecs> = {
  frequency_response: "frequencyResponse",
  impedance: "impedance",
  sensitivity: "sensitivity",
  power_handling: "powerHandling",
  connectivity: "connectivity",
  dimensions: "dimensions",
  weight: "weight",
  formats: "formats",
  has_phono_input: "hasPhonoInput",
  supported_impedance: "supportedImpedance",
};

export function mapMoney(money: RawMoney): Money {
  return {
    amount: Number.parseFloat(money.amount),
    currencyCode: money.currencyCode,
  };
}

export function mapImage(image: RawImage, fallbackAlt: string): ProductImage | null {
  if (!image) return null;
  return {
    url: image.url,
    altText: image.altText || fallbackAlt,
    width: image.width ?? null,
    height: image.height ?? null,
  };
}

function metafieldMap(fields: RawMetafield[] | undefined): Record<string, string | null> {
  const result: Record<string, string | null> = {};
  for (const field of fields ?? []) {
    if (field) result[field.key] = field.value;
  }
  return result;
}

function parseList(value: string | null | undefined): string[] | undefined {
  if (!value) return undefined;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : undefined;
  } catch {
    return [value];
  }
}

function mapSpecs(fields: Record<string, string | null>): AudioSpecs | null {
  const specs: AudioSpecs = {};
  for (const [key, specKey] of Object.entries(SPEC_KEYS)) {
    const value = fields[key];
    if (value === null || value === undefined) continue;
    if (specKey === "connectivity" || specKey === "formats") {
      specs[specKey] = parseList(value);
    } else if (specKey === "hasPhonoInput") {
      specs[specKey] = value === "true";
    } else {
      specs[specKey] = value;
    }
  }
  return Object.keys(specs).length > 0 ? specs : null;
}

export function categoryFor(raw: ProductNode): CategoryId {
  const metafields = metafieldMap(raw.metafields as RawMetafield[] | undefined);
  const fromMetafield = metafields.aurel_category as CategoryId | undefined;
  if (fromMetafield && AUREL_CATEGORIES.has(fromMetafield)) return fromMetafield;

  const tags = raw.tags ?? [];
  const candidate = tags.find((tag) => AUREL_CATEGORIES.has(tag as CategoryId));
  return (candidate as CategoryId | undefined) ?? "accessories";
}

export function mapProduct(raw: ProductNode): Product {
  const fields = metafieldMap(raw.metafields as RawMetafield[] | undefined);
  const specs = mapSpecs(fields);
  const category = categoryFor(raw);
  const brandHandle = fields.aurel_brand ?? raw.vendor ?? "aurel";
  const images = [
    mapImage(raw.featuredImage, raw.title),
    ...(raw.images?.nodes ?? []).map((image) => mapImage(image, raw.title)),
  ]
    .filter((image): image is ProductImage => image !== null)
    .filter((image, index, all) =>
      all.findIndex((candidate) => candidate.url === image.url) === index,
    );

  const variants: ProductVariant[] = (raw.variants?.nodes ?? []).map((variant) => ({
    id: variant.id,
    title: variant.title,
    sku: variant.sku ?? null,
    available: variant.availableForSale,
    price: mapMoney(variant.price),
    options: Object.fromEntries(
      (variant.selectedOptions ?? []).map((option) => [option.name, option.value]),
    ),
  }));

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    vendor: raw.vendor ?? "AUREL",
    brandHandle,
    brand: raw.vendor || "AUREL",
    description: raw.description ?? "",
    descriptionHtml: raw.descriptionHtml ?? null,
    category,
    collectionHandles: [category],
    tags: raw.tags ?? [],
    price: {
      min: mapMoney(raw.priceRange.minVariantPrice),
      max: mapMoney(raw.priceRange.maxVariantPrice),
    },
    images,
    variants,
    options: (raw.options ?? []).map((option) => ({
      name: option.name,
      values: (option.optionValues ?? []).map((value) => value.name),
    })),
    available: raw.availableForSale,
    specs,
    specsSource: specs ? "shopify-metafields" : "none",
    relatedHandles: [],
    publishedAt: raw.publishedAt ?? null,
    isSampleData: false,
  };
}

type CollectionNode = NonNullable<
  StorefrontApi.ResultOf<typeof COLLECTION_BY_HANDLE_QUERY>["collection"]
>;

export function mapCollection(raw: CollectionNode, productCount: number): Collection {
  return {
    id: raw.id,
    handle: raw.handle as CategoryId,
    title: raw.title,
    description: raw.description ?? "",
    image: mapImage(raw.image, raw.title),
    productCount,
    sourceCollectionHandles: [raw.handle],
    isSampleData: false,
  };
}
