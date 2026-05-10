"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ServiceKey } from "./services";

export type CartItem = {
  id: string;
  service: ServiceKey;
  serviceTitle: string;
  monasteryId?: string;
  monasteryName?: string;
  iconId?: string;
  iconName?: string;
  names: string[];
  intentionType: "health" | "repose";
  comment?: string;
  durationDays?: number;
  price: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "id">) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) =>
        set((s) => ({
          items: [
            ...s.items,
            { ...item, id: Math.random().toString(36).slice(2) },
          ],
        })),
      remove: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.price, 0),
    }),
    { name: "svyata-treba-cart" }
  )
);
