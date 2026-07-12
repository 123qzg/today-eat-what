"use client";

import { Card } from "@/components/ui/Card";
import { INGREDIENT_CATEGORIES } from "@/lib/constants";
import type { Ingredient } from "@/lib/types";
import { IngredientItem } from "./IngredientItem";

interface IngredientListProps {
  ingredients: Ingredient[];
  onEdit: (ingredient: Ingredient) => void;
  onDelete: (id: string) => void;
}

export function IngredientList({ ingredients, onEdit, onDelete }: IngredientListProps) {
  if (ingredients.length === 0) {
    return (
      <Card className="text-center text-sm text-ink-soft">
        还没有食材，点击右上角“新增食材”开始记录库存吧。
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {INGREDIENT_CATEGORIES.map((category) => {
        const items = ingredients.filter((i) => i.category === category);
        if (items.length === 0) return null;
        return (
          <Card key={category}>
            <h3 className="mb-1 text-sm font-semibold text-ink-soft">
              {category}（{items.length}）
            </h3>
            <div>
              {items.map((ingredient) => (
                <IngredientItem
                  key={ingredient.id}
                  ingredient={ingredient}
                  onEdit={() => onEdit(ingredient)}
                  onDelete={() => onDelete(ingredient.id)}
                />
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
