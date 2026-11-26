import type { ReactNode } from "react";

import { EmptyState } from "~/components/ui/EmptyState";
import {
  ProductCard,
  type ProductCardData,
} from "~/components/commerce/ProductCard";

type ProductGridProps = {
  products: ProductCardData[];
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
};

export function ProductGrid({
  products,
  emptyTitle = "No products found.",
  emptyDescription = "Try adjusting your filters or searching for another component.",
  emptyAction,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.handle} product={product} />
      ))}
    </div>
  );
}
