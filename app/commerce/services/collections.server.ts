import { commerce } from "~/commerce";
import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createCollectionService(adapter: CommerceAdapter = commerce) {
  return {
    list: adapter.collections.list,
    getByHandle: adapter.collections.getByHandle,
    getProducts: adapter.collections.getProducts,
  };
}

export const collectionService = createCollectionService();
