import {
  type MealCategory,
  type MealDetail,
  type MealSummary,
  type RawMealRecord,
  toMealDetail,
  toMealSummary,
} from "@/domain/entities/meal.entity";
import { useMealStore } from "@/presentation/stores/meal.store";

const THEMEALDB_ORIGIN = "https://www.themealdb.com/api/json/v1";

export function resolveMealDbKey(explicitKey?: string): string {
  const candidate = (explicitKey ?? useMealStore.getState().customApiKey).trim();
  return candidate.length > 0 ? candidate : "1";
}

async function fetchJson<T>(path: string, signal?: AbortSignal, explicitKey?: string): Promise<T> {
  const key = encodeURIComponent(resolveMealDbKey(explicitKey));
  const resp = await fetch(`${THEMEALDB_ORIGIN}/${key}/${path}`, { signal });
  if (!resp.ok) {
    throw new Error(`TheMealDB API returned HTTP ${resp.status}`);
  }
  return (await resp.json()) as T;
}

interface CategoriesResp {
  categories: Array<{
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
  }> | null;
}

interface MealsResp {
  meals: RawMealRecord[] | null;
}

interface AreasResp {
  meals: Array<{ strArea: string }> | null;
}

export async function fetchCategories(signal?: AbortSignal): Promise<MealCategory[]> {
  const data = await fetchJson<CategoriesResp>("categories.php", signal);
  return (data.categories ?? []).map((c) => ({
    id: c.idCategory,
    name: c.strCategory,
    thumb: c.strCategoryThumb,
    description: c.strCategoryDescription,
  }));
}

export async function fetchAreas(signal?: AbortSignal): Promise<string[]> {
  const data = await fetchJson<AreasResp>("list.php?a=list", signal);
  return (data.meals ?? [])
    .map((m) => m.strArea.trim())
    .filter((a) => a.length > 0 && a.toLowerCase() !== "unknown");
}

export async function filterMealsByCategory(
  category: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await fetchJson<MealsResp>(`filter.php?c=${encodeURIComponent(category)}`, signal);
  return (data.meals ?? []).map((raw) => ({
    ...toMealSummary(raw),
    category,
  }));
}

export async function filterMealsByArea(
  area: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await fetchJson<MealsResp>(`filter.php?a=${encodeURIComponent(area)}`, signal);
  return (data.meals ?? []).map((raw) => ({
    ...toMealSummary(raw),
    area,
  }));
}

export async function searchMealsByName(
  query: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await fetchJson<MealsResp>(`search.php?s=${encodeURIComponent(query)}`, signal);
  return (data.meals ?? []).map(toMealSummary);
}

export async function listMealsByFirstLetter(
  letter: string,
  signal?: AbortSignal,
): Promise<MealSummary[]> {
  const data = await fetchJson<MealsResp>(`search.php?f=${encodeURIComponent(letter)}`, signal);
  return (data.meals ?? []).map(toMealSummary);
}

export async function fetchRandomMeal(signal?: AbortSignal): Promise<MealDetail | null> {
  const data = await fetchJson<MealsResp>("random.php", signal);
  const first = data.meals?.[0];
  return first ? toMealDetail(first) : null;
}

export async function lookupMealById(
  mealId: string,
  signal?: AbortSignal,
): Promise<MealDetail | null> {
  const data = await fetchJson<MealsResp>(`lookup.php?i=${encodeURIComponent(mealId)}`, signal);
  const first = data.meals?.[0];
  return first ? toMealDetail(first) : null;
}

export async function verifyMealDbKey(apiKey: string): Promise<boolean> {
  const data = await fetchJson<CategoriesResp>("categories.php", undefined, apiKey);
  return Array.isArray(data.categories) && data.categories.length > 0;
}
