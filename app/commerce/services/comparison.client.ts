import { useComparisonStore } from "~/store/comparison";

export function createComparisonService(store = useComparisonStore) {
  return {
    has: (handle: string) => store.getState().handles.includes(handle),
    toggle: (handle: string) => store.getState().toggle(handle),
    clear: () => store.getState().clear(),
    getHandles: () => store.getState().handles,
  };
}

export const comparisonService = createComparisonService();
