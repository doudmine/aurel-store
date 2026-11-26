import { commerce } from "~/commerce";
import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createSearchService(adapter: CommerceAdapter = commerce) {
  return {
    query: adapter.search.query,
  };
}

export const searchService = createSearchService();
