import type {
  DishPreset,
  DietSourceType,
  FeedbackChoice,
  IngredientCategory,
  IngredientMode,
  MealDirection,
  MeatVegRatio,
  TasteTag,
} from "./types";

export const INGREDIENT_CATEGORIES: IngredientCategory[] = [
  "生鲜",
  "调料",
  "干货",
  "其他",
];

export const MEAL_DIRECTIONS: { value: MealDirection; label: string; description: string }[] = [
  { value: "清淡", label: "清淡", description: "少油少盐，口味清爽" },
  { value: "解馋", label: "解馋", description: "重口味，过瘾下饭" },
  { value: "营养搭配", label: "营养搭配", description: "荤素均衡，注重营养" },
  { value: "随机", label: "随机", description: "都可以，随便安排" },
];

export const INGREDIENT_MODES: { value: IngredientMode; label: string; description: string }[] = [
  { value: "use_stock", label: "优先使用现有库存", description: "尽量用家里已有的食材" },
  { value: "open_shopping", label: "不受库存限制", description: "可以自由采购，随意设计" },
];

export const DISH_PRESETS: { value: DishPreset; label: string }[] = [
  { value: "一菜一汤", label: "一菜一汤" },
  { value: "两菜一汤", label: "两菜一汤" },
  { value: "三菜一汤", label: "三菜一汤" },
  { value: "自定义", label: "自定义菜品数量" },
];

export const FEEDBACK_CHOICES: { value: FeedbackChoice; label: string }[] = [
  { value: "used_up", label: "用完了" },
  { value: "some_left", label: "还剩一些" },
  { value: "barely_used", label: "基本没动" },
];

export const MIN_HEADCOUNT = 1;
export const MAX_HEADCOUNT = 10;

export const TASTE_TAG_OPTIONS: { value: TasteTag; label: string }[] = [
  { value: "清淡", label: "清淡" },
  { value: "辣", label: "辣 / 麻辣" },
  { value: "重油", label: "重油 / 重口" },
  { value: "甜口", label: "甜口" },
  { value: "酸口", label: "酸口（糖醋、酸辣类）" },
  { value: "咸鲜", label: "咸鲜（默认）" },
];

export const TASTE_TAG_VALUES: TasteTag[] = TASTE_TAG_OPTIONS.map((o) => o.value);

export const MEAT_VEG_RATIO_OPTIONS: { value: MeatVegRatio; label: string }[] = [
  { value: "荤食为主", label: "荤食为主" },
  { value: "素食为主", label: "素食为主" },
  { value: "荤素均衡", label: "荤素均衡" },
];

export const MEAT_VEG_RATIO_VALUES: MeatVegRatio[] = MEAT_VEG_RATIO_OPTIONS.map((o) => o.value);

export const DIET_SOURCE_LABELS: Record<DietSourceType, string> = {
  app_generated: "App生成",
  takeout: "外卖/外食",
  homemade: "自制",
};
