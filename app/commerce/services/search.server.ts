import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createSearchService(adapter: CommerceAdapter) {
  return {
    query: adapter.search.query,
  };
}
