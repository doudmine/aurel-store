import { useWishlistStore } from "~/store/wishlist";

export function createWishlistService(store = useWishlistStore) {
  return {
    has: (handle: string) => store.getState().handles.includes(handle),
    toggle: (handle: string) => store.getState().toggle(handle),
    clear: () => store.getState().clear(),
  };
}

export const wishlistService = createWishlistService();
