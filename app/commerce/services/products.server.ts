import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createProductService(adapter: CommerceAdapter) {
  return {
    list: adapter.products.list,
    getByHandle: adapter.products.getByHandle,
    getManyByHandles: adapter.products.getManyByHandles,
    getRelated: adapter.products.getRelated,
  };
}
