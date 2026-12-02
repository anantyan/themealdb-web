import { MealCard } from "@/presentation/components/MealCard";
import { useMealStore } from "@/presentation/stores/meal.store";
import { BookmarkSimple, Compass, MagnifyingGlass, Trash } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export function SavedPage() {
  const bookmarks = useMealStore((s) => s.bookmarks);
  const clearBookmarks = useMealStore((s) => s.clearBookmarks);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bookmarks;
    return bookmarks.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        (b.category?.toLowerCase().includes(q) ?? false) ||
        (b.area?.toLowerCase().includes(q) ?? false),
    );
  }, [bookmarks, query]);

  return (
    <div className="space-y-6 lg:space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--meal-border)] pb-4 lg:pb-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight lg:text-xl">Saved Cookbook</h1>
          <p className="mt-0.5 text-[13px] text-[var(--meal-muted)] lg:text-xs">
            Resep favorit tersimpan otomatis di browser Anda untuk akses cepat saat memasak.
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {bookmarks.length > 0 && (
            <>
              <div className="relative flex-1 sm:flex-initial">
                <MagnifyingGlass
                  size={14}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--meal-muted)]"
                />
                <input
                  type="search"
                  aria-label="Filter saved recipes"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter saved..."
                  className="fluent-control fluent-input w-full rounded-lg pr-3 pl-8 sm:w-52 focus:border-[var(--meal-forest)] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={clearBookmarks}
                className="fluent-touch flex h-11 items-center gap-1.5 rounded-lg border border-[var(--meal-accent)]/30 bg-[var(--meal-accent)]/10 px-3.5 text-sm font-semibold text-[var(--meal-accent)] hover:bg-[var(--meal-accent)]/15 lg:h-8 lg:px-3 lg:text-xs"
              >
                <Trash size={14} />
                <span>Clear All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="fluent-card flex flex-col items-center justify-center rounded-xl px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--meal-forest-soft)] text-[var(--meal-forest)]">
            <BookmarkSimple size={24} weight="duotone" />
          </div>
          <h2 className="mt-4 text-base font-bold">Cookbook Anda masih kosong</h2>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-[var(--meal-muted)]">
            Ketuk ikon bookmark pada kartu resep mana saja di halaman Explore untuk menyimpannya di
            sini.
          </p>
          <Link
            to="/"
            className="fluent-touch mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[var(--meal-accent)] px-5 text-sm font-bold text-white hover:bg-[var(--meal-accent-hover)] lg:h-8 lg:px-4 lg:text-xs"
          >
            <Compass size={15} />
            <span>Jelajahi Resep</span>
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="fluent-card rounded-xl p-10 text-center text-xs text-[var(--meal-muted)]">
          Tidak ada resep tersimpan yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-3.5 xl:grid-cols-5">
          {filtered.map((meal, index) => (
            <MealCard key={meal.id} meal={meal} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
