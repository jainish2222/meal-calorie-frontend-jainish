"use client";

import Link from "next/link";
import { useCallback, useMemo, useState, type ComponentType } from "react";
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
  icon?: ComponentType<{ className?: string }>;
  tone?: "default" | "purple" | "lime";
};

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const handleLogout = useCallback(() => {
    closeMobileMenu();
    logout();
    router.replace(ROUTES.LOGIN);
  }, [closeMobileMenu, logout, router]);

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
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:border-white/10 dark:bg-black/40 dark:supports-[backdrop-filter]:bg-black/30">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          href={ROUTES.HOME}
          className="group flex min-w-0 items-center gap-3"
          aria-label="HealthyBee Home"
        >
          <h2 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
            HealthyBee
          </h2>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          <nav
            aria-label="Primary"
            className="flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/80 p-1 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          >
            {links.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                    isActive &&
                      link.tone === "purple" &&
                      "bg-purple-600 text-white shadow-sm hover:bg-purple-700",
                    isActive &&
                      link.tone === "lime" &&
                      "bg-lime-500 text-black shadow-sm hover:bg-lime-600",
                    isActive &&
                      !link.tone &&
                      "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900",
                    !isActive &&
                      "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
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
              <div className="flex items-center rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                {formatName(user?.first_name, user?.last_name)}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-full border-slate-200/70 bg-white/80 px-4 shadow-sm backdrop-blur-md transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-white/10 dark:bg-white/5 dark:hover:border-red-500/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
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

          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="rounded-2xl border-slate-200/70 bg-white/75 shadow-sm backdrop-blur-md transition-all hover:scale-[1.02] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5 text-slate-900 dark:text-white" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[88vw] max-w-sm border-slate-200/70 bg-white/88 px-0 backdrop-blur-2xl dark:border-white/10 dark:bg-black/80"
            >
              <SheetHeader className="border-b border-slate-200/60 px-5 pb-4 dark:border-slate-800/60">
                <SheetTitle className="flex items-center gap-3 text-left">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    HealthyBee
                  </p>
                </SheetTitle>
              </SheetHeader>

              <div className="flex h-full flex-col">
                {isAuthenticated ? (
                  <div className="border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      Signed in as
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {formatName(user?.first_name, user?.last_name)}
                    </p>
                  </div>
                ) : (
                  <div className="border-b border-slate-200/60 px-5 py-4 dark:border-slate-800/60">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Welcome to HealthyBee
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Track meals, calories, and nutrition with ease.
                    </p>
                  </div>
                )}

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-2 px-4 py-4"
                >
                  {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={closeMobileMenu}
                        className={cn(
                          "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200",
                          isActive &&
                            link.tone === "purple" &&
                            "border-purple-500 bg-purple-600 text-white shadow-sm",
                          isActive &&
                            link.tone === "lime" &&
                            "border-lime-400 bg-lime-500 text-black shadow-sm",
                          isActive &&
                            !link.tone &&
                            "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-slate-900",
                          !isActive &&
                            "border-slate-200/70 bg-white/70 text-slate-700 hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
                        )}
                      >
                        {Icon ? (
                          <Icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                        ) : null}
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
                      className="h-11 w-full justify-start rounded-2xl border-slate-200/70 bg-white/75 shadow-sm backdrop-blur-md transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-white/10 dark:bg-white/5 dark:hover:border-red-500/30 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  ) : (
                    <div className="rounded-2xl border border-slate-200/70 bg-white/65 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                      <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                        Sign in to track meals and manage your nutrition
                        history.
                      </p>
                    </div>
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
