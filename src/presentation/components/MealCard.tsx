import type { MealSummary } from "@/domain/entities/meal.entity";
import { useMealStore } from "@/presentation/stores/meal.store";
import { BookmarkSimple, GlobeHemisphereWest } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { m } from "motion/react";

interface MealCardProps {
  meal: MealSummary;
  index?: number;
}

export function MealCard({ meal, index = 0 }: MealCardProps) {
  const isSaved = useMealStore((s) => s.bookmarks.some((b) => b.id === meal.id));
  const toggleBookmark = useMealStore((s) => s.toggleBookmark);

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.24) }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-surface)] transition-shadow hover:shadow-[0_14px_32px_-18px_rgba(19,33,26,0.22)]"
    >
      <Link to="/meal/$mealId" params={{ mealId: meal.id }} className="block overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--meal-subtle)]">
          <img
            src={meal.thumb}
            alt={meal.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleBookmark(meal)}
        aria-label={isSaved ? `Hapus ${meal.name} dari favorit` : `Simpan ${meal.name}`}
        className={`absolute top-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-transform active:scale-90 ${
          isSaved
            ? "border-[var(--meal-accent)] bg-[var(--meal-accent)] text-white"
            : "border-white/40 bg-black/45 text-white hover:bg-black/65"
        }`}
      >
        <BookmarkSimple size={16} weight={isSaved ? "fill" : "regular"} />
      </button>

      <div className="flex flex-1 flex-col justify-between gap-2 p-4">
        <Link to="/meal/$mealId" params={{ mealId: meal.id }} className="block">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[var(--meal-ink)] transition-colors group-hover:text-[var(--meal-accent)]">
            {meal.name}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-medium text-[var(--meal-muted)]">
          {meal.category && (
            <span className="rounded-md bg-[var(--meal-forest-soft)] px-2 py-0.5 text-[var(--meal-forest)]">
              {meal.category}
            </span>
          )}
          {meal.area && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[var(--meal-subtle)] px-2 py-0.5">
              <GlobeHemisphereWest size={12} />
              {meal.area}
            </span>
          )}
        </div>
      </div>
    </m.article>
  );
}
