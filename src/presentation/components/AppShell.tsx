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
            <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
              <Link to="/" className="flex shrink-0 items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--meal-accent)] text-white shadow-sm">
                  <CookingPot size={19} weight="fill" />
                </span>
                <div>
                  <span className="block text-sm font-bold tracking-tight">PantryCraft</span>
                  <span className="hidden text-[11px] text-[var(--meal-muted)] sm:block">
                    TheMealDB Explorer
                  </span>
                </div>
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
                <Link
                  to="/"
                  className={`relative flex h-9 items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                    pathname === "/"
                      ? "bg-[var(--meal-subtle)] text-[var(--meal-forest)]"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]/70 hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <Compass size={15} weight={pathname === "/" ? "fill" : "regular"} />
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
                  className={`relative flex h-9 items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
                    pathname === "/saved"
                      ? "bg-[var(--meal-subtle)] text-[var(--meal-forest)]"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]/70 hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <BookmarkSimple size={15} weight={pathname === "/saved" ? "fill" : "regular"} />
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

          <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pt-6 pb-24 sm:px-6 sm:pt-8 sm:pb-14 lg:px-8">
            {children}
          </main>

          {/* Mobile Bottom Navigation */}
          <nav
            aria-label="Mobile navigation"
            className="fluent-acrylic fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-[var(--meal-border)] px-4 sm:hidden"
          >
            <Link
              to="/"
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-semibold ${
                pathname === "/" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              {pathname === "/" && (
                <span className="absolute top-0 h-[3px] w-6 rounded-full bg-[var(--meal-accent)]" />
              )}
              <Compass size={19} weight={pathname === "/" ? "fill" : "regular"} />
              <span>Explore</span>
            </Link>
            <Link
              to="/saved"
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-semibold ${
                pathname === "/saved" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              {pathname === "/saved" && (
                <span className="absolute top-0 h-[3px] w-6 rounded-full bg-[var(--meal-accent)]" />
              )}
              <BookmarkSimple size={19} weight={pathname === "/saved" ? "fill" : "regular"} />
              <span>Saved ({bookmarkCount})</span>
            </Link>
          </nav>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
