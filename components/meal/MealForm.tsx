"use client";

import { memo, useEffect, useState } from "react";
import { Loader2, Search, Sparkles } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ApiError, getCalories } from "@/lib/api";
import {
  mealSchema,
  type MealFormInput,
  type MealFormValues,
} from "@/lib/validations";
import { useMealStore } from "@/stores/mealStore";
import type { CalorieResult } from "@/types";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MealFormProps {
  onSuccess: (result: CalorieResult) => void;
}

function MealFormComponent({ onSuccess }: MealFormProps) {
  const addToHistory = useMealStore((state) => state.addToHistory);

  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [retryAfter, setRetryAfter] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MealFormInput, unknown, MealFormValues>({
  resolver: zodResolver(mealSchema),
  defaultValues: {
    dish_name: "",
    servings: 1,
  },
});

  useEffect(() => {
    if (!retryAfter || retryAfter <= 0) return;

    const interval = window.setInterval(() => {
      setRetryAfter((current) => {
        if (!current || current <= 1) {
          window.clearInterval(interval);
          return null;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [retryAfter]);

  async function onSubmit(values: MealFormValues) {
    setServerError(null);
    setServerSuccess(null);
    setRetryAfter(null);

    const safeValues = {
      ...values,
      servings: Math.min(100, Math.max(1, values.servings)),
    };

    try {
      const result = await getCalories(safeValues);

      addToHistory(result);
      onSuccess(result);
      setServerSuccess("Calories calculated successfully.");
      reset(safeValues);
    } catch (error) {
      const apiError = error as ApiError;

      switch (apiError.statusCode) {
        case 404:
          setServerError(
            "Dish not found. Try a more specific name like grilled salmon or paneer butter masala.",
          );
          return;
        case 422:
          setServerError(
            "We found the food, but calorie data is not available for it.",
          );
          return;
        case 429:
          setRetryAfter(apiError.retryAfter ?? null);
          setServerError(
            apiError.retryAfter
              ? `Too many requests. Try again in ${apiError.retryAfter} seconds.`
              : "Too many requests. Please try again later.",
          );
          return;
        case 500:
          setServerError("Server error while calculating calories. Please try again.");
          return;
        default:
          setServerError(apiError.message || "Failed to fetch calorie data.");
      }
    }
  }

  const isRateLimited = retryAfter !== null && retryAfter > 0;

  return (
    <section className="w-full max-w-md">
      <div className="mb-6">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-lime-300 bg-lime-100 px-3 py-1.5 text-xs font-medium text-lime-900 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-300">
          <Sparkles className="h-3.5 w-3.5" />
          Fast calorie lookup
        </div>

        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Search meal calories
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
          Enter a dish name and number of servings to get calories and macronutrients.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-2xl border border-slate-300 bg-white/80 p-5 backdrop-blur-sm dark:border-slate-800 dark:bg-black/80"
      >
        {serverError ? (
          <Alert variant="destructive" className="rounded-2xl" aria-live="polite">
            <AlertTitle>Unable to fetch calories</AlertTitle>
            <AlertDescription>
              {isRateLimited
                ? `Rate limit exceeded. Please retry in ${retryAfter} seconds.`
                : serverError}
            </AlertDescription>
          </Alert>
        ) : null}

        {serverSuccess ? (
          <Alert
            className="rounded-2xl border border-lime-300 bg-lime-50 text-lime-900 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-200"
            aria-live="polite"
          >
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{serverSuccess}</AlertDescription>
          </Alert>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="dish_name">Dish name</Label>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
            <Input
              id="dish_name"
              autoComplete="off"
              placeholder="e.g. chicken biryani"
              className="h-12 rounded-2xl border border-slate-300 bg-white pl-10 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500"
              {...register("dish_name")}
              aria-invalid={Boolean(errors.dish_name)}
            />
          </div>

          {errors.dish_name ? (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors.dish_name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="servings">Servings</Label>
          <Input
            id="servings"
            type="number"
            min={1}
            max={100}
            step={1}
            inputMode="numeric"
            className="h-12 rounded-2xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-white dark:placeholder:text-slate-500"
            {...register("servings", { valueAsNumber: true })}
            aria-invalid={Boolean(errors.servings)}
          />

          {errors.servings ? (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors.servings.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting || isRateLimited}
          className="h-12 w-full rounded-2xl bg-purple-600 text-sm font-semibold text-white hover:bg-purple-700"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Calculating...
            </>
          ) : isRateLimited ? (
            `Try again in ${retryAfter}s`
          ) : (
            "Get calories"
          )}
        </Button>
      </form>
    </section>
  );
}

export const MealForm = memo(MealFormComponent);