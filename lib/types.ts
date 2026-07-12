// ---------- 食材库存 ----------

export type IngredientCategory = "生鲜" | "调料" | "干货" | "其他";

export interface Ingredient {
  id: string;
  name: string;
  category: IngredientCategory;
  quantityText: string;
  note?: string;
  updatedAt: string;
}

export interface InventoryState {
  version: 1;
  ingredients: Ingredient[];
}

// ---------- 今日点餐向导 ----------

export type MealDirection = "清淡" | "解馋" | "营养搭配" | "随机";

export type IngredientMode = "use_stock" | "open_shopping";

export type DishPreset = "一菜一汤" | "两菜一汤" | "三菜一汤" | "自定义";

export interface WizardParams {
  direction: MealDirection;
  ingredientMode: IngredientMode;
  headcount: number;
  dishPreset: DishPreset;
  customDishCount?: number;
}

// ---------- AI 生成结果 ----------

export interface RecipeStep {
  order: number;
  instruction: string;
  estimatedMinutes: number;
}

export interface RecipeIngredientUsage {
  name: string;
  amount: string;
  fromStock: boolean;
}

export type DishType = "dish" | "soup";

// ---------- 统一口味标签体系 ----------

export type TasteTag = "清淡" | "辣" | "重油" | "甜口" | "酸口" | "咸鲜";

export type MeatVegRatio = "荤食为主" | "素食为主" | "荤素均衡";

export type DishSource = "ai_generated" | "recipe_library";

export interface Dish {
  name: string;
  type: DishType;
  source: DishSource;
  tasteTags: TasteTag[];
  meatVegRatio: MeatVegRatio;
  note?: string; // 仅 source === "recipe_library" 且此前保存过做法备注时才有
  ingredients: RecipeIngredientUsage[];
  steps: RecipeStep[];
}

export interface ShoppingListItem {
  name: string;
  amount: string;
}

export interface RecipeResult {
  dishes: Dish[];
  shoppingList?: ShoppingListItem[];
  usedStockIngredientNames: string[];
}

// ---------- API Route 请求/响应 ----------

export interface GenerateRecipeRequest {
  wizardParams: WizardParams;
  stockSnapshot?: Ingredient[];
  recipeLibrary?: HomemadeRecipeEntry[];
}

export interface GenerateRecipeResponse {
  ok: true;
  data: RecipeResult;
}

export type GenerateRecipeErrorType =
  | "api_error"
  | "parse_error"
  | "invalid_input"
  | "timeout";

export interface GenerateRecipeError {
  ok: false;
  errorType: GenerateRecipeErrorType;
  message: string;
}

// ---------- 库存反馈 ----------

export type FeedbackChoice = "used_up" | "some_left" | "barely_used";

// ---------- 饮食记录 ----------

export type DietSourceType = "app_generated" | "takeout" | "homemade";

export interface DietRecord {
  id: string;
  date: string; // YYYY-MM-DD
  sourceType: DietSourceType;
  dishName: string;
  tasteTags: TasteTag[];
  meatVegRatio: MeatVegRatio;
  note?: string;
  createdAt: string;
}

export interface HomemadeRecipeEntry {
  id: string;
  name: string;
  tasteTags: TasteTag[];
  meatVegRatio: MeatVegRatio;
  isFavorite: boolean;
  note?: string;
  updatedAt: string;
}

export interface NewTakeoutRecordInput {
  name: string;
  tasteTags: TasteTag[];
  meatVegRatio: MeatVegRatio;
  note?: string;
}

export interface NewHomemadeRecordInput {
  name: string;
  tasteTags: TasteTag[];
  meatVegRatio: MeatVegRatio;
  isFavorite: boolean;
  note?: string;
}

// ---------- 候选食材匹配（记录自制菜时的 AI 预填） ----------

export interface MatchIngredientsResponse {
  ok: true;
  matchedNames: string[];
}
