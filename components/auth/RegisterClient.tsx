"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/authStore";
import { RegisterForm } from "@/components/auth/RegisterForm";
import LottieSection from "@/components/auth/LottieSection";
import loginAnimation from "@/assets/lottie/foodie-2.json";

export function RegisterClient() {
  const router = useRouter();
  const { token, hasHydrated } = useAuthStore();

  useEffect(() => {
    if (!hasHydrated) return;
    if (token) router.replace(ROUTES.DASHBOARD);
  }, [token, hasHydrated, router]);

  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-black dark:text-white select-none">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-6 sm:px-6 lg:px-35">
        
        <div className="grid w-full items-center gap-10 lg:grid-cols-2">
          
          {/* LEFT → Animation */}
          <div className="order-1 flex justify-center lg:justify-start">
            <div className="w-full max-w-md rounded-[30px] border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-black lg:max-w-xl">
              
              <div className="mb-6 space-y-3">
                <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-600 dark:border-white/10 dark:bg-white/3 dark:text-slate-300">
                  Healthy habits start here
                </div>

                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Start strong.
                  <br />
                  Track smarter.
                </h2>

                <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
                  Build your nutrition routine with a calm minimal interface and
                  energetic brand accents.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/10 dark:bg-white/3">
                <LottieSection animationData={loginAnimation} />
              </div>
            </div>
          </div>

          {/* RIGHT → Form */}
          <div className="order-2 flex justify-center lg:justify-end">
            <div className="w-full max-w-md">
              <RegisterForm />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}