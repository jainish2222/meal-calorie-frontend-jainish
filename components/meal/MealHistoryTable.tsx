"use client";

import { memo } from "react";
import { History, Trash2 } from "lucide-react";

import { useMealStore } from "@/stores/mealStore";
import { formatDateTime } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { MealHistoryItem } from "@/types";

const EMPTY_HISTORY: MealHistoryItem[] = [];

function MealHistoryTableComponent() {
  const currentUserId = useMealStore((state) => state.currentUserId);
  const historyByUser = useMealStore((state) => state.historyByUser);
  const clearHistory = useMealStore((state) => state.clearHistory);

  const history = currentUserId ? historyByUser[currentUserId] || EMPTY_HISTORY : EMPTY_HISTORY;

  if (history.length === 0) {
    return (
      <section className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-950/40">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-lime-700 dark:bg-lime-500/10 dark:text-lime-300">
          <History className="h-6 w-6" />
        </div>

        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          No meal searches yet
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Search for a dish on the Calories page and your recent nutrition lookups
          will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-300 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/50">
      <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recent meal searches
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your last {history.length} nutrition lookups
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full border-slate-300 bg-white text-slate-700 hover:bg-lime-50 hover:text-lime-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-lime-500/10 dark:hover:text-lime-300"
          onClick={clearHistory}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Clear history
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-200 dark:border-slate-800">
              <TableHead>Dish</TableHead>
              <TableHead>Servings</TableHead>
              <TableHead>Calories / serving</TableHead>
              <TableHead>Total calories</TableHead>
              <TableHead>Searched at</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {history.map((item) => (
              <TableRow
                key={item.id}
                className="border-slate-200 transition-colors hover:bg-purple-50/60 dark:border-slate-800 dark:hover:bg-slate-900/60"
              >
                <TableCell className="font-semibold capitalize text-slate-900 dark:text-white">
                  {item.result.dish_name}
                </TableCell>
                <TableCell className="text-slate-700 dark:text-slate-300">
                  {item.result.servings}
                </TableCell>
                <TableCell className="text-slate-700 dark:text-slate-300">
                  {item.result.calories_per_serving}
                </TableCell>
                <TableCell className="font-semibold text-purple-700 dark:text-purple-300">
                  {item.result.total_calories}
                </TableCell>
                <TableCell className="text-slate-500 dark:text-slate-400">
                  {formatDateTime(item.searchedAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

export const MealHistoryTable = memo(MealHistoryTableComponent);