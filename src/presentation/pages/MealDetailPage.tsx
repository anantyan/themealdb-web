import { useExploreMealsQuery, useMealDetailQuery } from "@/application/hooks/use-meals";
import { MealCard } from "@/presentation/components/MealCard";
import { useMealStore } from "@/presentation/stores/meal.store";
import {
  ArrowLeft,
  ArrowSquareOut,
  BookmarkSimple,
  Check,
  GlobeHemisphereWest,
  ListChecks,
  Play,
  Tag,
} from "@phosphor-icons/react";
import { Link, useParams } from "@tanstack/react-router";
import { m } from "motion/react";
import { useState } from "react";

const EMPTY_CHECKED: string[] = [];

export function MealDetailPage() {
  const { mealId } = useParams({ from: "/meal/$mealId" });
  const detailQuery = useMealDetailQuery(mealId);
  const meal = detailQuery.data;

  const isSaved = useMealStore((s) => s.bookmarks.some((b) => b.id === mealId));
  const toggleBookmark = useMealStore((s) => s.toggleBookmark);
  const checkedList = useMealStore((s) => s.checkedIngredients[mealId] ?? EMPTY_CHECKED);
  const toggleIngredientCheck = useMealStore((s) => s.toggleIngredientCheck);
  const clearCheckedIngredients = useMealStore((s) => s.clearCheckedIngredients);

  const [playVideo, setPlayVideo] = useState(false);

  const relatedQuery = useExploreMealsQuery({
    search: "",
    letter: null,
    category: meal?.category ?? "Seafood",
    area: null,
  });

  if (detailQuery.isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-36 animate-pulse rounded-lg bg-[var(--meal-subtle)]" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-[var(--meal-subtle)]" />
          <div className="space-y-3">
            <div className="h-8 w-3/4 animate-pulse rounded-lg bg-[var(--meal-subtle)]" />
            <div className="h-24 animate-pulse rounded-2xl bg-[var(--meal-subtle)]" />
          </div>
        </div>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-10 text-center">
        <p className="text-base font-bold">Resep tidak ditemukan.</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--meal-forest)] px-4 py-2 text-xs font-bold text-white"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Explore</span>
        </Link>
      </div>
    );
  }

  const relatedMeals = (relatedQuery.data ?? []).filter((m) => m.id !== meal.id).slice(0, 4);

  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-10"
    >
      <div>
        <Link
          to="/"
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--meal-border)] bg-[var(--meal-surface)] px-3.5 text-xs font-semibold text-[var(--meal-muted)] hover:text-[var(--meal-ink)]"
        >
          <ArrowLeft size={14} />
          <span>Back to Explore</span>
        </Link>
      </div>

      {/* Hero Split */}
      <section className="grid grid-cols-1 gap-7 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="overflow-hidden rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)]">
          <img
            src={meal.thumb}
            alt={meal.name}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {meal.category && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--meal-forest-soft)] px-3 py-1 text-[var(--meal-forest)]">
                  <Tag size={13} />
                  {meal.category}
                </span>
              )}
              {meal.area && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--meal-subtle)] px-3 py-1 text-[var(--meal-muted)]">
                  <GlobeHemisphereWest size={13} />
                  {meal.area}
                </span>
              )}
              {meal.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--meal-border)] px-2.5 py-0.5 text-[11px] text-[var(--meal-muted)]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{meal.name}</h1>

            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[var(--meal-subtle)] p-4 text-xs sm:grid-cols-3">
              <div>
                <span className="text-[var(--meal-muted)]">Ingredients</span>
                <p className="font-mono-num mt-0.5 text-base font-bold">
                  {meal.ingredients.length}
                </p>
              </div>
              <div>
                <span className="text-[var(--meal-muted)]">Cooking Steps</span>
                <p className="font-mono-num mt-0.5 text-base font-bold">{meal.steps.length}</p>
              </div>
              <div>
                <span className="text-[var(--meal-muted)]">Checked Prep</span>
                <p className="font-mono-num mt-0.5 text-base font-bold text-[var(--meal-forest)]">
                  {checkedList.length}/{meal.ingredients.length}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => toggleBookmark(meal)}
              className={`flex h-10 items-center gap-2 rounded-xl px-4 text-xs font-bold transition-transform active:scale-[0.98] ${
                isSaved
                  ? "bg-[var(--meal-accent)] text-white"
                  : "border border-[var(--meal-border)] bg-[var(--meal-bg)] text-[var(--meal-ink)] hover:border-[var(--meal-accent)]"
              }`}
            >
              <BookmarkSimple size={15} weight={isSaved ? "fill" : "regular"} />
              <span>{isSaved ? "Saved in Cookbook" : "Save Recipe"}</span>
            </button>

            {meal.sourceUrl && (
              <a
                href={meal.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 items-center gap-1.5 rounded-xl border border-[var(--meal-border)] bg-[var(--meal-bg)] px-4 text-xs font-semibold text-[var(--meal-ink)] hover:bg-[var(--meal-subtle)]"
              >
                <ArrowSquareOut size={15} />
                <span>Original Source</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Ingredients Checklist + Cooking Steps */}
      <section className="grid grid-cols-1 gap-7 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Interactive Ingredients Checklist */}
        <div className="rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--meal-border)] pb-3">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <ListChecks size={18} className="text-[var(--meal-forest)]" />
              <span>Ingredients Checklist</span>
            </h2>
            {checkedList.length > 0 && (
              <button
                type="button"
                onClick={() => clearCheckedIngredients(meal.id)}
                className="text-xs font-semibold text-[var(--meal-accent)] hover:underline"
              >
                Reset ticks
              </button>
            )}
          </div>

          <ul className="space-y-2">
            {meal.ingredients.map((item) => {
              const checked = checkedList.includes(item.name);
              return (
                <li key={`${item.name}-${item.measure}`}>
                  <button
                    type="button"
                    onClick={() => toggleIngredientCheck(meal.id, item.name)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all active:scale-[0.99] ${
                      checked
                        ? "border-[var(--meal-forest)]/35 bg-[var(--meal-forest-soft)]/70 text-[var(--meal-muted)] line-through"
                        : "border-[var(--meal-border)] bg-[var(--meal-bg)] text-[var(--meal-ink)] hover:border-[var(--meal-forest)]/40"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-semibold">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          checked
                            ? "border-[var(--meal-forest)] bg-[var(--meal-forest)] text-white"
                            : "border-[var(--meal-border)] bg-white"
                        }`}
                      >
                        {checked && <Check size={12} weight="bold" />}
                      </span>
                      <span>{item.name}</span>
                    </span>
                    <span className="font-mono-num shrink-0 text-[11px] font-medium text-[var(--meal-muted)]">
                      {item.measure}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Instructions + YouTube Trailer Facade */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-5 sm:p-6">
            <h2 className="mb-4 border-b border-[var(--meal-border)] pb-3 text-base font-bold">
              Preparation Method
            </h2>
            <ol className="space-y-4">
              {meal.steps.map((step, idx) => (
                <li key={`${meal.id}-step-${idx + 1}`} className="flex gap-3.5 text-sm">
                  <span className="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--meal-forest-soft)] text-xs font-bold text-[var(--meal-forest)]">
                    {idx + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed text-[var(--meal-ink)]">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {meal.youtubeId && (
            <div className="overflow-hidden rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold">Video Guide</h2>
                <span className="text-[11px] text-[var(--meal-muted)]">YouTube NoCookie</span>
              </div>

              {playVideo ? (
                <div className="aspect-video overflow-hidden rounded-2xl bg-black">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${meal.youtubeId}?autoplay=1`}
                    title={`${meal.name} cooking video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayVideo(true)}
                  className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-black"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${meal.youtubeId}/hqdefault.jpg`}
                    alt={`${meal.name} video thumbnail`}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-[var(--meal-accent)] text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play size={22} weight="fill" />
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {relatedMeals.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base font-bold">More {meal.category ?? "Similar"} Recipes</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
            {relatedMeals.map((item, idx) => (
              <MealCard key={item.id} meal={item} index={idx} />
            ))}
          </div>
        </section>
      )}
    </m.div>
  );
}
