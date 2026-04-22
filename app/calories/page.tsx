"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import type { CalorieResult } from "@/types";
import { MealForm } from "@/components/meal/MealForm";
import { ResultCard } from "@/components/meal/ResultCard";
import { useMealStore } from "@/stores/mealStore";

export default function CaloriesPage() {
  const { isReady, isAuthorized } = useAuthGuard();
  const { lastResult } = useMealStore();
  const [result, setResult] = useState<CalorieResult | null>(lastResult);

  if (!isReady || !isAuthorized) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm">
          <Sparkles className="h-4 w-4 text-primary" />
          USDA-powered calorie lookup
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          Meal calorie calculator
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
          Search for any meal or dish, choose the number of servings, and instantly
          view calories plus macronutrients.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <MealForm onSuccess={setResult} />

        <div>
          {result ? (
            <ResultCard result={result} />
          ) : (
            <div className="flex min-h-[420px] items-center justify-center rounded-3xl border border-dashed bg-card/60 p-8 text-center shadow-sm">
              <div>
                <h3 className="text-xl font-semibold">No result yet</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Search for a dish like macaroni and cheese, grilled salmon,
                  paneer butter masala, or avocado toast to see the nutrition card here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}