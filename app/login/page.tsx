import type { Metadata } from "next";
import LottieSection from "@/components/auth/LottieSection";
import { LoginForm } from "@/components/auth/LoginForm";
import loginAnimation from "@/assets/lottie/foodie-1.json";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Sign in to access your calorie dashboard, meal history, and nutrition tracking tools.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-black dark:text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-8 sm:px-6 lg:px-35">
        <div className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <div className="w-full max-w-md">
              <LoginForm />
            </div>
          </div>

          <aside className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="w-full max-w-md rounded-[30px] border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-black lg:max-w-xl">
              <div className="mb-5 space-y-3 px-2 pt-2">
                <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                  Smart nutrition
                </div>

                <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                  Track meals.
                  <br />
                  Stay consistent.
                </h1>

                <p className="max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
                  View calories, monitor nutrition, and build better habits with
                  a fast, focused tracking experience.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <LottieSection animationData={loginAnimation} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}