import type { StorefrontApi, StorefrontClient } from "@shopify/hydrogen";

import type { CommerceAdapter } from "~/commerce/adapters/types";
import {
  COLLECTIONS_QUERY,
  COLLECTION_BY_HANDLE_QUERY,
  PRODUCTS_QUERY,
  PRODUCT_BY_HANDLE_QUERY,
  SEARCH_QUERY,
} from "~/commerce/adapters/shopify/queries/catalog";
import { mapCollection, mapProduct } from "~/commerce/adapters/shopify/mappers";
import type { Paginated } from "~/commerce/models/common";
import type { Collection } from "~/commerce/models/collection";
import type {
  CategoryId,
  Product,
  ProductQuery,
  ProductSortKey,
  SearchResult,
} from "~/commerce/models/product";

const SORT_MAP: Record<ProductSortKey, { key: string | undefined; reverse: boolean }> = {
  featured: { key: undefined, reverse: false },
  "price-asc": { key: "PRICE", reverse: false },
  "price-desc": { key: "PRICE", reverse: true },
  newest: { key: "CREATED_AT", reverse: true },
  title: { key: "TITLE", reverse: false },
};

type ProductsResult = StorefrontApi.ResultOf<typeof PRODUCTS_QUERY>;
type ProductResult = StorefrontApi.ResultOf<typeof PRODUCT_BY_HANDLE_QUERY>;
type CollectionsResult = StorefrontApi.ResultOf<typeof COLLECTIONS_QUERY>;
type CollectionResult = StorefrontApi.ResultOf<typeof COLLECTION_BY_HANDLE_QUERY>;
type SearchResultData = StorefrontApi.ResultOf<typeof SEARCH_QUERY>;

function withRelated(items: Product[]): Product[] {
  return items.map((product) => ({
    ...product,
    relatedHandles: items
      .filter(
        (candidate) =>
          candidate.handle !== product.handle &&
          candidate.category === product.category,
      )
      .slice(0, 4)
      .map((candidate) => candidate.handle),
  }));
}

function localFilter(items: Product[], query: ProductQuery): Product[] {
  let result = items;
  if (query.category) {
    result = result.filter((product) => product.category === query.category);
  }
  if (query.brand) {
    result = result.filter((product) => product.brandHandle === query.brand);
  }
  if (query.collection) {
    result = result.filter((product) =>
      product.collectionHandles.includes(query.collection as CategoryId),
    );
  }
  if (query.search) {
    const needle = query.search.toLowerCase();
    result = result.filter((product) =>
      `${product.title} ${product.brand} ${product.tags.join(" ")}`
        .toLowerCase()
        .includes(needle),
    );
  }
  return result;
}

export function createShopifyAdapter(storefront: StorefrontClient): CommerceAdapter {
  const products = {
    async list(query: ProductQuery = {}): Promise<Paginated<Product>> {
      const sort = SORT_MAP[query.sortKey ?? "featured"];
      const { data, errors } = await storefront.graphql(PRODUCTS_QUERY, {
        variables: {
          first: query.first ?? 50,
          after: query.after ?? undefined,
          sortKey: sort.key as never,
          reverse: sort.reverse,
          query: query.search || undefined,
        },
      });
      if (errors?.length) console.error("AUREL products query errors", errors);

      let items = (data?.products?.nodes ?? []).map(mapProduct);
      items = withRelated(localFilter(items, query));

      return {
        items,
        pageInfo: {
          hasNextPage: data?.products?.pageInfo.hasNextPage ?? false,
          endCursor: data?.products?.pageInfo.endCursor ?? null,
        },
      };
    },

    async getByHandle(handle: string): Promise<Product | null> {
      const { data, errors } = await storefront.graphql(PRODUCT_BY_HANDLE_QUERY, {
        variables: { handle },
      });
      if (errors?.length) console.error("AUREL product query errors", errors);
      const raw = data?.product;
      if (!raw) return null;

      const product = mapProduct(raw);
      const siblings = await products.list({
        first: 12,
        category: product.category,
      });
      return {
        ...product,
        relatedHandles: siblings.items
          .filter((candidate) => candidate.handle !== handle)
          .slice(0, 4)
          .map((candidate) => candidate.handle),
      };
    },

    async getManyByHandles(handles: string[]): Promise<Product[]> {
      const results = await Promise.all(handles.map((handle) => products.getByHandle(handle)));
      return results.filter((product): product is Product => product !== null);
    },

    async getRelated(handle: string, limit = 4): Promise<Product[]> {
      const product = await products.getByHandle(handle);
      if (!product) return [];
      const siblings = await products.list({ first: limit + 1 });
      return siblings.items
        .filter(
          (candidate) =>
            candidate.handle !== handle && candidate.category === product.category,
        )
        .slice(0, limit);
    },
  };

  const collections = {
    async list(): Promise<Collection[]> {
      const { data, errors } = await storefront.graphql(COLLECTIONS_QUERY);
      if (errors?.length) console.error("AUREL collections query errors", errors);

      const allowed = new Set<CategoryId>([
        "loudspeakers",
        "amplification",
        "analog",
        "digital-audio",
        "headphones",
        "accessories",
      ]);
      const catalogue = await products.list({ first: 50 });

      return (data?.collections?.nodes ?? [])
        .filter((node) => allowed.has(node.handle as CategoryId))
        .map((node) => {
          const handle = node.handle as CategoryId;
          return {
            id: node.id,
            handle,
            title: node.title,
            description: node.description ?? "",
            image: node.image
              ? {
                  url: node.image.url,
                  altText: node.image.altText || node.title,
                  width: node.image.width ?? null,
                  height: node.image.height ?? null,
                }
              : null,
            productCount: catalogue.items.filter(
              (product) => product.category === handle,
            ).length,
            sourceCollectionHandles: [node.handle],
            isSampleData: false,
          } satisfies Collection;
        });
    },

    async getByHandle(handle: string): Promise<Collection | null> {
      const all = await collections.list();
      return all.find((collection) => collection.handle === handle) ?? null;
    },

    async getProducts(
      handle: string,
      query: ProductQuery = {},
    ): Promise<Paginated<Product>> {
      const { data, errors } = await storefront.graphql(COLLECTION_BY_HANDLE_QUERY, {
        variables: {
          handle,
          first: query.first ?? 50,
          after: query.after ?? undefined,
        },
      });
      if (errors?.length) console.error("AUREL collection query errors", errors);

      const raw = data?.collection;
      if (!raw) return { items: [], pageInfo: { hasNextPage: false, endCursor: null } };

      let items = withRelated(
        localFilter(
          (raw.products?.nodes ?? []).map(mapProduct),
          { ...query, collection: undefined },
        ),
      );
      if (query.first) items = items.slice(0, query.first);

      return {
        items,
        pageInfo: {
          hasNextPage: raw.products?.pageInfo.hasNextPage ?? false,
          endCursor: raw.products?.pageInfo.endCursor ?? null,
        },
      };
    },
  };

  const search = {
    async query(term: string, limit = 8): Promise<SearchResult[]> {
      if (!term.trim()) return [];
      const { data, errors } = await storefront.graphql(SEARCH_QUERY, {
        variables: { term, first: limit },
      });
      if (errors?.length) console.error("AUREL search query errors", errors);

      return (data?.search?.nodes ?? [])
        .filter((node) => node.__typename === "Product")
        .map((node) => ({
          handle: node.handle,
          title: node.title,
          vendor: node.vendor ?? "AUREL",
          description: node.description ?? "",
        }));
    },
  };

  return { products, collections, search };
}
