"use client";

import { memo, useMemo, useState } from "react";
import type { ComponentType } from "react";
import type { CalorieResult, Macronutrients } from "@/types";
import {
  BarChart3,
  CircleDashed,
  FileText,
  Flame,
  PieChart,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts";

interface ResultCardProps {
  result: CalorieResult;
}

type ViewMode = "simple" | "bars" | "radial" | "composition";

type MacroEntry = {
  key: keyof Macronutrients | "proteinLabel";
  label: string;
  shortLabel: string;
  value: number;
  color: string;
};

const MACRO_META = [
  {
    key: "protein",
    label: "Protein",
    shortLabel: "Protein",
    color: "#84CC16",
  },
  {
    key: "total_fat",
    label: "Total Fat",
    shortLabel: "Fat",
    color: "#7C3AED",
  },
  {
    key: "carbohydrates",
    label: "Carbohydrates",
    shortLabel: "Carbs",
    color: "#A78BFA",
  },
  {
    key: "fiber",
    label: "Fiber",
    shortLabel: "Fiber",
    color: "#10B981",
  },
  {
    key: "sugars",
    label: "Sugars",
    shortLabel: "Sugars",
    color: "#E879F9",
  },
  {
    key: "saturated_fat",
    label: "Saturated Fat",
    shortLabel: "Sat Fat",
    color: "#FBBF24",
  },
] as const;

const VIEW_BUTTONS: Array<{
  key: ViewMode;
  label: string;
  icon: ComponentType<{ className?: string }>;
  activeClass: string;
}> = [
  {
    key: "simple",
    label: "Simple",
    icon: FileText,
    activeClass: "bg-purple-600 text-white shadow-md",
  },
  {
    key: "bars",
    label: "Bars",
    icon: BarChart3,
    activeClass: "bg-lime-500 text-black shadow-md",
  },
  {
    key: "radial",
    label: "Radial",
    icon: CircleDashed,
    activeClass: "bg-purple-600 text-white shadow-md",
  },
  {
    key: "composition",
    label: "Composition",
    icon: PieChart,
    activeClass: "bg-lime-500 text-black shadow-md",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: "easeOut" as const },
};

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function getMacroEntries(values: Macronutrients): MacroEntry[] {
  return MACRO_META.map((item) => ({
    ...item,
    value: values[item.key] ?? 0,
  })).filter((item) => item.value > 0);
}

const GlowBackground = memo(function GlowBackground() {
  return (
    <>
      <motion.div
        aria-hidden
        animate={{
          x: [0, 14, -8, 0],
          y: [0, -10, 8, 0],
          scale: [1, 1.05, 0.98, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-16 -right-12 h-40 w-40 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/20"
      />
      <motion.div
        aria-hidden
        animate={{
          x: [0, -12, 10, 0],
          y: [0, 8, -10, 0],
          scale: [1, 0.96, 1.04, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-lime-500/15 blur-3xl dark:bg-lime-500/20"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(132,204,22,0.10),transparent_34%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100 dark:bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.14),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(132,204,22,0.12),transparent_34%)]" />
      <div className="absolute inset-0 bg-white/0 transition-colors duration-500 group-hover:bg-white/40 dark:group-:bg-white/[0.04]" />
    </>
  );
});

const StatCard = memo(function StatCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string | number;
  tone?: "default" | "purple" | "lime";
}) {
  const toneClass =
    tone === "purple"
      ? "bg-purple-50/90 dark:bg-purple-500/10"
      : tone === "lime"
        ? "bg-lime-50/90 dark:bg-lime-500/10"
        : "bg-white/80 dark:bg-slate-900/70";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "rounded-2xl border border-slate-200/70 px-4 py-4 shadow-sm dark:border-slate-800",
        toneClass,
      )}
    >
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </p>
    </motion.div>
  );
});

const MacroList = memo(function MacroList({
  title,
  values,
}: {
  title: string;
  values: Macronutrients;
}) {
  const entries = useMemo(() => getMacroEntries(values), [values]);

  if (!entries.length) return null;

  return (
    <motion.section
      {...fadeUp}
      className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-black"
      aria-labelledby={`${title}-heading`}
    >
      {/* <GlowBackground /> */}

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3
            id={`${title}-heading`}
            className="text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
          >
            {title}
          </h3>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-xs text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/6 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5" />
            Detailed
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {entries.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 backdrop-blur-xl transition-all duration-300 hover:bg-white/90 hover:shadow-[0_12px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/9"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
              </div>

              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {formatValue(item.value)} g
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
});

const caloriesBarChartConfig = {
  value: {
    label: "Calories",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const macroBarChartConfig = {
  value: {
    label: "Grams",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const radialChartConfig = {
  value: {
    label: "Calories",
  },
} satisfies ChartConfig;

const macroRadialChartConfig = {
  value: {
    label: "Grams",
  },
} satisfies ChartConfig;

const radarChartConfig = {
  value: {
    label: "Macros",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const CaloriesBarChart = memo(function CaloriesBarChart({
  result,
}: {
  result: CalorieResult;
}) {
  const chartData = useMemo(
    () => [
      { label: "Per Serving", value: result.calories_per_serving },
      { label: "Total", value: result.total_calories },
    ],
    [result.calories_per_serving, result.total_calories],
  );

  return (
    <Card className="border-slate-200/70 dark:border-slate-800">
      <CardHeader>
        <CardTitle>Calories comparison</CardTitle>
        <CardDescription>Per serving vs total calories</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={caloriesBarChartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ right: 20 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="label"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={90}
            />
            <XAxis dataKey="value" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="value" radius={8}>
              <Cell fill="#84CC16" />
              <Cell fill="#7C3AED" />
              <LabelList
                dataKey="value"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        Showing calorie totals for this meal
      </CardFooter>
    </Card>
  );
});

const MacroBarChart = memo(function MacroBarChart({
  title,
  values,
}: {
  title: string;
  values: Macronutrients;
}) {
  const chartData = useMemo(
    () =>
      getMacroEntries(values).map((item) => ({
        macro: item.shortLabel,
        value: item.value,
        fill: item.color,
      })),
    [values],
  );

  if (!chartData.length) return null;

  return (
    <Card className="border-slate-200/70 dark:border-slate-800">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Macronutrient breakdown in grams</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={macroBarChartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ right: 16 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="macro"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={80}
            />
            <XAxis dataKey="value" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="value" radius={6}>
              {chartData.map((item) => (
                <Cell key={item.macro} fill={item.fill} />
              ))}
              <LabelList
                dataKey="value"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
});

const CaloriesRadialChart = memo(function CaloriesRadialChart({
  result,
}: {
  result: CalorieResult;
}) {
  const chartData = useMemo(
    () => [
      {
        name: "Per Serving",
        value: result.calories_per_serving,
        fill: "#84CC16",
      },
      {
        name: "Remaining",
        value: Math.max(result.total_calories - result.calories_per_serving, 0),
        fill: "rgba(124,58,237,0.20)",
      },
    ],
    [result.calories_per_serving, result.total_calories],
  );

  return (
    <Card className="flex flex-col border-slate-200/70 dark:border-slate-800">
      <CardHeader className="items-center pb-0">
        <CardTitle>Calories per serving</CardTitle>
        <CardDescription>Relative to total calories</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={radialChartConfig}
          className="mx-auto aspect-square max-h-[260px]"
        >
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={-270}
            innerRadius={70}
            outerRadius={110}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="name" />}
            />
            <RadialBar dataKey="value" background cornerRadius={10} />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="justify-center text-sm font-medium">
        {result.calories_per_serving} kcal per serving
      </CardFooter>
    </Card>
  );
});

const MacroRadialChart = memo(function MacroRadialChart({
  title,
  values,
}: {
  title: string;
  values: Macronutrients;
}) {
  const chartData = useMemo(
    () =>
      getMacroEntries(values).map((item) => ({
        macro: item.shortLabel,
        value: item.value,
        fill: item.color,
      })),
    [values],
  );

  if (!chartData.length) return null;

  return (
    <Card className="flex flex-col border-slate-200/70 dark:border-slate-800">
      <CardHeader className="items-center pb-0">
        <CardTitle>{title}</CardTitle>
        <CardDescription>Radial macro overview</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={macroRadialChartConfig}
          className="mx-auto aspect-square max-h-[280px]"
        >
          <RadialBarChart
            data={chartData}
            startAngle={-90}
            endAngle={270}
            innerRadius={30}
            outerRadius={115}
          >
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="macro" />}
            />
            <RadialBar dataKey="value" background>
              <LabelList
                position="insideStart"
                dataKey="macro"
                className="fill-white capitalize"
                fontSize={11}
              />
            </RadialBar>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
});

const MacroCompositionRadar = memo(function MacroCompositionRadar({
  title,
  values,
}: {
  title: string;
  values: Macronutrients;
}) {
  const chartData = useMemo(
    () =>
      getMacroEntries(values).map((item) => ({
        macro: item.shortLabel,
        value: item.value,
      })),
    [values],
  );

  if (!chartData.length) return null;

  return (
    <Card className="border-slate-200/70 dark:border-slate-800">
      <CardHeader className="items-center">
        <CardTitle>{title}</CardTitle>
        <CardDescription>Macro distribution by grams</CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={radarChartConfig}
          className="mx-auto aspect-square max-h-70"
        >
          <RadarChart data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="macro" />
            <PolarGrid />
            <Radar
              dataKey="value"
              fill="var(--color-value)"
              fillOpacity={0.45}
              stroke="var(--color-value)"
              dot={{ r: 4, fillOpacity: 1 }}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        Visual comparison of available nutrients
      </CardFooter>
    </Card>
  );
});

const IngredientPanel = memo(function IngredientPanel({
  result,
}: {
  result: CalorieResult;
}) {
  const hasMatchedFood = Boolean(result.matched_food);
  const hasBreakdown = Boolean(result.ingredient_breakdown?.length);

  if (!hasMatchedFood && !hasBreakdown) return null;

  return (
    <motion.section
      {...fadeUp}
      className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-black"
      aria-labelledby="matched-usda-food-heading"
    >
      {/* <GlowBackground /> */}

      <div className="relative z-10">
        <h3
          id="matched-usda-food-heading"
          className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300"
        >
          Matched USDA food
        </h3>

        {hasMatchedFood ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: "Name", value: result.matched_food?.name },
              { label: "FDC ID", value: result.matched_food?.fdc_id },
              { label: "Data Type", value: result.matched_food?.data_type },
              {
                label: "Published Date",
                value: result.matched_food?.published_date,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 backdrop-blur-xl transition-all duration-300 hover:border-purple-300/60 hover:bg-white/90 hover:shadow-[0_12px_30px_rgba(124,58,237,0.10)] dark:border-white/10 dark:bg-white/5 dark:hover:border-purple-400/30 dark:hover:bg-white/9 dark:hover:shadow-[0_12px_30px_rgba(124,58,237,0.16)]"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 wrap-break-word font-semibold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {hasBreakdown ? (
          <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/65 p-4 backdrop-blur-xl transition-all duration-300 group-hover:bg-white/80 dark:border-white/10 dark:bg-white/4 dark:group-hover:bg-white/6">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Ingredient breakdown
            </p>

            <div className="mt-3 space-y-3">
              {result.ingredient_breakdown?.map((item) => (
                <div
                  key={item.fdc_id}
                  className="rounded-2xl border border-slate-200/70 bg-white/60 px-4 py-3 transition-all duration-300 hover:border-lime-300/60 hover:bg-white/90 hover:shadow-[0_12px_28px_rgba(132,204,22,0.10)] dark:border-white/10 dark:bg-white/3 dark:hover:border-lime-400/30 dark:hover:bg-white/8 dark:hover:shadow-[0_12px_28px_rgba(132,204,22,0.12)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.serving_size}
                    </p>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
                    <span>Calories/100g: {item.calories_per_100g}</span>
                    <span>Protein: {item.macronutrients_per_100g.protein}g</span>
                    <span>Fat: {item.macronutrients_per_100g.total_fat}g</span>
                    <span>
                      Carbs: {item.macronutrients_per_100g.carbohydrates}g
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </motion.section>
  );
});

const NutritionViews = memo(function NutritionViews({
  result,
  mode,
}: {
  result: CalorieResult;
  mode: Exclude<ViewMode, "simple">;
}) {
  if (mode === "bars") {
    return (
      <div className="grid gap-4">
        <CaloriesBarChart result={result} />
        <MacroBarChart
          title="Per-serving macronutrients"
          values={result.macronutrients_per_serving}
        />
      </div>
    );
  }

  if (mode === "radial") {
    return (
      <div className="grid gap-4 lg:grid-cols-2">
        <CaloriesRadialChart result={result} />
        <MacroRadialChart
          title="Per-serving macros"
          values={result.macronutrients_per_serving}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <MacroCompositionRadar
        title="Per-serving macro composition"
        values={result.macronutrients_per_serving}
      />
    </div>
  );
});

function ResultCardComponent({ result }: ResultCardProps) {
  const [mode, setMode] = useState<ViewMode>("simple");

  const dishTitle = useMemo(() => {
    if (!result.dish_name) return "Meal result";
    return result.dish_name;
  }, [result.dish_name]);

  return (
    <article
      aria-label={`${dishTitle} nutrition result`}
      className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/60 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl dark:bg-slate-950/50"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.12),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(132,204,22,0.10),transparent_28%)]" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="relative flex flex-col gap-5 border-b border-slate-200/70 pb-6 dark:border-slate-800 md:flex-row md:items-start md:justify-between"
      >
        <header>
          <div className="inline-flex items-center gap-2 rounded-full border border-lime-200/70 bg-lime-100/85 px-3 py-1 text-xs font-medium text-lime-900 shadow-sm dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-300">
            <Flame className="h-3.5 w-3.5" />
            Search result
          </div>

          <h2 className="mt-3 text-3xl font-bold capitalize tracking-tight text-slate-900 dark:text-white">
            {dishTitle}
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Source: {result.source}
          </p>
        </header>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <div
            className="flex flex-wrap gap-2 rounded-3xl border border-slate-200/70 bg-white/75 p-2 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70"
            role="tablist"
            aria-label="Nutrition view modes"
          >
            {VIEW_BUTTONS.map((view) => {
              const Icon = view.icon;
              const isActive = mode === view.key;

              return (
                <motion.button
                  key={view.key}
                  type="button"
                  onClick={() => setMode(view.key)}
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ y: -1 }}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${view.label.toLowerCase()} view`}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                    isActive
                      ? view.activeClass
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {view.label}
                </motion.button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 md:min-w-[320px]">
            <StatCard label="Servings" value={result.servings} tone="purple" />
            <StatCard
              label="Calories / serving"
              value={result.calories_per_serving}
              tone="lime"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.06 }}
              className="col-span-2 rounded-2xl bg-purple-600 p-4 text-white shadow-[0_18px_40px_rgba(124,58,237,0.28)]"
            >
              <p className="text-xs text-purple-100">Total calories</p>
              <p className="mt-1 text-3xl font-bold">{result.total_calories}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="relative mt-6 grid gap-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid gap-4"
          >
            {mode === "simple" ? (
              <>
                <MacroList
                  title="Macronutrients per serving"
                  values={result.macronutrients_per_serving}
                />
                <MacroList
                  title="Total macronutrients"
                  values={result.total_macronutrients}
                />
              </>
            ) : (
              <NutritionViews result={result} mode={mode} />
            )}
          </motion.div>
        </AnimatePresence>

        <IngredientPanel result={result} />
      </div>

      <footer className="relative mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <TrendingUp className="h-4 w-4" />
        Visual nutrition summary for the selected meal
      </footer>
    </article>
  );
}

export const ResultCard = memo(ResultCardComponent);