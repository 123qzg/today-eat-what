import { TASTE_TAG_VALUES, MEAT_VEG_RATIO_VALUES } from "./constants";
import type { HomemadeRecipeEntry, Ingredient, MealDirection, WizardParams } from "./types";

const JSON_SCHEMA_EXAMPLE = `{
  "dishes": [
    {
      "name": "番茄炒蛋",
      "type": "dish",
      "source": "ai_generated",
      "tasteTags": ["咸鲜"],
      "meatVegRatio": "荤素均衡",
      "ingredients": [
        { "name": "番茄", "amount": "300克", "fromStock": true },
        { "name": "鸡蛋", "amount": "3个", "fromStock": false }
      ],
      "steps": [
        { "order": 1, "instruction": "番茄切块，鸡蛋打散", "estimatedMinutes": 3 },
        { "order": 2, "instruction": "热锅倒油，倒入蛋液炒至凝固盛出", "estimatedMinutes": 2 },
        { "order": 3, "instruction": "锅内放番茄块翻炒出汁，加入炒蛋、盐调味", "estimatedMinutes": 5 }
      ]
    }
  ],
  "shoppingList": [
    { "name": "鸡蛋", "amount": "3个" }
  ]
}`;

function describeDishCount(params: WizardParams): string {
  switch (params.dishPreset) {
    case "一菜一汤":
      return "必须生成恰好 2 道：1 道 dish 类型的菜 + 1 道 soup 类型的汤";
    case "两菜一汤":
      return "必须生成恰好 3 道：2 道 dish 类型的菜 + 1 道 soup 类型的汤";
    case "三菜一汤":
      return "必须生成恰好 4 道：3 道 dish 类型的菜 + 1 道 soup 类型的汤";
    case "自定义":
      return `必须生成恰好 ${params.customDishCount ?? 1} 道菜品（type 可自行安排为 dish 或 soup）`;
  }
}

export function buildSystemPrompt(): string {
  return `你是一位经验丰富的家庭厨师和营养师，帮助用户规划一顿家常餐。

请严格按照以下 JSON 结构输出，不要输出任何 JSON 之外的文字、不要用 markdown 代码块包裹：

${JSON_SCHEMA_EXAMPLE}

字段说明与要求：
- dishes：菜品数组，每道菜含 name（菜名）、type（"dish" 或 "soup"）、source、tasteTags、meatVegRatio、ingredients（食材及用量数组）、steps（制作步骤数组）
- source：必须是 "ai_generated"（本次新生成的菜）或 "recipe_library"（从用户提供的"我的菜谱库"里选用的菜，见下方选用规则）
- 即使某道菜 source 是 "recipe_library"，也仍然需要你根据菜名补充合理的 ingredients 和 steps 作为参考做法（用户之前只记了菜名，没有存详细做法）
- ingredients[].amount：必须根据用餐人数用常识配比现算出的具体用量（如"每人约150-200克主料"），不要照抄库存里"大半瓶""少许"这类模糊描述
- ingredients[].fromStock：如果这个食材是用户当前库存里已有的，标记为 true，否则 false
- steps[].instruction：一个连续的操作动作，不要把整道菜的做法写在一步里，也不要拆得过细（每道菜步骤数控制在3-8步）
- steps[].estimatedMinutes：这一步预计耗时的整数分钟数
- tasteTags：数组，必须从这些固定值中选择一个或多个，不要自己发明新词：${TASTE_TAG_VALUES.map((t) => `"${t}"`).join("、")}；一道菜可以同时具备多个特征（如又辣又重油）；如果没有明显偏向，选"咸鲜"
- meatVegRatio：必须从这三个固定值中选择恰好一个，不要自己发明新词：${MEAT_VEG_RATIO_VALUES.map((t) => `"${t}"`).join("、")}
- shoppingList：仅在用户选择"不受库存限制"模式时提供，是一份仅用于展示的本次所需食材清单（name + amount），其他情况下省略此字段
- 输出必须是合法 JSON（这句话包含"json"字样）`;
}

function describeDirectionMatchRule(direction: MealDirection): string {
  switch (direction) {
    case "清淡":
      return '本次方向是"清淡"：优先选用口味标签包含"清淡"的自制菜';
    case "解馋":
      return '本次方向是"解馋"：优先选用口味标签包含"辣"或"重油"的自制菜';
    case "营养搭配":
      return '本次方向是"营养搭配"：优先选用荤素比例为"荤素均衡"的自制菜';
    case "随机":
      return '本次方向是"随机"：不需要按标签筛选，任意自制菜都可以考虑';
  }
}

function describeRecipeLibrary(
  direction: MealDirection,
  ingredientMode: WizardParams["ingredientMode"],
  recipeLibrary?: HomemadeRecipeEntry[]
): string {
  if (!recipeLibrary || recipeLibrary.length === 0) {
    return '用户的"我的菜谱库"（记录过的自制菜）当前为空，本次全部生成新菜品，每道菜 source 都填 "ai_generated"。';
  }

  const lines = recipeLibrary
    .map(
      (r) =>
        `- ${r.name}（口味标签：${r.tasteTags.join("、")}；荤素比例：${r.meatVegRatio}；${r.isFavorite ? "常做" : "非常做"}）`
    )
    .join("\n");

  const stockHint =
    ingredientMode === "use_stock"
      ? "选用菜谱库中的菜时，可以参考一下当前库存里有没有大致相关的食材（比如菜名里提到的主要食材），但不需要精确核对是否齐全。"
      : "";

  return `用户还有一份"我的菜谱库"（记录过的自制菜），列表如下：
${lines}

选用规则：
- ${describeDirectionMatchRule(direction)}
- 在同样符合方向的候选里，优先选择标记为"常做"的菜
- 在符合上述条件、且总菜品数量凑得上要求的前提下，可以直接选用菜谱库中的菜作为本次结果的一部分，这类菜 source 填 "recipe_library"；数量不足的部分正常生成新菜品补齐，source 填 "ai_generated"
- 如果菜谱库为空、或没有符合条件的菜，就完全生成新菜品，不要为了凑数勉强选用不符合方向的菜
${stockHint}`;
}

export function buildUserPrompt(
  params: WizardParams,
  stockSnapshot?: Ingredient[],
  recipeLibrary?: HomemadeRecipeEntry[]
): string {
  const lines: string[] = [];

  lines.push(`今日方向：${params.direction}`);
  lines.push(`用餐人数：${params.headcount} 人`);
  lines.push(describeDishCount(params));

  if (params.ingredientMode === "use_stock") {
    if (stockSnapshot && stockSnapshot.length > 0) {
      const stockLines = stockSnapshot
        .map((i) => `- ${i.name}（${i.category}，${i.quantityText}）`)
        .join("\n");
      lines.push(
        `当前家里库存食材如下：\n${stockLines}\n\n请优先使用以上库存中已有的食材来设计菜品，尽量不要引入库存中没有的主料；如果某道菜必须使用库存外的食材（如盐、油、葱姜蒜等基本调料除外），请谨慎添加、控制在合理范围内。`
      );
    } else {
      lines.push("当前库存为空，请按方向和人数自由设计最合适的家常菜品。");
    }
  } else {
    lines.push("不受库存限制，可以自由采购，请按方向和人数自由设计最合适的菜品，并返回 shoppingList 字段列出本次所需的全部食材及用量。");
  }

  lines.push(describeRecipeLibrary(params.direction, params.ingredientMode, recipeLibrary));

  return lines.join("\n\n");
}

// ---------- 记录自制菜时的候选食材匹配 ----------

export function buildMatchIngredientsSystemPrompt(): string {
  return `你是厨房助手，根据菜名判断这道菜可能用到当前库存中的哪些食材。只能从用户提供的库存食材名称列表中选择，不要发明列表之外的食材名。请只返回 JSON，不要输出其他文字、不要用 markdown 代码块包裹：{"matchedNames": ["食材名1", "食材名2"]}。如果都不相关就返回 {"matchedNames": []}。这句话包含"json"字样。`;
}

export function buildMatchIngredientsUserPrompt(dishName: string, stockNames: string[]): string {
  return `菜名：${dishName}\n当前库存食材列表：${stockNames.join("、")}`;
}
