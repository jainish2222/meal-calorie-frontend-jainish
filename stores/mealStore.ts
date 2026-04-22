"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CalorieResult, MealHistoryItem } from "@/types";

interface MealState {
  lastResult: CalorieResult | null;
  history: MealHistoryItem[];
  setLastResult: (result: CalorieResult) => void;
  addToHistory: (result: CalorieResult) => void;
  clearHistory: () => void;
}

export const useMealStore = create<MealState>()(
  persist(
    (set) => ({
      lastResult: null,
      history: [],

      setLastResult: (result) =>
        set({
          lastResult: result,
        }),

      addToHistory: (result) =>
        set((state) => ({
          lastResult: result,
          history: [
            {
              id: crypto.randomUUID(),
              searchedAt: new Date().toISOString(),
              result,
            },
            ...state.history,
          ].slice(0, 10),
        })),

      clearHistory: () =>
        set({
          history: [],
        }),
    }),
    {
      name: "xp-meal-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);