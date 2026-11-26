import type { CartLineInput } from "~/commerce/models/cart";
import type { Product, ProductVariant } from "~/commerce/models/product";
import { useCartStore } from "~/store/cart";

type CartStore = typeof useCartStore;

export function createCartService(store: CartStore = useCartStore) {
  function addProduct(
    product: Product,
    variant: ProductVariant,
    quantity = 1,
  ): boolean {
    if (!product.available || !variant.available) return false;

    const line: CartLineInput = {
      productHandle: product.handle,
      variantId: variant.id,
      title: product.title,
      variantTitle: variant.title,
      imageUrl: product.images[0]?.url ?? null,
      unitPrice: variant.price,
      quantity,
      available: variant.available,
    };

    store.getState().add(line);
    return true;
  }

  function addProducts(products: Product[]): number {
    let added = 0;
    for (const product of products) {
      const variant = product.variants.find((item) => item.available);
      if (variant && addProduct(product, variant, 1)) added += 1;
    }
    return added;
  }

  return { addProduct, addProducts };
}

export const cartService = createCartService();
