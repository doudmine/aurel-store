import { selectCart, useCartStore } from "~/store/cart";

export function useCart() {
  const lines = useCartStore((state) => state.lines);
  const add = useCartStore((state) => state.add);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const remove = useCartStore((state) => state.remove);
  const clear = useCartStore((state) => state.clear);

  return {
    ...selectCart(lines),
    add,
    updateQuantity,
    remove,
    clear,
  };
}
