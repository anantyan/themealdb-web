export interface MealIngredient {
  name: string;
  measure: string;
}

export interface MealSummary {
  id: string;
  name: string;
  thumb: string;
  category?: string;
  area?: string;
}

export interface MealDetail extends MealSummary {
  instructions: string;
  steps: string[];
  tags: string[];
  youtubeUrl: string | null;
  youtubeId: string | null;
  sourceUrl: string | null;
  ingredients: MealIngredient[];
}

export interface MealCategory {
  id: string;
  name: string;
  thumb: string;
  description: string;
}

export type RawMealRecord = Record<string, string | null | undefined>;

export function extractIngredients(raw: RawMealRecord): MealIngredient[] {
  const out: MealIngredient[] = [];
  for (let i = 1; i <= 20; i += 1) {
    const name = (raw[`strIngredient${i}`] ?? "").trim();
    if (!name) continue;
    const measure = (raw[`strMeasure${i}`] ?? "").trim();
    out.push({ name, measure: measure || "to taste" });
  }
  return out;
}

export function extractYoutubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const vParam = parsed.searchParams.get("v");
    if (vParam && /^[a-zA-Z0-9_-]{6,20}$/.test(vParam)) {
      return vParam;
    }
    const segs = parsed.pathname.split("/").filter(Boolean);
    const last = segs[segs.length - 1];
    if (last && /^[a-zA-Z0-9_-]{6,20}$/.test(last)) {
      return last;
    }
  } catch {
    return null;
  }
  return null;
}

export function parseInstructions(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const blocks = normalized
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:step\s*\d+\s*[:.-]?|\d+[.)]\s+)/i, "").trim())
    .filter((line) => line.length > 2 && !/^\d+$/.test(line));

  if (blocks.length >= 2) {
    return blocks;
  }

  return normalized
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

export function toMealSummary(raw: RawMealRecord): MealSummary {
  return {
    id: (raw.idMeal ?? "").trim(),
    name: (raw.strMeal ?? "Untitled Recipe").trim(),
    thumb: (raw.strMealThumb ?? "").trim(),
    category: raw.strCategory?.trim() || undefined,
    area: raw.strArea?.trim() || undefined,
  };
}

export function toMealDetail(raw: RawMealRecord): MealDetail {
  const youtubeUrl = raw.strYoutube?.trim() || null;
  const rawTags = (raw.strTags ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return {
    ...toMealSummary(raw),
    instructions: (raw.strInstructions ?? "").trim(),
    steps: parseInstructions(raw.strInstructions),
    tags: rawTags,
    youtubeUrl,
    youtubeId: extractYoutubeId(youtubeUrl),
    sourceUrl: raw.strSource?.trim() || null,
    ingredients: extractIngredients(raw),
  };
}
