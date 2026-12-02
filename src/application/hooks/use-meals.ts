import {
  fetchAreas,
  fetchCategories,
  fetchRandomMeal,
  filterMealsByArea,
  filterMealsByCategory,
  listMealsByFirstLetter,
  lookupMealById,
  searchMealsByName,
} from "@/infrastructure/api/themealdb.api";
import { useMealStore } from "@/presentation/stores/meal.store";
import { useQuery } from "@tanstack/react-query";

export function useCategoriesQuery() {
  const apiKey = useMealStore((s) => s.customApiKey);
  return useQuery({
    queryKey: ["mealdb", "categories", apiKey],
    queryFn: ({ signal }) => fetchCategories(signal),
  });
}

export function useAreasQuery() {
  const apiKey = useMealStore((s) => s.customApiKey);
  return useQuery({
    queryKey: ["mealdb", "areas", apiKey],
    queryFn: ({ signal }) => fetchAreas(signal),
  });
}

export function useRandomMealQuery() {
  const apiKey = useMealStore((s) => s.customApiKey);
  return useQuery({
    queryKey: ["mealdb", "random", apiKey],
    queryFn: ({ signal }) => fetchRandomMeal(signal),
    staleTime: 0,
  });
}

export function useExploreMealsQuery(params: {
  search: string;
  letter: string | null;
  category: string;
  area: string | null;
}) {
  const apiKey = useMealStore((s) => s.customApiKey);
  return useQuery({
    queryKey: ["mealdb", "explore", params, apiKey],
    queryFn: ({ signal }) => {
      const trimmed = params.search.trim();
      if (trimmed.length > 0) {
        return searchMealsByName(trimmed, signal);
      }
      if (params.letter) {
        return listMealsByFirstLetter(params.letter, signal);
      }
      if (params.area) {
        return filterMealsByArea(params.area, signal);
      }
      return filterMealsByCategory(params.category, signal);
    },
  });
}

export function useMealDetailQuery(mealId: string) {
  const apiKey = useMealStore((s) => s.customApiKey);
  return useQuery({
    queryKey: ["mealdb", "detail", mealId, apiKey],
    queryFn: ({ signal }) => lookupMealById(mealId, signal),
    enabled: mealId.trim().length > 0,
  });
}
