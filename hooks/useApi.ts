"use client";

import { useCallback, useState } from "react";
import { ApiError } from "@/lib/api";

export function useApi<TArgs extends unknown[], TResult>(
  apiFn: (...args: TArgs) => Promise<TResult>,
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const execute = useCallback(
    async (...args: TArgs) => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiFn(...args);
        return result;
      } catch (err) {
        const typedError = err as ApiError;
        setError(typedError);
        throw typedError;
      } finally {
        setLoading(false);
      }
    },
    [apiFn],
  );

  return {
    execute,
    loading,
    error,
    setError,
  };
}