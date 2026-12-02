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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.025, 0.2) }}
      whileHover={{ y: -3 }}
      className="fluent-card group relative flex flex-col overflow-hidden rounded-xl"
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
        className={`absolute top-2.5 right-2.5 flex h-11 w-11 items-center justify-center rounded-lg border backdrop-blur-md transition-transform active:scale-90 lg:h-8 lg:w-8 ${
          isSaved
            ? "border-[var(--meal-accent)] bg-[var(--meal-accent)] text-white shadow-sm"
            : "border-white/40 bg-black/50 text-white hover:bg-black/70"
        }`}
      >
        <BookmarkSimple size={15} weight={isSaved ? "fill" : "regular"} />
      </button>

      <div className="flex flex-1 flex-col justify-between gap-2 p-4 lg:gap-1.5 lg:p-3">
        <Link to="/meal/$mealId" params={{ mealId: meal.id }} className="block">
          <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-[var(--meal-ink)] transition-colors group-hover:text-[var(--meal-accent)] lg:text-[13px]">
            {meal.name}
          </h3>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-xs font-medium text-[var(--meal-muted)] lg:text-[11px]">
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
