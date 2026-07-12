"use client";

import { Ingredient } from "@/lib/types";

interface IngredientItemProps {
  ingredient: Ingredient;
  onEdit: () => void;
  onDelete: () => void;
}

export function IngredientItem({ ingredient, onEdit, onDelete }: IngredientItemProps) {
  return (
    <div className="flex items-center justify-between border-b border-tan-soft py-2.5 last:border-none">
      <div>
        <div className="font-medium text-ink">{ingredient.name}</div>
        <div className="text-sm text-ink-soft">
          {ingredient.quantityText}
          {ingredient.note && <span className="ml-2 text-ink-faint">{ingredient.note}</span>}
        </div>
      </div>
      <div className="flex gap-3 text-sm">
        <button onClick={onEdit} className="text-ink-soft hover:text-ink">
          编辑
        </button>
        <button onClick={onDelete} className="text-ink-soft hover:text-red-600">
          删除
        </button>
      </div>
    </div>
  );
}
