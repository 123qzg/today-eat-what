import { MEAT_VEG_RATIO_VALUES, TASTE_TAG_VALUES } from "./constants";
import type {
  Dish,
  DishSource,
  MeatVegRatio,
  RecipeIngredientUsage,
  RecipeResult,
  RecipeStep,
  ShoppingListItem,
  TasteTag,
} from "./types";

function isRecipeStep(value: unknown): value is RecipeStep {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.order === "number" &&
    typeof v.instruction === "string" &&
    v.instruction.trim().length > 0 &&
    typeof v.estimatedMinutes === "number"
  );
}

function isIngredientUsage(value: unknown): value is RecipeIngredientUsage {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    v.name.trim().length > 0 &&
    typeof v.amount === "string" &&
    typeof v.fromStock === "boolean"
  );
}

function isTasteTag(value: unknown): value is TasteTag {
  return typeof value === "string" && (TASTE_TAG_VALUES as string[]).includes(value);
}

function isMeatVegRatio(value: unknown): value is MeatVegRatio {
  return typeof value === "string" && (MEAT_VEG_RATIO_VALUES as string[]).includes(value);
}

function isDishSource(value: unknown): value is DishSource {
  return value === "ai_generated" || value === "recipe_library";
}

function isDish(value: unknown): value is Dish {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    v.name.trim().length > 0 &&
    (v.type === "dish" || v.type === "soup") &&
    isDishSource(v.source) &&
    (v.note === undefined || typeof v.note === "string") &&
    Array.isArray(v.tasteTags) &&
    v.tasteTags.length > 0 &&
    v.tasteTags.every(isTasteTag) &&
    isMeatVegRatio(v.meatVegRatio) &&
    Array.isArray(v.ingredients) &&
    v.ingredients.length > 0 &&
    v.ingredients.every(isIngredientUsage) &&
    Array.isArray(v.steps) &&
    v.steps.length > 0 &&
    v.steps.every(isRecipeStep)
  );
}

function isShoppingListItem(value: unknown): value is ShoppingListItem {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === "string" && typeof v.amount === "string";
}

export function validateRecipeJson(
  raw: unknown
): { valid: true; data: Omit<RecipeResult, "usedStockIngredientNames"> } | { valid: false; reason: string } {
  if (typeof raw !== "object" || raw === null) {
    return { valid: false, reason: "返回内容不是对象" };
  }
  const v = raw as Record<string, unknown>;

  if (!Array.isArray(v.dishes) || v.dishes.length === 0) {
    return { valid: false, reason: "dishes 字段缺失或为空数组" };
  }
  if (!v.dishes.every(isDish)) {
    return { valid: false, reason: "dishes 中存在格式不正确的菜品" };
  }
  if (v.shoppingList !== undefined) {
    if (!Array.isArray(v.shoppingList) || !v.shoppingList.every(isShoppingListItem)) {
      return { valid: false, reason: "shoppingList 字段格式不正确" };
    }
  }

  return {
    valid: true,
    data: {
      dishes: v.dishes as Dish[],
      shoppingList: v.shoppingList as ShoppingListItem[] | undefined,
    },
  };
}
