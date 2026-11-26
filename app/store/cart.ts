import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { browserStorage } from "~/lib/client-storage";
import type { Cart, CartLine, CartLineInput } from "~/commerce/models/cart";
import type { Money } from "~/commerce/models/common";

const MAX_QUANTITY = 99;

function calculateSubtotal(lines: CartLine[]): Money {
  const currencyCode = lines[0]?.unitPrice.currencyCode ?? "USD";
  const amount = lines.reduce(
    (total, line) => total + line.unitPrice.amount * line.quantity,
    0,
  );
  return { amount: Math.round(amount * 100) / 100, currencyCode };
}

export function selectCart(lines: CartLine[]): Cart {
  return {
    lines,
    subtotal: calculateSubtotal(lines),
    totalQuantity: lines.reduce((total, line) => total + line.quantity, 0),
  };
}

type CartState = {
  lines: CartLine[];
  add: (input: CartLineInput) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  remove: (lineId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (input) =>
        set((state) => {
          const existing = state.lines.find(
            (line) => line.variantId === input.variantId,
          );
          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.variantId === input.variantId
                  ? {
                      ...line,
                      quantity: Math.min(
                        MAX_QUANTITY,
                        line.quantity + input.quantity,
                      ),
                    }
                  : line,
              ),
            };
          }

          return {
            lines: [
              ...state.lines,
              {
                ...input,
                id: input.variantId,
                quantity: Math.max(1, Math.min(MAX_QUANTITY, input.quantity)),
              },
            ],
          };
        }),
      updateQuantity: (lineId, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((line) => line.id !== lineId)
              : state.lines.map((line) =>
                  line.id === lineId
                    ? {
                        ...line,
                        quantity: Math.min(MAX_QUANTITY, quantity),
                      }
                    : line,
                ),
        })),
      remove: (lineId) =>
        set((state) => ({
          lines: state.lines.filter((line) => line.id !== lineId),
        })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "aurel-cart",
      version: 1,
      storage: createJSONStorage(browserStorage),
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);
