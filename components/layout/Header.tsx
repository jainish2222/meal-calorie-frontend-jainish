"use client";

import Link from "next/link";
import { useCallback, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Flame,
  LogOut,
  Menu,
  LayoutDashboard,
  UtensilsCrossed,
  LogIn,
  UserPlus,
} from "lucide-react";

import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/authStore";
import { cn, formatName } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  tone?: "default" | "purple" | "lime";
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = useCallback(() => {
    logout();
    router.replace(ROUTES.LOGIN);
  }, [logout, router]);

  const links = useMemo<NavItem[]>(() => {
    if (isAuthenticated) {
      return [
        {
          href: ROUTES.DASHBOARD,
          label: "Dashboard",
          icon: LayoutDashboard,
        },
        {
          href: ROUTES.CALORIES,
          label: "Calories",
          icon: UtensilsCrossed,
        },
      ];
    }

    return [
      {
        href: ROUTES.LOGIN,
        label: "Login",
        icon: LogIn,
        tone: "purple",
      },
      {
        href: ROUTES.REGISTER,
        label: "Sign up",
        icon: UserPlus,
        tone: "lime",
      },
    ];
  }, [isAuthenticated]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-transparent backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href={ROUTES.HOME} className="flex min-w-0 items-center gap-3">
          <span className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            HealthyBee
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <nav
            aria-label="Primary"
            className="flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/70 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          >
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all",
                    isActive &&
                      link.tone === "purple" &&
                      "bg-purple-600 text-white shadow-sm hover:bg-purple-700",
                    isActive &&
                      link.tone === "lime" &&
                      "bg-lime-500 text-black shadow-sm hover:bg-lime-600",
                    isActive &&
                      !link.tone &&
                      "bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white",
                    !isActive &&
                      "text-slate-700 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />

          {isAuthenticated ? (
            <>
              <div className="flex items-center rounded-full border border-slate-200/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                {formatName(user?.first_name, user?.last_name)}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full  border-slate-200/70 bg-white/70 px-4 backdrop-blur-md dark:border-white/10 dark:bg-white/5  hover:bg-red-500/25 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </>
          ) : null}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-2xl border-slate-200/70 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88vw] max-w-sm border-slate-200/70 bg-white/90 px-0 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90"
            >
              <SheetHeader className="border-b border-slate-200/60 px-5 pb-4 dark:border-slate-800/60">
                <SheetTitle className="flex items-center gap-3 text-left">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/70 bg-white text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
                    <Flame className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      HealthyBee
                    </p>
                    <p className="text-xs font-normal text-slate-500 dark:text-slate-400">
                      Meal Calorie Tracker
                    </p>
                  </div>
                </SheetTitle>
              </SheetHeader>

              <div className="flex h-full flex-col">
                {isAuthenticated ? (
                  <div className="border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
                    <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Signed in as
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {formatName(user?.first_name, user?.last_name)}
                    </p>
                  </div>
                ) : null}

                <nav aria-label="Mobile" className="flex flex-col gap-2 px-4 py-4">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all",
                          isActive &&
                            link.tone === "purple" &&
                            "bg-purple-600 text-white",
                          isActive &&
                            link.tone === "lime" &&
                            "bg-lime-500 text-black",
                          isActive &&
                            !link.tone &&
                            "bg-white text-slate-900 dark:bg-slate-900 dark:text-white",
                          !isActive &&
                            "text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
                        )}
                      >
                        {Icon ? <Icon className="h-4 w-4" /> : null}
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-auto border-t border-slate-200/60 px-4 py-4 dark:border-slate-800/60">
                  {isAuthenticated ? (
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full justify-start rounded-2xl border-slate-200/70 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Sign in to track meals and manage your nutrition history.
                    </p>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}