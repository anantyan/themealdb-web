import { useMealStore } from "@/presentation/stores/meal.store";
import { BookmarkSimple, Compass, CookingPot } from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import type { ReactNode } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bookmarkCount = useMealStore((s) => s.bookmarks.length);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-[100dvh] flex-col bg-[var(--meal-bg)] text-[var(--meal-ink)]">
          <header className="fluent-acrylic sticky top-0 z-30 border-b border-[var(--meal-border)]">
            <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 lg:h-[52px] lg:px-7">
              <Link
                to="/"
                className="flex min-h-[44px] shrink-0 items-center gap-3 lg:min-h-0 lg:gap-2.5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--meal-accent)] text-white shadow-sm lg:h-8 lg:w-8">
                  <CookingPot size={18} weight="fill" />
                </span>
                <div>
                  <span className="block text-[15px] font-bold tracking-tight lg:text-[13px]">
                    PantryCraft
                  </span>
                  <span className="hidden text-[11px] text-[var(--meal-muted)] sm:block">
                    TheMealDB Explorer
                  </span>
                </div>
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
                <Link
                  to="/"
                  className={`relative flex h-8 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    pathname === "/"
                      ? "bg-[var(--meal-subtle)] text-[var(--meal-forest)]"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]/70 hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <Compass size={14} weight={pathname === "/" ? "fill" : "regular"} />
                  <span>Explore</span>
                  {pathname === "/" && (
                    <m.span
                      layoutId="meal-nav-indicator"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute bottom-0.5 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[var(--meal-forest)]"
                    />
                  )}
                </Link>

                <Link
                  to="/saved"
                  className={`relative flex h-8 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ${
                    pathname === "/saved"
                      ? "bg-[var(--meal-subtle)] text-[var(--meal-forest)]"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]/70 hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <BookmarkSimple size={14} weight={pathname === "/saved" ? "fill" : "regular"} />
                  <span>Saved</span>
                  <span
                    className={`font-mono-num rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                      pathname === "/saved"
                        ? "bg-[var(--meal-forest)] text-white"
                        : "bg-[var(--meal-subtle)] text-[var(--meal-ink)]"
                    }`}
                  >
                    {bookmarkCount}
                  </span>
                  {pathname === "/saved" && (
                    <m.span
                      layoutId="meal-nav-indicator"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute bottom-0.5 left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[var(--meal-forest)]"
                    />
                  )}
                </Link>
              </nav>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 pt-5 pb-28 sm:px-6 sm:pt-6 lg:px-7 lg:pt-5 lg:pb-10">
            {children}
          </main>

          {/* Mobile Bottom Navigation */}
          <nav
            aria-label="Mobile navigation"
            className="fluent-acrylic fluent-safe-bottom fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[var(--meal-border)] px-4 sm:hidden"
          >
            <Link
              to="/"
              className={`relative flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-xs font-semibold ${
                pathname === "/" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              {pathname === "/" && (
                <span className="absolute top-0 h-[3px] w-6 rounded-full bg-[var(--meal-accent)]" />
              )}
              <Compass size={20} weight={pathname === "/" ? "fill" : "regular"} />
              <span>Explore</span>
            </Link>
            <Link
              to="/saved"
              className={`relative flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-xs font-semibold ${
                pathname === "/saved" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              {pathname === "/saved" && (
                <span className="absolute top-0 h-[3px] w-6 rounded-full bg-[var(--meal-accent)]" />
              )}
              <BookmarkSimple size={20} weight={pathname === "/saved" ? "fill" : "regular"} />
              <span>Saved ({bookmarkCount})</span>
            </Link>
          </nav>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
