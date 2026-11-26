import { useComparisonStore } from "~/store/comparison";

export function useComparison() {
  const handles = useComparisonStore((state) => state.handles);
  const add = useComparisonStore((state) => state.add);
  const remove = useComparisonStore((state) => state.remove);
  const toggle = useComparisonStore((state) => state.toggle);
  const clear = useComparisonStore((state) => state.clear);

  return {
    handles,
    has: (handle: string) => handles.includes(handle),
    add,
    remove,
    toggle,
    clear,
  };
}
