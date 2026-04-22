"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  UserRound,
} from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { ROUTES } from "@/constants/routes";
import { ApiError, registerUser } from "@/lib/api";
import { registerSchema, type RegisterFormValues } from "@/lib/validations";
import { useAuthStore } from "@/stores/authStore";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [serverError, setServerError] = useState<string | null>(null);
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    setServerSuccess(null);

    try {
      const response = await registerUser(values);

      setAuth({
        token: response.token,
        user: response.user,
      });

      setServerSuccess("Account created successfully. Redirecting...");
      router.replace(ROUTES.DASHBOARD);
    } catch (error) {
      const apiError = error as ApiError;

      if (apiError.statusCode === 409) {
        setServerError("This email is already registered. Please sign in instead.");
        return;
      }

      if (apiError.statusCode === 429) {
        setServerError(
          apiError.retryAfter
            ? `Too many attempts. Try again in ${apiError.retryAfter} seconds.`
            : "Too many attempts. Please try again later.",
        );
        return;
      }

      setServerError(apiError.message || "Unable to create your account right now.");
    }
  }

  return (
    <div className="w-full rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black sm:p-8">
      <div className="mb-8 space-y-3">
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-600 dark:border-white/10 dark:bg-white/3 dark:text-slate-300">
          Create account
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
            Get started
          </h1>
          <p className="max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-[15px]">
            Create your account to track meals, calories, and nutrition in one place.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {serverError ? (
          <Alert
            variant="destructive"
            className="rounded-2xl border border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
          >
            <AlertTitle>Registration failed</AlertTitle>
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        ) : null}

        {serverSuccess ? (
          <Alert className="rounded-2xl border border-lime-200 bg-lime-50 text-lime-700 dark:border-lime-500/20 dark:bg-lime-500/10 dark:text-lime-300">
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{serverSuccess}</AlertDescription>
          </Alert>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label
              htmlFor="first_name"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              First name
            </Label>

            <div className="relative">
              <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <Input
                id="first_name"
                autoComplete="given-name"
                placeholder="Jane"
                className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-lime-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-lime-500"
                {...register("first_name")}
                aria-invalid={Boolean(errors.first_name)}
              />
            </div>

            {errors.first_name ? (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.first_name.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="last_name"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              Last name
            </Label>

            <div className="relative">
              <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <Input
                id="last_name"
                autoComplete="family-name"
                placeholder="Smith"
                className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-lime-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-lime-500"
                {...register("last_name")}
                aria-invalid={Boolean(errors.last_name)}
              />
            </div>

            {errors.last_name ? (
              <p className="text-sm text-red-500 dark:text-red-400">
                {errors.last_name.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Email address
          </Label>

          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <Input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="jane@example.com"
              className="h-12 rounded-2xl border-slate-200 bg-white pl-11 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-lime-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-lime-500"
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
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              className="h-12 rounded-2xl border-slate-200 bg-white pl-11 pr-12 text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-lime-600 dark:border-white/10 dark:bg-white/3 dark:text-white dark:placeholder:text-slate-500 dark:focus-visible:ring-lime-500"
              {...register("password")}
              aria-invalid={Boolean(errors.password)}
            />

            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((current) => !current)}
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
          disabled={isSubmitting}
          className="h-12 w-full rounded-2xl bg-lime-600 text-white hover:bg-lime-700 dark:bg-lime-600 dark:hover:bg-lime-500"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>

        <div className="pt-2 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href={ROUTES.LOGIN}
            className="font-medium text-purple-600 transition hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300"
          >
            Sign in
          </Link>
        </div>
      </form>
    </div>
  );
}