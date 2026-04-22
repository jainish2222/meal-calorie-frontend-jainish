"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ROUTES } from "@/constants/routes";
import { ApiError, loginUser } from "@/lib/api";
import { loginSchema, type LoginFormValues } from "@/lib/validations";
import { useAuthStore } from "@/stores/authStore";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [retryAfter, setRetryAfter] = useState<number | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onTouched",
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

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    setServerSuccess(null);

    try {
      const response = await loginUser(values);

      setAuth({
        token: response.token,
        user: response.user,
      });

      setServerSuccess("Login successful. Redirecting...");
      router.replace(ROUTES.DASHBOARD);
    } catch (error) {
      const apiError = error as ApiError;

      if (apiError.statusCode === 401) {
        setServerError("Invalid email or password.");
        return;
      }

      if (apiError.statusCode === 429) {
        const seconds = apiError.retryAfter ?? null;
        setRetryAfter(seconds);
        setServerError(
          seconds
            ? `Too many login attempts. Try again in ${seconds} seconds.`
            : "Too many login attempts. Please try again later.",
        );
        return;
      }

      setServerError(apiError.message || "Unable to sign in right now.");
    }
  }

  const isRateLimited = retryAfter !== null && retryAfter > 0;

  return (
    <div className="w-full rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black sm:p-8">
      <div className="mb-8 space-y-3">
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-600 dark:border-white/10 dark:bg-white/3 dark:text-slate-300">
          Login
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
            Welcome back
          </h1>
          <p className="max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-[15px]">
            Sign in to continue tracking meals, calories, and nutrition.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {serverError ? (
          <Alert
            variant="destructive"
            className="rounded-2xl border border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
          >
            <AlertTitle>Login failed</AlertTitle>
            <AlertDescription>
              {isRateLimited
                ? `Too many login attempts. Try again in ${retryAfter} seconds.`
                : serverError}
            </AlertDescription>
          </Alert>
        ) : null}

        {serverSuccess ? (
          <Alert className="rounded-2xl border border-lime-200 bg-lime-50 text-lime-700 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-300">
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{serverSuccess}</AlertDescription>
          </Alert>
        ) : null}

        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Email
          </Label>

          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <Input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="jane@example.com"
              className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-purple-500"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
            />
          </div>

          {errors.email ? (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Password
          </Label>

          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="h-12 rounded-2xl border-slate-200 bg-white pl-11 pr-12 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-purple-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-purple-500"
              {...register("password")}
              aria-invalid={Boolean(errors.password)}
            />

            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {errors.password ? (
            <p className="text-sm text-red-500 dark:text-red-400">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting || isRateLimited}
          className="h-12 w-full rounded-2xl bg-purple-600 text-white hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-500"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : isRateLimited ? (
            `Try again in ${retryAfter}s`
          ) : (
            <>
              Sign in
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>

        <div className="pt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href={ROUTES.REGISTER}
            className="font-medium text-lime-600 transition hover:text-lime-700 dark:text-lime-400 dark:hover:text-lime-300"
          >
            Create account
          </Link>
        </div>
      </form>
    </div>
  );
}