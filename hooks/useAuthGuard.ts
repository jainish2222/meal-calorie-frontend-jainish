"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/authStore";

export function useAuthGuard() {
  const router = useRouter();
  const { token, hasHydrated } = useAuthStore();

  useEffect(() => {
    if (!hasHydrated) return;

    if (!token) {
      router.replace(ROUTES.LOGIN);
    }
  }, [token, hasHydrated, router]);

  return {
    isAuthorized: !!token,
    isReady: hasHydrated,
  };
}