import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createCollectionService(adapter: CommerceAdapter) {
  return {
    list: adapter.collections.list,
    getByHandle: adapter.collections.getByHandle,
    getProducts: adapter.collections.getProducts,
  };
}
