import { useMealStore } from "@/presentation/stores/meal.store";
import { beforeEach, describe, expect, it } from "vitest";

describe("useMealStore persistence state", () => {
  beforeEach(() => {
    useMealStore.setState({
      bookmarks: [],
      checkedIngredients: {},
    });
  });

  it("toggles recipe bookmarks and clears bookmarks", () => {
    const sample = {
      id: "52772",
      name: "Teriyaki Chicken Casserole",
      thumb: "https://example.com/teriyaki.jpg",
      category: "Chicken",
    };

    useMealStore.getState().toggleBookmark(sample);
    expect(useMealStore.getState().bookmarks).toHaveLength(1);

    useMealStore.getState().toggleBookmark(sample);
    expect(useMealStore.getState().bookmarks).toHaveLength(0);

    useMealStore.getState().toggleBookmark(sample);
    useMealStore.getState().clearBookmarks();
    expect(useMealStore.getState().bookmarks).toEqual([]);
  });

  it("tracks ingredient preparation checkboxes accurately", () => {
    useMealStore.getState().toggleIngredientCheck("52772", "Soy Sauce");
    expect(useMealStore.getState().checkedIngredients["52772"]).toEqual(["Soy Sauce"]);

    useMealStore.getState().toggleIngredientCheck("52772", "Soy Sauce");
    expect(useMealStore.getState().checkedIngredients["52772"]).toEqual([]);
  });
});
