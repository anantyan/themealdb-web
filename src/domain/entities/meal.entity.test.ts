import {
  extractIngredients,
  extractYoutubeId,
  parseInstructions,
  toMealDetail,
} from "@/domain/entities/meal.entity";
import { describe, expect, it } from "vitest";

describe("Meal entity pure mappers", () => {
  it("extracts non-empty ingredients and falls back measure to 'to taste'", () => {
    const ingredients = extractIngredients({
      strIngredient1: "Salmon",
      strMeasure1: "500g",
      strIngredient2: "Sea Salt",
      strMeasure2: "",
      strIngredient3: "   ",
      strMeasure3: "1 tsp",
    });

    expect(ingredients).toEqual([
      { name: "Salmon", measure: "500g" },
      { name: "Sea Salt", measure: "to taste" },
    ]);
  });

  it("extracts YouTube IDs from standard watch, short youtu.be, and embed URLs", () => {
    expect(extractYoutubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(extractYoutubeId("https://youtu.be/abc123_XYz")).toBe("abc123_XYz");
    expect(extractYoutubeId("")).toBeNull();
    expect(extractYoutubeId("not-a-url")).toBeNull();
  });

  it("parses cooking instructions into clean numbered steps and maps full detail", () => {
    const detail = toMealDetail({
      idMeal: "52959",
      strMeal: "Baked Salmon with Fennel",
      strCategory: "Seafood",
      strArea: "British",
      strMealThumb: "https://example.com/salmon.jpg",
      strTags: "Paleo,Keto, Fish ",
      strYoutube: "https://www.youtube.com/watch?v=12345678",
      strInstructions: "1. Heat oven to 180C.\r\n2. Roast salmon for 18 minutes.",
      strIngredient1: "Fennel",
      strMeasure1: "2 bulbs",
    });

    expect(detail.id).toBe("52959");
    expect(detail.tags).toEqual(["Paleo", "Keto", "Fish"]);
    expect(detail.youtubeId).toBe("12345678");
    expect(detail.steps).toEqual(["Heat oven to 180C.", "Roast salmon for 18 minutes."]);
    expect(detail.ingredients).toEqual([{ name: "Fennel", measure: "2 bulbs" }]);
    expect(parseInstructions("")).toEqual([]);
  });
});
