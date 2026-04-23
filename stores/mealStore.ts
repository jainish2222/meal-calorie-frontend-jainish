"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CalorieResult, MealHistoryItem } from "@/types";

interface MealState {
  currentUserId: string | null;
  lastResult: CalorieResult | null;
  historyByUser: Record<string, MealHistoryItem[]>;

  setCurrentUser: (userId: string | null) => void;
  setLastResult: (result: CalorieResult) => void;
  addToHistory: (result: CalorieResult) => void;
  clearHistory: () => void;
}

export const useMealStore = create<MealState>()(
  persist(
    (set, get) => ({
      currentUserId: null,
      lastResult: null,
      historyByUser: {},

      setCurrentUser: (userId) =>
        set({
          currentUserId: userId,
        }),

      setLastResult: (result) =>
        set({
          lastResult: result,
        }),

      addToHistory: (result) => {
        const { currentUserId, historyByUser } = get();

        if (!currentUserId) return;

        const userHistory = historyByUser[currentUserId] || [];

        const newItem: MealHistoryItem = {
          id: crypto.randomUUID(),
          searchedAt: new Date().toISOString(),
          result,
        };

        set({
          lastResult: result,
          historyByUser: {
            ...historyByUser,
            [currentUserId]: [newItem, ...userHistory].slice(0, 10),
          },
        });
      },

      clearHistory: () => {
        const { currentUserId, historyByUser } = get();

        if (!currentUserId) return;

        set({
          historyByUser: {
            ...historyByUser,
            [currentUserId]: [],
          },
        });
      },
    }),
    {
      name: "xp-meal-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);