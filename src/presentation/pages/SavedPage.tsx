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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--meal-border)] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Saved Cookbook</h1>
          <p className="mt-0.5 text-xs text-[var(--meal-muted)]">
            Resep favorit tersimpan otomatis di browser Anda untuk akses cepat saat memasak.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {bookmarks.length > 0 && (
            <>
              <div className="relative">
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
                  className="h-9 rounded-xl border border-[var(--meal-border)] bg-[var(--meal-surface)] pr-3 pl-8 text-xs focus:border-[var(--meal-forest)] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={clearBookmarks}
                className="flex h-9 items-center gap-1.5 rounded-xl border border-[var(--meal-accent)]/30 bg-[var(--meal-accent)]/10 px-3 text-xs font-semibold text-[var(--meal-accent)] hover:bg-[var(--meal-accent)]/15"
              >
                <Trash size={14} />
                <span>Clear All</span>
              </button>
            </>
          )}
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] px-6 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--meal-forest-soft)] text-[var(--meal-forest)]">
            <BookmarkSimple size={24} weight="duotone" />
          </div>
          <h2 className="mt-4 text-base font-bold">Cookbook Anda masih kosong</h2>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-[var(--meal-muted)]">
            Ketuk ikon bookmark pada kartu resep mana saja di halaman Explore untuk menyimpannya di
            sini.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-[var(--meal-accent)] px-5 text-xs font-bold text-white hover:bg-[var(--meal-accent-hover)]"
          >
            <Compass size={15} />
            <span>Jelajahi Resep</span>
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-10 text-center text-xs text-[var(--meal-muted)]">
          Tidak ada resep tersimpan yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((meal, index) => (
            <MealCard key={meal.id} meal={meal} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
