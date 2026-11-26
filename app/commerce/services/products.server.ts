import { commerce } from "~/commerce";
import type { CommerceAdapter } from "~/commerce/adapters/types";

export function createProductService(adapter: CommerceAdapter = commerce) {
  return {
    list: adapter.products.list,
    getByHandle: adapter.products.getByHandle,
    getManyByHandles: adapter.products.getManyByHandles,
    getRelated: adapter.products.getRelated,
  };
}

export const productService = createProductService();
