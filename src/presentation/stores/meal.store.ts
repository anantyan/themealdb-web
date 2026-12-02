import type { MealSummary } from "@/domain/entities/meal.entity";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MealStoreState {
  bookmarks: MealSummary[];
  checkedIngredients: Record<string, string[]>;
  customApiKey: string;
  toggleBookmark: (meal: MealSummary) => void;
  removeBookmark: (id: string) => void;
  clearBookmarks: () => void;
  toggleIngredientCheck: (mealId: string, ingredientName: string) => void;
  clearCheckedIngredients: (mealId: string) => void;
  setCustomApiKey: (key: string) => void;
}

export const useMealStore = create<MealStoreState>()(
  persist(
    (set) => ({
      bookmarks: [],
      checkedIngredients: {},
      customApiKey: "",
      toggleBookmark: (meal) =>
        set((state) => {
          const exists = state.bookmarks.some((b) => b.id === meal.id);
          return {
            bookmarks: exists
              ? state.bookmarks.filter((b) => b.id !== meal.id)
              : [meal, ...state.bookmarks],
          };
        }),
      removeBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== id),
        })),
      clearBookmarks: () => set({ bookmarks: [] }),
      toggleIngredientCheck: (mealId, ingredientName) =>
        set((state) => {
          const current = state.checkedIngredients[mealId] ?? [];
          const next = current.includes(ingredientName)
            ? current.filter((item) => item !== ingredientName)
            : [...current, ingredientName];
          return {
            checkedIngredients: {
              ...state.checkedIngredients,
              [mealId]: next,
            },
          };
        }),
      clearCheckedIngredients: (mealId) =>
        set((state) => {
          const copy = { ...state.checkedIngredients };
          delete copy[mealId];
          return { checkedIngredients: copy };
        }),
      setCustomApiKey: (customApiKey) => set({ customApiKey: customApiKey.trim() }),
    }),
    {
      name: "pantrycraft-mealdb-v1",
      partialize: (state) => ({
        bookmarks: state.bookmarks,
        checkedIngredients: state.checkedIngredients,
        customApiKey: state.customApiKey,
      }),
    },
  ),
);
