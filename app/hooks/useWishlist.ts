import { useWishlistStore } from "~/store/wishlist";

export function useWishlist() {
  const handles = useWishlistStore((state) => state.handles);
  const add = useWishlistStore((state) => state.add);
  const remove = useWishlistStore((state) => state.remove);
  const toggle = useWishlistStore((state) => state.toggle);
  const clear = useWishlistStore((state) => state.clear);

  return {
    handles,
    has: (handle: string) => handles.includes(handle),
    add,
    remove,
    toggle,
    clear,
  };
}
