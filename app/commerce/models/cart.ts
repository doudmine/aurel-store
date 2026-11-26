import type { Money } from "~/commerce/models/common";

export type CartLineInput = {
  productHandle: string;
  variantId: string;
  title: string;
  variantTitle: string;
  imageUrl: string | null;
  unitPrice: Money;
  quantity: number;
  available: boolean;
};

export type CartLine = CartLineInput & {
  id: string;
};

export type Cart = {
  lines: CartLine[];
  subtotal: Money;
  totalQuantity: number;
};
