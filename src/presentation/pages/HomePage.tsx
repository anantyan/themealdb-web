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
    <div className="space-y-6 lg:space-y-5">
      {/* Compact Asymmetric Split Hero (< 1 viewport) */}
      <section className="fluent-card grid grid-cols-1 items-center gap-5 rounded-xl p-5 lg:grid-cols-[1.18fr_0.82fr] lg:gap-6 lg:p-5">
        <div className="space-y-3.5 lg:space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[var(--meal-forest-soft)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--meal-forest)]">
            <Sparkle size={13} weight="fill" />
            <span>Global Home Kitchen Atlas</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--meal-ink)] leading-[1.14] sm:text-3xl lg:text-[28px] lg:leading-[1.15]">
            Fresh recipes, tactile cooking steps, zero bloat.
          </h1>

          <p className="max-w-xl text-[15px] leading-relaxed text-[var(--meal-muted)] lg:text-[13px]">
            Explore curated dishes by ingredient origin, tick ingredients off live as you cook, and
            keep your personal cookbook right in your browser.
          </p>

          {/* Search Bar */}
          <div className="flex flex-col gap-2.5 pt-0.5 sm:flex-row">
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
                className="fluent-control fluent-input w-full rounded-lg pr-9 pl-10 text-[var(--meal-ink)] placeholder:text-[var(--meal-muted)]/75 focus:border-[var(--meal-forest)] focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchInput("");
                    setDebouncedSearch("");
                  }}
                  className="fluent-touch absolute top-1/2 right-1 flex w-10 -translate-y-1/2 items-center justify-center rounded-md text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)] lg:h-7 lg:w-7"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => void randomQuery.refetch()}
              disabled={randomQuery.isFetching}
              className="fluent-touch flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--meal-accent)] px-5 text-sm font-bold text-white shadow-sm transition-transform active:scale-[0.98] hover:bg-[var(--meal-accent-hover)] disabled:opacity-60 lg:h-8 lg:px-4 lg:text-xs"
            >
              <Shuffle size={15} weight="bold" />
              <span>Surprise Me</span>
            </button>
          </div>
        </div>

        {/* Chef's Random Pick Spotlight */}
        <div className="relative min-h-[210px] overflow-hidden rounded-xl border border-[var(--meal-border)] bg-[var(--meal-subtle)] lg:min-h-[196px]">
          <AnimatePresence mode="wait">
            {featured ? (
              <m.div
                key={featured.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
                className="relative h-full min-h-[210px] lg:min-h-[196px]"
              >
                <img
                  src={featured.thumb}
                  alt={featured.name}
                  className="h-56 w-full object-cover sm:h-60 lg:h-52"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white lg:p-3.5">
                  <div className="min-w-0">
                    <span className="inline-block rounded-md bg-[var(--meal-accent)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      Chef&apos;s Pick · {featured.area || featured.category}
                    </span>
                    <h2 className="mt-1 truncate text-base font-bold sm:text-lg lg:text-sm">
                      {featured.name}
                    </h2>
                  </div>
                  <Link
                    to="/meal/$mealId"
                    params={{ mealId: featured.id }}
                    className="fluent-touch flex h-11 shrink-0 items-center gap-1.5 rounded-lg bg-white px-4 text-sm font-bold text-[var(--meal-ink)] shadow-sm transition-transform active:scale-95 hover:bg-[var(--meal-subtle)] lg:h-8 lg:px-3 lg:text-xs"
                  >
                    <span>Cook</span>
                    <ArrowRight size={14} weight="bold" />
                  </Link>
                </div>
              </m.div>
            ) : (
              <div className="h-56 animate-pulse bg-[var(--meal-subtle)] sm:h-60 lg:h-52" />
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Filter Controls: Animated Category Pills + Area Selector + A-Z Index */}
      <section className="space-y-3 lg:space-y-2.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                  className={`fluent-tab relative shrink-0 rounded-lg font-semibold transition-colors ${
                    active ? "text-white" : "text-[var(--meal-muted)] hover:text-[var(--meal-ink)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="active-category-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--meal-forest)]"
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
              className="fluent-control fluent-input w-full rounded-lg px-3 font-semibold text-[var(--meal-ink)] focus:border-[var(--meal-forest)] focus:outline-none sm:w-auto"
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

        {/* Compact A-Z Recipe Index Strip (44px touch on mobile, 28px on desktop) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:gap-1">
          <span className="mr-1 shrink-0 text-xs font-semibold text-[var(--meal-muted)] lg:text-[11px]">
            A–Z:
          </span>
          {ALPHABET.map((letter) => {
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleSelectLetter(letter)}
                className={`font-mono-num flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors lg:h-7 lg:w-7 lg:rounded-md lg:text-[11px] ${
                  active
                    ? "bg-[var(--meal-accent)] text-white"
                    : "border border-[var(--meal-border)] bg-[var(--meal-surface)] text-[var(--meal-muted)] hover:bg-[var(--meal-subtle)] hover:text-[var(--meal-ink)]"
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
        <h2 className="text-base font-bold tracking-tight lg:text-sm">{activeFilterLabel}</h2>
        <span className="font-mono-num text-xs text-[var(--meal-muted)] lg:text-[11px]">
          {mealsQuery.isLoading ? "Loading..." : `${meals.length} recipes`}
        </span>
      </div>

      {/* Recipes Grid / Skeleton / Empty State */}
      {mealsQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-3.5 xl:grid-cols-5">
          {SKELETON_KEYS.map((key) => (
            <div
              key={key}
              className="overflow-hidden rounded-xl border border-[var(--meal-border)] bg-[var(--meal-surface)]"
            >
              <div className="aspect-[4/3] animate-pulse bg-[var(--meal-subtle)]" />
              <div className="space-y-2 p-4 lg:p-3">
                <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--meal-subtle)]" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-[var(--meal-subtle)]" />
              </div>
            </div>
          ))}
        </div>
      ) : mealsQuery.isError ? (
        <div className="rounded-xl border border-[var(--meal-accent)]/30 bg-[var(--meal-accent)]/10 p-6 text-center text-sm text-[var(--meal-accent)]">
          Gagal memuat data dari TheMealDB. Periksa koneksi internet atau konfigurasi API key Anda.
        </div>
      ) : meals.length === 0 ? (
        <div className="fluent-card rounded-xl p-10 text-center">
          <p className="text-sm font-semibold">Tidak ada resep yang cocok.</p>
          <p className="mt-1 text-xs text-[var(--meal-muted)]">
            Coba kata kunci lain atau pilih kategori hidangan di atas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-3.5 xl:grid-cols-5">
          {meals.map((meal, index) => (
            <MealCard key={meal.id} meal={meal} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
