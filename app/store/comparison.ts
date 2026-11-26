import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { browserStorage } from "~/lib/client-storage";

export const MAX_COMPARISON_ITEMS = 4;

type ComparisonState = {
  handles: string[];
  add: (handle: string) => void;
  remove: (handle: string) => void;
  toggle: (handle: string) => void;
  clear: () => void;
};

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set) => ({
      handles: [],
      add: (handle) =>
        set((state) => ({
          handles: state.handles.includes(handle) ||
          state.handles.length >= MAX_COMPARISON_ITEMS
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
            : state.handles.length >= MAX_COMPARISON_ITEMS
              ? state.handles
              : [...state.handles, handle],
        })),
      clear: () => set({ handles: [] }),
    }),
    {
      name: "aurel-comparison",
      version: 1,
      storage: createJSONStorage(browserStorage),
      partialize: (state) => ({ handles: state.handles }),
    },
  ),
);
