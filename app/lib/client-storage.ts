import type { StateStorage } from "zustand/middleware";

const serverStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

/** localStorage on the client, a no-op store during SSR. */
export function browserStorage(): StateStorage {
  return typeof window === "undefined" ? serverStorage : window.localStorage;
}
