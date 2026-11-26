import { beforeEach, describe, expect, it } from "vitest";

import { MAX_COMPARISON_ITEMS, useComparisonStore } from "~/store/comparison";
import { useWishlistStore } from "~/store/wishlist";

describe("wishlist store", () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.getState().clear();
  });

  it("toggles handles without duplicates", () => {
    const store = useWishlistStore.getState();
    store.add("speaker");
    store.add("speaker");
    expect(useWishlistStore.getState().handles).toEqual(["speaker"]);

    store.toggle("speaker");
    expect(useWishlistStore.getState().handles).toEqual([]);

    store.add("amp");
    store.remove("speaker");
    expect(useWishlistStore.getState().handles).toEqual(["amp"]);
  });

  it("persists handles", () => {
    useWishlistStore.getState().add("speaker");
    const stored = JSON.parse(localStorage.getItem("aurel-wishlist") ?? "{}");
    expect(stored.state.handles).toEqual(["speaker"]);
  });
});

describe("comparison store", () => {
  beforeEach(() => {
    localStorage.clear();
    useComparisonStore.getState().clear();
  });

  it("limits comparisons to four products", () => {
    const store = useComparisonStore.getState();
    for (let index = 0; index < 6; index += 1) {
      store.add(`product-${index}`);
    }

    expect(useComparisonStore.getState().handles).toHaveLength(
      MAX_COMPARISON_ITEMS,
    );
  });

  it("removes and clears selections", () => {
    const store = useComparisonStore.getState();
    store.add("a");
    store.add("b");
    store.remove("a");
    expect(useComparisonStore.getState().handles).toEqual(["b"]);

    store.clear();
    expect(useComparisonStore.getState().handles).toEqual([]);
  });
});
