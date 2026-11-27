import type { Money, ProductImage } from "~/commerce/models/common";

export type CategoryId =
  | "loudspeakers"
  | "amplification"
  | "analog"
  | "digital-audio"
  | "headphones"
  | "accessories";

/** Illustrative specifications from the local sample overlay, never from a real product record. */
export type AudioSpecs = {
  frequencyResponse?: string;
  impedance?: string;
  sensitivity?: string;
  powerHandling?: string;
  connectivity?: string[];
  dimensions?: string;
  weight?: string;
  formats?: string[];
  hasPhonoInput?: boolean;
  supportedImpedance?: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku: string | null;
  available: boolean;
  price: Money;
  options: Record<string, string>;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  brandHandle: string;
  /** Display brand name, normalized from Shopify vendor/metafield. */
  brand: string;
  description: string;
  descriptionHtml: string | null;
  category: CategoryId;
  collectionHandles: CategoryId[];
  tags: string[];
  price: { min: Money; max: Money };
  images: ProductImage[];
  variants: ProductVariant[];
  options: ProductOption[];
  available: boolean;
  specs: AudioSpecs | null;
  specsSource: "shopify-metafields" | "sample-overlay" | "none";
  relatedHandles: string[];
  publishedAt: string | null;
  isSampleData: boolean;
};

export type ProductSortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "title";

export type ProductQuery = {
  first?: number;
  after?: string;
  sortKey?: ProductSortKey;
  search?: string;
  category?: CategoryId;
  brand?: string;
  collection?: CategoryId;
};

export type SearchResult = {
  handle: string;
  title: string;
  vendor: string;
  description: string;
};
