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
import { useQuery } from "@tanstack/react-query";

export function useCategoriesQuery() {
  return useQuery({
    queryKey: ["mealdb", "categories"],
    queryFn: ({ signal }) => fetchCategories(signal),
  });
}

export function useAreasQuery() {
  return useQuery({
    queryKey: ["mealdb", "areas"],
    queryFn: ({ signal }) => fetchAreas(signal),
  });
}

export function useRandomMealQuery() {
  return useQuery({
    queryKey: ["mealdb", "random"],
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
  return useQuery({
    queryKey: ["mealdb", "explore", params],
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
  return useQuery({
    queryKey: ["mealdb", "detail", mealId],
    queryFn: ({ signal }) => lookupMealById(mealId, signal),
    enabled: mealId.trim().length > 0,
  });
}
