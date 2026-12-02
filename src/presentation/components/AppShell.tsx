import { resolveMealDbKey } from "@/infrastructure/api/themealdb.api";
import { ApiKeyModal } from "@/presentation/components/ApiKeyModal";
import { useMealStore } from "@/presentation/stores/meal.store";
import { BookmarkSimple, Compass, CookingPot, Key } from "@phosphor-icons/react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { type ReactNode, useState } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bookmarkCount = useMealStore((s) => s.bookmarks.length);
  const customApiKey = useMealStore((s) => s.customApiKey);
  const [keyModalOpen, setKeyModalOpen] = useState(false);

  const hasCustomKey = resolveMealDbKey(customApiKey) !== "1";

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-[100dvh] flex-col bg-[var(--meal-bg)] text-[var(--meal-ink)]">
          <header className="sticky top-0 z-30 border-b border-[var(--meal-border)] bg-[var(--meal-surface)]/92 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
              <Link to="/" className="flex shrink-0 items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--meal-accent)] text-white">
                  <CookingPot size={19} weight="fill" />
                </span>
                <div>
                  <span className="block text-sm font-bold tracking-tight">PantryCraft</span>
                  <span className="hidden text-[11px] text-[var(--meal-muted)] sm:block">
                    TheMealDB Explorer
                  </span>
                </div>
              </Link>

              <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 sm:flex">
                <Link
                  to="/"
                  className={`flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                    pathname === "/"
                      ? "bg-[var(--meal-forest)] text-white"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)] hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <Compass size={15} weight={pathname === "/" ? "fill" : "regular"} />
                  <span>Explore</span>
                </Link>

                <Link
                  to="/saved"
                  className={`flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                    pathname === "/saved"
                      ? "bg-[var(--meal-forest)] text-white"
                      : "text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)] hover:text-[var(--meal-ink)]"
                  }`}
                >
                  <BookmarkSimple size={15} weight={pathname === "/saved" ? "fill" : "regular"} />
                  <span>Saved</span>
                  <span
                    className={`font-mono-num rounded-full px-1.5 py-0.2 text-[10px] ${
                      pathname === "/saved"
                        ? "bg-white/20 text-white"
                        : "bg-[var(--meal-subtle)] text-[var(--meal-ink)]"
                    }`}
                  >
                    {bookmarkCount}
                  </span>
                </Link>
              </nav>

              <button
                type="button"
                onClick={() => setKeyModalOpen(true)}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--meal-border)] bg-[var(--meal-subtle)] px-3 text-xs font-semibold text-[var(--meal-ink)] transition-transform active:scale-[0.98] hover:border-[var(--meal-forest)]/40"
              >
                <Key size={14} weight="duotone" className="text-[var(--meal-forest)]" />
                <span>{hasCustomKey ? "Custom Key" : "API Key"}</span>
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-24 sm:px-6 sm:pb-12">
            {children}
          </main>

          {/* Mobile Bottom Navigation */}
          <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-[var(--meal-border)] bg-[var(--meal-surface)]/95 px-4 backdrop-blur-md sm:hidden"
          >
            <Link
              to="/"
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold ${
                pathname === "/" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              <Compass size={19} weight={pathname === "/" ? "fill" : "regular"} />
              <span>Explore</span>
            </Link>
            <Link
              to="/saved"
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold ${
                pathname === "/saved" ? "text-[var(--meal-accent)]" : "text-[var(--meal-muted)]"
              }`}
            >
              <BookmarkSimple size={19} weight={pathname === "/saved" ? "fill" : "regular"} />
              <span>Saved ({bookmarkCount})</span>
            </Link>
          </nav>

          <ApiKeyModal open={keyModalOpen} onClose={() => setKeyModalOpen(false)} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
