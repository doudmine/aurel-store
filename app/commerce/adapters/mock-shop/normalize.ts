import {
  brandFor,
  categoryForTags,
  categoryFromSourceCollection,
  collectionSeeds,
} from "~/commerce/adapters/local/catalog-overlay";
import { specsForHandle } from "~/commerce/adapters/local/specs.sample";
import type { Collection } from "~/commerce/models/collection";
import type { Money, ProductImage } from "~/commerce/models/common";
import type {
  CategoryId,
  Product,
  ProductOption,
  ProductVariant,
} from "~/commerce/models/product";

type RawMoney = { amount: string; currencyCode: string };

type RawImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
} | null;

type RawVariant = {
  id: string;
  title: string;
  sku: string | null;
  availableForSale: boolean;
  price: RawMoney;
  selectedOptions: Array<{ name: string; value: string }>;
};

type RawProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string | null;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  publishedAt: string | null;
  priceRange: { minVariantPrice: RawMoney; maxVariantPrice: RawMoney };
  images: { nodes: RawImage[] };
  variants: { nodes: RawVariant[] };
  options: Array<{ name: string; values: string[] }>;
};

type RawCollection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: RawImage;
};

export function normalizeMoney(money: RawMoney): Money {
  return { amount: Number.parseFloat(money.amount), currencyCode: money.currencyCode };
}

export function normalizeImage(image: RawImage, fallbackAlt: string): ProductImage | null {
  if (!image) return null;
  return {
    url: image.url,
    altText: image.altText || fallbackAlt,
    width: image.width ?? null,
    height: image.height ?? null,
  };
}

function normalizeVariant(variant: RawVariant): ProductVariant {
  return {
    id: variant.id,
    title: variant.title,
    sku: variant.sku ?? null,
    available: variant.availableForSale,
    price: normalizeMoney(variant.price),
    options: Object.fromEntries(
      variant.selectedOptions.map((option) => [option.name, option.value]),
    ),
  };
}

function normalizeOptions(options: RawProduct["options"]): ProductOption[] {
  return options.map((option) => ({ name: option.name, values: option.values }));
}

/** Converts a Storefront API product into the provider-independent model. */
export function normalizeProduct(raw: RawProduct): Product {
  const category: CategoryId = categoryForTags(raw.tags ?? []);
  const specs = specsForHandle(raw.handle);

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    vendor: raw.vendor,
    brandHandle: brandFor(raw.handle, raw.tags ?? []),
    description: raw.description,
    descriptionHtml: raw.descriptionHtml ?? null,
    category,
    collectionHandles: [category],
    tags: raw.tags ?? [],
    price: {
      min: normalizeMoney(raw.priceRange.minVariantPrice),
      max: normalizeMoney(raw.priceRange.maxVariantPrice),
    },
    images: (raw.images?.nodes ?? [])
      .map((image) => normalizeImage(image, raw.title))
      .filter((image): image is ProductImage => image !== null),
    variants: (raw.variants?.nodes ?? []).map(normalizeVariant),
    options: normalizeOptions(raw.options ?? []),
    available: raw.availableForSale,
    specs,
    specsSource: specs ? "sample-overlay" : "none",
    relatedHandles: [],
    publishedAt: raw.publishedAt ?? null,
    isSampleData: true,
  };
}

export function normalizeCollection(
  raw: RawCollection,
  productCount: number,
): Collection {
  const handle = categoryFromSourceCollection(raw.handle);
  const seed = collectionSeeds.find((item) => item.handle === handle);

  return {
    id: raw.id,
    handle,
    title: seed?.title ?? raw.title,
    description: seed?.description ?? raw.description,
    image: normalizeImage(raw.image, seed?.title ?? raw.title),
    productCount,
    sourceCollectionHandles: [raw.handle],
    isSampleData: true,
  };
}
