import {
  useAreasQuery,
  useCategoriesQuery,
  useExploreMealsQuery,
  useRandomMealQuery,
} from "@/application/hooks/use-meals";
import { MealCard } from "@/presentation/components/MealCard";
import { ArrowRight, MagnifyingGlass, Shuffle, Sparkle, X } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState } from "react";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6", "sk-7", "sk-8"];

export function HomePage() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Seafood");
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const categoriesQuery = useCategoriesQuery();
  const areasQuery = useAreasQuery();
  const randomQuery = useRandomMealQuery();
  const mealsQuery = useExploreMealsQuery({
    search: debouncedSearch,
    letter: selectedLetter,
    category: selectedCategory,
    area: selectedArea,
  });

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedArea(null);
    setSelectedLetter(null);
    setSearchInput("");
    setDebouncedSearch("");
  };

  const handleSelectArea = (area: string) => {
    setSelectedArea(area || null);
    setSelectedLetter(null);
    setSearchInput("");
    setDebouncedSearch("");
  };

  const handleSelectLetter = (letter: string) => {
    setSelectedLetter((prev) => (prev === letter ? null : letter));
    setSelectedArea(null);
    setSearchInput("");
    setDebouncedSearch("");
  };

  const meals = mealsQuery.data ?? [];
  const categories = categoriesQuery.data ?? [];
  const areas = areasQuery.data ?? [];
  const featured = randomQuery.data;

  const activeFilterLabel = debouncedSearch.trim()
    ? `Search: "${debouncedSearch.trim()}"`
    : selectedLetter
      ? `Starts with "${selectedLetter}"`
      : selectedArea
        ? `${selectedArea} Cuisine`
        : `${selectedCategory} Recipes`;

  return (
    <div className="space-y-8">
      {/* Compact Asymmetric Split Hero (< 1 viewport) */}
      <section className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--meal-forest-soft)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--meal-forest)]">
            <Sparkle size={13} weight="fill" />
            <span>Global Home Kitchen Atlas</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--meal-ink)] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
            Fresh recipes, tactile cooking steps, zero bloat.
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--meal-muted)] sm:text-base">
            Explore curated dishes by ingredient origin, tick ingredients off live as you cook, and
            keep your personal cookbook right in your browser.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <div className="relative flex-1">
              <MagnifyingGlass
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--meal-muted)]"
              />
              <input
                type="search"
                aria-label="Search recipes by name"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari resep... (e.g. Rendang, Pasta, Salmon)"
                className="h-11 w-full rounded-xl border border-[var(--meal-border)] bg-[var(--meal-bg)] pr-9 pl-10 text-sm text-[var(--meal-ink)] placeholder:text-[var(--meal-muted)]/75 focus:border-[var(--meal-forest)] focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchInput("");
                    setDebouncedSearch("");
                  }}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => void randomQuery.refetch()}
              disabled={randomQuery.isFetching}
              className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--meal-accent)] px-5 text-xs font-bold text-white transition-transform active:scale-[0.98] hover:bg-[var(--meal-accent-hover)] disabled:opacity-60"
            >
              <Shuffle size={15} weight="bold" />
              <span>Surprise Me</span>
            </button>
          </div>
        </div>

        {/* Chef's Random Pick Spotlight */}
        <div className="relative min-h-[230px] overflow-hidden rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-subtle)]">
          <AnimatePresence mode="wait">
            {featured ? (
              <m.div
                key={featured.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
                className="relative h-full min-h-[230px]"
              >
                <img
                  src={featured.thumb}
                  alt={featured.name}
                  className="h-60 w-full object-cover sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                  <div className="min-w-0">
                    <span className="inline-block rounded-md bg-[var(--meal-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Chef&apos;s Pick · {featured.area || featured.category}
                    </span>
                    <h2 className="mt-1.5 truncate text-base font-bold sm:text-lg">
                      {featured.name}
                    </h2>
                  </div>
                  <Link
                    to="/meal/$mealId"
                    params={{ mealId: featured.id }}
                    className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-bold text-[var(--meal-ink)] transition-transform active:scale-95 hover:bg-[var(--meal-subtle)]"
                  >
                    <span>Cook</span>
                    <ArrowRight size={14} weight="bold" />
                  </Link>
                </div>
              </m.div>
            ) : (
              <div className="h-60 animate-pulse bg-[var(--meal-subtle)] sm:h-64" />
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Filter Controls: Animated Category Pills + Area Selector + A-Z Index */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Meal categories"
            className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-1"
          >
            {categories.map((cat) => {
              const active =
                !selectedArea &&
                !selectedLetter &&
                !debouncedSearch.trim() &&
                selectedCategory === cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat.name)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--meal-muted)] hover:text-[var(--meal-ink)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--meal-forest)]"
                    />
                  )}
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>

          <div className="shrink-0">
            <select
              aria-label="Filter by world cuisine"
              value={selectedArea ?? ""}
              onChange={(e) => handleSelectArea(e.target.value)}
              className="h-9 rounded-xl border border-[var(--meal-border)] bg-[var(--meal-surface)] px-3 text-xs font-semibold text-[var(--meal-ink)] focus:border-[var(--meal-forest)] focus:outline-none"
            >
              <option value="">All Cuisines (By Category)</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Compact A-Z Recipe Index Strip */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1">
          <span className="mr-1 shrink-0 text-[11px] font-semibold text-[var(--meal-muted)]">
            A–Z:
          </span>
          {ALPHABET.map((letter) => {
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleSelectLetter(letter)}
                className={`font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold transition-colors ${
                  active
                    ? "bg-[var(--meal-accent)] text-white"
                    : "bg-[var(--meal-surface)] text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)] hover:text-[var(--meal-ink)]"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between border-b border-[var(--meal-border)] pb-2.5">
        <h2 className="text-base font-bold tracking-tight">{activeFilterLabel}</h2>
        <span className="font-mono-num text-xs text-[var(--meal-muted)]">
          {mealsQuery.isLoading ? "Loading..." : `${meals.length} recipes`}
        </span>
      </div>

      {/* Recipes Grid / Skeleton / Empty State */}
      {mealsQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="overflow-hidden rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-surface)]"
            >
              <div className="aspect-[4/3] animate-pulse bg-[var(--meal-subtle)]" />
              <div className="space-y-2 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--meal-subtle)]" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-[var(--meal-subtle)]" />
              </div>
            </div>
          ))}
        </div>
      ) : mealsQuery.isError ? (
        <div className="rounded-2xl border border-[var(--meal-accent)]/30 bg-[var(--meal-accent)]/10 p-6 text-center text-sm text-[var(--meal-accent)]">
          Gagal memuat data dari TheMealDB. Periksa koneksi internet atau konfigurasi API key Anda.
        </div>
      ) : meals.length === 0 ? (
        <div className="rounded-2xl border border-[var(--meal-border)] bg-[var(--meal-surface)] p-10 text-center">
          <p className="text-sm font-semibold">Tidak ada resep yang cocok.</p>
          <p className="mt-1 text-xs text-[var(--meal-muted)]">
            Coba kata kunci lain atau pilih kategori hidangan di atas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {meals.map((meal, index) => (
            <MealCard key={meal.id} meal={meal} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
