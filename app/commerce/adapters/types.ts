import type { Paginated } from "~/commerce/models/common";
import type { Collection } from "~/commerce/models/collection";
import type {
  Product,
  ProductQuery,
  SearchResult,
} from "~/commerce/models/product";

export interface ProductRepository {
  list(query?: ProductQuery): Promise<Paginated<Product>>;
  getByHandle(handle: string): Promise<Product | null>;
  getManyByHandles(handles: string[]): Promise<Product[]>;
  getRelated(handle: string, limit?: number): Promise<Product[]>;
}

export interface CollectionRepository {
  list(): Promise<Collection[]>;
  getByHandle(handle: string): Promise<Collection | null>;
  getProducts(
    handle: string,
    query?: ProductQuery,
  ): Promise<Paginated<Product>>;
}

export interface SearchService {
  query(term: string, limit?: number): Promise<SearchResult[]>;
}

export interface CommerceAdapter {
  products: ProductRepository;
  collections: CollectionRepository;
  search: SearchService;
}

export type GraphQLFetcher = <T>(
  query: string,
  variables?: Record<string, unknown>,
) => Promise<T>;
