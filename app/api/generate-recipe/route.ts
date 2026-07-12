import { NextResponse } from "next/server";
import { DeepSeekError, callDeepSeek } from "@/lib/deepseek";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/promptBuilder";
import { validateRecipeJson } from "@/lib/recipeValidator";
import { MAX_HEADCOUNT, MIN_HEADCOUNT } from "@/lib/constants";
import type {
  Dish,
  GenerateRecipeError,
  GenerateRecipeRequest,
  HomemadeRecipeEntry,
  Ingredient,
  RecipeResult,
} from "@/lib/types";

function errorResponse(errorType: GenerateRecipeError["errorType"], message: string, status: number) {
  return NextResponse.json<GenerateRecipeError>({ ok: false, errorType, message }, { status });
}

function isValidRequest(body: unknown): body is GenerateRecipeRequest {
  if (typeof body !== "object" || body === null) return false;
  const v = body as Record<string, unknown>;
  const params = v.wizardParams as Record<string, unknown> | undefined;
  if (!params) return false;
  if (typeof params.headcount !== "number") return false;
  if (params.headcount < MIN_HEADCOUNT || params.headcount > MAX_HEADCOUNT) return false;
  if (params.ingredientMode !== "use_stock" && params.ingredientMode !== "open_shopping") return false;
  if (params.dishPreset === "自定义" && !params.customDishCount) return false;
  return true;
}

function annotateStockUsage(dishes: Dish[], stockSnapshot: Ingredient[] | undefined): {
  dishes: Dish[];
  usedStockIngredientNames: string[];
} {
  const stockNames = (stockSnapshot ?? []).map((i) => i.name.trim());
  const usedStockIngredientNames = new Set<string>();

  const annotatedDishes = dishes.map((dish) => ({
    ...dish,
    ingredients: dish.ingredients.map((ingredient) => {
      const hit = stockNames.some(
        (stockName) => ingredient.name.includes(stockName) || stockName.includes(ingredient.name)
      );
      if (hit) usedStockIngredientNames.add(ingredient.name);
      return { ...ingredient, fromStock: hit };
    }),
  }));

  return { dishes: annotatedDishes, usedStockIngredientNames: Array.from(usedStockIngredientNames) };
}

function attachLibraryNotes(dishes: Dish[], recipeLibrary: HomemadeRecipeEntry[] | undefined): Dish[] {
  if (!recipeLibrary || recipeLibrary.length === 0) return dishes;
  return dishes.map((dish) => {
    if (dish.source !== "recipe_library") return dish;
    const matched = recipeLibrary.find((r) => r.name === dish.name);
    return matched?.note ? { ...dish, note: matched.note } : dish;
  });
}

async function requestRecipeFromDeepSeek(
  systemPrompt: string,
  userPrompt: string
): Promise<ReturnType<typeof validateRecipeJson>> {
  const raw = await callDeepSeek(systemPrompt, userPrompt);
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { valid: false, reason: "AI 返回内容不是合法 JSON" };
  }
  return validateRecipeJson(parsed);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("invalid_input", "请求格式不正确", 400);
  }

  if (!isValidRequest(body)) {
    return errorResponse("invalid_input", "请求参数不完整或不合法", 400);
  }

  const { wizardParams, stockSnapshot, recipeLibrary } = body;
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(
    wizardParams,
    wizardParams.ingredientMode === "use_stock" ? stockSnapshot : undefined,
    recipeLibrary
  );

  try {
    let result = await requestRecipeFromDeepSeek(systemPrompt, userPrompt);

    if (!result.valid) {
      result = await requestRecipeFromDeepSeek(
        systemPrompt,
        `${userPrompt}\n\n（提示：你上一次的输出不符合要求的 JSON 结构：${result.reason}，请严格按 system prompt 中的字段结构重新输出）`
      );
    }

    if (!result.valid) {
      return errorResponse("parse_error", "AI 返回内容异常，请重新生成", 502);
    }

    const dishesWithNotes = attachLibraryNotes(result.data.dishes, recipeLibrary);
    const { dishes, usedStockIngredientNames } = annotateStockUsage(
      dishesWithNotes,
      wizardParams.ingredientMode === "use_stock" ? stockSnapshot : undefined
    );

    if (process.env.NODE_ENV !== "production" && wizardParams.ingredientMode === "use_stock") {
      const totalIngredientCount = new Set(dishes.flatMap((d) => d.ingredients.map((i) => i.name))).size;
      const hitRatio = totalIngredientCount > 0 ? usedStockIngredientNames.length / totalIngredientCount : 0;
      console.log(
        `[generate-recipe] 库存命中比例: ${usedStockIngredientNames.length}/${totalIngredientCount} (${(hitRatio * 100).toFixed(0)}%)`
      );
    }

    const data: RecipeResult = {
      dishes,
      shoppingList: result.data.shoppingList,
      usedStockIngredientNames,
    };

    return NextResponse.json({ ok: true, data });
  } catch (err) {
    if (err instanceof DeepSeekError) {
      return errorResponse("api_error", "菜谱生成服务暂时不可用，请稍后重试", 502);
    }
    if (err instanceof Error && err.name === "TimeoutError") {
      return errorResponse("timeout", "生成超时，请重试", 504);
    }
    return errorResponse("api_error", "菜谱生成服务暂时不可用，请稍后重试", 502);
  }
}
