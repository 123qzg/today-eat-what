import type {
  DietRecord,
  HomemadeRecipeEntry,
  Ingredient,
  InventoryState,
  RecipeResult,
} from "./types";

const INVENTORY_KEY = "today-eat-inventory";
const LAST_RECIPE_KEY = "today-eat-last-recipe";
const DIET_RECORDS_KEY = "today-eat-diet-records";
const HOMEMADE_RECIPES_KEY = "today-eat-homemade-recipes";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadInventory(): InventoryState {
  if (!isBrowser()) return { version: 1, ingredients: [] };

  const raw = window.localStorage.getItem(INVENTORY_KEY);
  if (!raw) return { version: 1, ingredients: [] };

  try {
    const parsed = JSON.parse(raw) as InventoryState;
    if (!parsed || !Array.isArray(parsed.ingredients)) {
      return { version: 1, ingredients: [] };
    }
    return parsed;
  } catch {
    return { version: 1, ingredients: [] };
  }
}

export function saveInventory(state: InventoryState) {
  if (!isBrowser()) return;
  window.localStorage.setItem(INVENTORY_KEY, JSON.stringify(state));
}

export function createIngredientId(): string {
  return crypto.randomUUID();
}

export function saveLastRecipe(result: RecipeResult) {
  if (!isBrowser()) return;
  window.sessionStorage.setItem(LAST_RECIPE_KEY, JSON.stringify(result));
}

export function loadLastRecipe(): RecipeResult | null {
  if (!isBrowser()) return null;
  const raw = window.sessionStorage.getItem(LAST_RECIPE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as RecipeResult;
  } catch {
    return null;
  }
}

export function loadDietRecords(): DietRecord[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(DIET_RECORDS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DietRecord[]) : [];
  } catch {
    return [];
  }
}

export function saveDietRecords(records: DietRecord[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(DIET_RECORDS_KEY, JSON.stringify(records));
}

export function loadHomemadeRecipes(): HomemadeRecipeEntry[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(HOMEMADE_RECIPES_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HomemadeRecipeEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveHomemadeRecipes(recipes: HomemadeRecipeEntry[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(HOMEMADE_RECIPES_KEY, JSON.stringify(recipes));
}

export function createRecordId(): string {
  return crypto.randomUUID();
}

export function todayDateString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export type { Ingredient };
