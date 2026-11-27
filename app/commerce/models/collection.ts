import type { ProductImage } from "~/commerce/models/common";
import type { CategoryId } from "~/commerce/models/product";

export type Collection = {
  id: string;
  handle: CategoryId;
  title: string;
  description: string;
  image: ProductImage | null;
  productCount: number;
  sourceCollectionHandles: string[];
  isSampleData: boolean;
};
