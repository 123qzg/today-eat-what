"use client";

import { RadioGroup } from "@/components/ui/RadioGroup";
import { INGREDIENT_MODES } from "@/lib/constants";
import type { IngredientMode } from "@/lib/types";

interface StepIngredientModeProps {
  value: IngredientMode;
  onChange: (value: IngredientMode) => void;
  stockCount: number;
}

export function StepIngredientMode({ value, onChange, stockCount }: StepIngredientModeProps) {
  return (
    <div>
      <h2 className="mb-1 text-lg font-semibold text-ink">食材模式</h2>
      <p className="mb-4 text-sm text-ink-soft">
        {stockCount > 0
          ? `当前库存里有 ${stockCount} 种食材`
          : "当前库存是空的，建议选择开放采购"}
      </p>
      <RadioGroup options={INGREDIENT_MODES} value={value} onChange={onChange} />
    </div>
  );
}
