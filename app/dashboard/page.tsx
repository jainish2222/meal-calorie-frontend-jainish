"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  Flame,
  History,
  Sparkles,
  UserCircle2,
} from "lucide-react";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { useAuthStore } from "@/stores/authStore";
import { useMealStore } from "@/stores/mealStore";
import { ROUTES } from "@/constants/routes";
import { formatName } from "@/lib/utils";

import { MealHistoryTable } from "@/components/meal/MealHistoryTable";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { isReady, isAuthorized } = useAuthGuard();

  const user = useAuthStore((state) => state.user);

  const currentUserId = useMealStore((state) => state.currentUserId);
  const historyByUser = useMealStore((state) => state.historyByUser);

  const history = currentUserId ? historyByUser[currentUserId] || [] : [];
  const historyCount = history.length;
  
  const fullName = useMemo(
    () => formatName(user?.first_name, user?.last_name) || "User",
    [user?.first_name, user?.last_name],
  );

  if (!isReady) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="rounded-[32px] border border-slate-300 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/50 md:p-8">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
      <section className="overflow-hidden rounded-[32px] border border-slate-300 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/50 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-300 bg-lime-100 px-4 py-2 text-sm font-medium text-lime-900 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-300">
              <Sparkles className="h-4 w-4" />
              Smarter nutrition tracking
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl xl:text-5xl">
              Hello,{" "}
              <span className="text-purple-600 dark:text-purple-400">
                {fullName}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">
              Search meal calories, review macronutrients, and keep your recent
              nutrition lookups in one place.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-full bg-purple-600 px-5 text-white hover:bg-purple-700"
              >
                <Link href={ROUTES.CALORIES}>
                  Start calorie lookup
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <div className="inline-flex h-11 items-center rounded-full border border-slate-300 bg-slate-50 px-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                Track meals faster with a clean workflow
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl border border-slate-300 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/60">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-100 text-lime-700 dark:bg-lime-500/15 dark:text-lime-300">
                <UserCircle2 className="h-5 w-5" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Signed in as
              </p>
              <p className="mt-1 break-all text-base font-semibold text-slate-900 dark:text-white">
                {user?.email}
              </p>
            </div>

            <div className="rounded-3xl bg-purple-600 p-5 text-white shadow-[0_12px_30px_rgba(124,58,237,0.28)]">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                <History className="h-5 w-5" />
              </div>
              <p className="text-sm text-purple-100">Meal history entries</p>
              <p className="mt-1 text-3xl font-bold">{historyCount}</p>
            </div>

            <aside className="rounded-3xl border border-lime-300 bg-lime-100 p-5 dark:border-lime-500/20 dark:bg-lime-500/10 sm:col-span-2 lg:block">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-200 text-lime-800 dark:bg-lime-500/20 dark:text-lime-300">
                <Flame className="h-5 w-5" />
              </div>
              <p className="text-sm text-lime-800 dark:text-lime-300">
                Quick tip
              </p>
              <p className="mt-1 text-sm font-medium text-lime-900 dark:text-lime-200">
                Search specific dish names like “paneer tikka” or “grilled
                salmon” for more accurate results.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="mt-8" aria-labelledby="meal-history-heading">
        <div className="mb-4">
          <h2
            id="meal-history-heading"
            className="text-xl font-semibold text-slate-900 dark:text-white"
          >
            Recent meal history
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Review your latest calorie lookups and nutrition results.
          </p>
        </div>

        <MealHistoryTable />
      </section>
    </main>
  );
}