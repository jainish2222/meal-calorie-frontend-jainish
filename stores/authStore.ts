"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User } from "@/types";
import { useMealStore } from "./mealStore";

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  setAuth: (payload: { token: string; user: User }) => void;
  logout: () => void;
  setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      hasHydrated: false,

      setAuth: ({ token, user }) => {
        useMealStore.getState().setCurrentUser(String(user.id));

        set({
          token,
          user,
          isAuthenticated: true,
        });
      },

      logout: () => {
        useMealStore.getState().setCurrentUser(null);

        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },

      setHasHydrated: (value) =>
        set({
          hasHydrated: value,
        }),
    }),
    {
      name: "xp-auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.user?.id) {
          useMealStore.getState().setCurrentUser(String(state.user.id));
        }

        state?.setHasHydrated(true);
      },
    },
  ),
);