import { collectionSeeds } from "~/commerce/adapters/local/catalog-overlay";
import {
  COLLECTIONS_QUERY,
  PREDICTIVE_SEARCH_QUERY,
  PRODUCTS_QUERY,
  PRODUCT_BY_HANDLE_QUERY,
} from "~/commerce/adapters/mock-shop/queries";
import { normalizeCollection, normalizeProduct } from "~/commerce/adapters/mock-shop/normalize";
import { resilientFetcher } from "~/commerce/adapters/mock-shop/client.server";
import type {
  CollectionRepository,
  CommerceAdapter,
  GraphQLFetcher,
  ProductRepository,
  SearchService,
} from "~/commerce/adapters/types";
import type { Paginated } from "~/commerce/models/common";
import type { Collection } from "~/commerce/models/collection";
import type {
  CategoryId,
  Product,
  ProductQuery,
  ProductSortKey,
  SearchResult,
} from "~/commerce/models/product";

type PageInfoRaw = { hasNextPage: boolean; endCursor: string | null };
type ProductNode = Parameters<typeof normalizeProduct>[0];

type ProductsData = {
  products: { pageInfo: PageInfoRaw; nodes: ProductNode[] };
};
type ProductData = { product: ProductNode | null };
type CollectionsData = {
  collections: {
    nodes: Array<Parameters<typeof normalizeCollection>[0]>;
  };
};
type PredictiveData = {
  predictiveSearch: {
    products: Array<{
      id: string;
      title: string;
      handle: string;
      vendor: string;
      description: string;
    }>;
  };
};

const SORT_MAP: Record<ProductSortKey, { key: string | null; reverse: boolean }> = {
  featured: { key: null, reverse: false },
  "price-asc": { key: "PRICE", reverse: false },
  "price-desc": { key: "PRICE", reverse: true },
  newest: { key: "CREATED_AT", reverse: true },
  title: { key: "TITLE", reverse: false },
};

function matchesLocalFilters(product: Product, query: ProductQuery): boolean {
  if (query.category && product.category !== query.category) return false;
  if (query.brand && product.brandHandle !== query.brand) return false;
  if (
    query.collection &&
    !product.collectionHandles.includes(query.collection)
  ) {
    return false;
  }
  return true;
}

function searchScore(product: Product, term: string): number {
  const needle = term.trim().toLowerCase();
  if (!needle) return 0;
  const words = needle.split(/\s+/);
  const haystack = [
    product.title,
    product.vendor,
    product.description,
    ...product.tags,
  ]
    .join(" ")
    .toLowerCase();
  return words.reduce(
    (score, word) => score + (haystack.includes(word) ? 1 : 0),
    0,
  );
}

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

export function createMockShopAdapter(
  fetcher: GraphQLFetcher = resilientFetcher,
): CommerceAdapter {
  const products: ProductRepository = {
    async list(query: ProductQuery = {}): Promise<Paginated<Product>> {
      const sort = SORT_MAP[query.sortKey ?? "featured"];
      const needsLocalFilter = Boolean(
        query.category || query.brand || query.collection || query.search,
      );
      // Local filters are applied after normalisation, so fetch the full
      // sample catalogue first and trim only once filtering/sorting is done.
      const fetchFirst = needsLocalFilter ? 50 : (query.first ?? 30);
      const data = await fetcher<ProductsData>(PRODUCTS_QUERY, {
        first: fetchFirst,
        after: query.after ?? null,
        sortKey: sort.key,
        reverse: sort.reverse,
        query: query.search ?? null,
      });

      let items = data.products.nodes.map(normalizeProduct);
      items = items.filter((product) => matchesLocalFilters(product, query));

      if (query.search) {
        items = items
          .map((product) => ({
            product,
            score: searchScore(product, query.search as string),
          }))
          .filter((entry) => entry.score > 0)
          .sort((a, b) => b.score - a.score)
          .map((entry) => entry.product);
      }

      // Local sorting keeps results deterministic even when a mock endpoint
      // ignores the requested sort key.
      if (query.sortKey === "title") {
        items = [...items].sort((a, b) => a.title.localeCompare(b.title));
      } else if (query.sortKey === "price-asc") {
        items = [...items].sort(
          (a, b) => a.price.min.amount - b.price.min.amount,
        );
      } else if (query.sortKey === "price-desc") {
        items = [...items].sort(
          (a, b) => b.price.min.amount - a.price.min.amount,
        );
      } else if (query.sortKey === "newest") {
        items = [...items].sort((a, b) =>
          (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
        );
      }

      if (needsLocalFilter && query.first) {
        items = items.slice(0, query.first);
      }

      return {
        items: withRelated(items),
        pageInfo: needsLocalFilter
          ? { hasNextPage: false, endCursor: null }
          : {
              hasNextPage: data.products.pageInfo.hasNextPage,
              endCursor: data.products.pageInfo.endCursor,
            },
      };
    },

    async getByHandle(handle: string): Promise<Product | null> {
      const data = await fetcher<ProductData>(PRODUCT_BY_HANDLE_QUERY, {
        handle,
      });
      const product = data.product ? normalizeProduct(data.product) : null;
      if (!product) return null;

      const siblings = await products.list({
        first: 8,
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
      const results = await Promise.all(handles.map(products.getByHandle));
      return results.filter((product): product is Product => product !== null);
    },

    async getRelated(handle: string, limit = 4): Promise<Product[]> {
      const product = await products.getByHandle(handle);
      if (!product) return [];
      const siblings = await products.list({
        first: limit + 1,
        category: product.category,
      });
      return siblings.items
        .filter(
          (candidate) =>
            candidate.handle !== handle &&
            candidate.category === product.category,
        )
        .slice(0, limit);
    },
  };

  const collections: CollectionRepository = {
    async list(): Promise<Collection[]> {
      const remote = await fetcher<CollectionsData>(COLLECTIONS_QUERY, {
        first: 20,
      });
      const catalogue = await products.list({ first: 50 });

      return collectionSeeds.map((seed) => {
        const match = remote.collections.nodes.find((node) =>
          seed.sourceCollectionHandles.includes(node.handle),
        );
        const productCount = catalogue.items.filter(
          (product) => product.category === seed.handle,
        ).length;

        if (match) {
          const normalized = normalizeCollection(match, productCount);
          return {
            ...normalized,
            handle: seed.handle,
            title: seed.title,
            description: seed.description,
            sourceCollectionHandles: seed.sourceCollectionHandles,
          };
        }

        return {
          id: `local:${seed.handle}`,
          handle: seed.handle,
          title: seed.title,
          description: seed.description,
          image: null,
          productCount,
          sourceCollectionHandles: seed.sourceCollectionHandles,
          isSampleData: true,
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
      return products.list({
        ...query,
        collection: handle as CategoryId,
      });
    },
  };

  const search: SearchService = {
    async query(term: string, limit = 8): Promise<SearchResult[]> {
      if (!term.trim()) return [];

      const data = await fetcher<PredictiveData>(PREDICTIVE_SEARCH_QUERY, {
        query: term,
      });
      const results = data.predictiveSearch.products
        .slice(0, limit)
        .map((product) => ({
          handle: product.handle,
          title: product.title,
          vendor: product.vendor,
          description: product.description,
        }));

      if (results.length > 0) return results;

      const fallback = await products.list({ first: limit, search: term });
      return fallback.items.map((product) => ({
        handle: product.handle,
        title: product.title,
        vendor: product.vendor,
        description: product.description,
      }));
    },
  };

  return { products, collections, search };
}
