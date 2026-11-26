import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { browserStorage } from "~/lib/client-storage";

type WishlistState = {
  handles: string[];
  add: (handle: string) => void;
  remove: (handle: string) => void;
  toggle: (handle: string) => void;
  clear: () => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      handles: [],
      add: (handle) =>
        set((state) => ({
          handles: state.handles.includes(handle)
            ? state.handles
            : [...state.handles, handle],
        })),
      remove: (handle) =>
        set((state) => ({
          handles: state.handles.filter((item) => item !== handle),
        })),
      toggle: (handle) =>
        set((state) => ({
          handles: state.handles.includes(handle)
            ? state.handles.filter((item) => item !== handle)
            : [...state.handles, handle],
        })),
      clear: () => set({ handles: [] }),
    }),
    {
      name: "aurel-wishlist",
      version: 1,
      storage: createJSONStorage(browserStorage),
      partialize: (state) => ({ handles: state.handles }),
    },
  ),
);
