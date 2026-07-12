"use client";

import { RadioGroup } from "@/components/ui/RadioGroup";
import { DISH_PRESETS } from "@/lib/constants";
import type { DishPreset } from "@/lib/types";

interface StepDishCountProps {
  value: DishPreset;
  onChange: (value: DishPreset) => void;
  customDishCount: number | undefined;
  onChangeCustomCount: (value: number) => void;
}

export function StepDishCount({
  value,
  onChange,
  customDishCount,
  onChangeCustomCount,
}: StepDishCountProps) {
  return (
    <div>
      <h2 className="mb-1 text-lg font-semibold text-ink">菜品搭配</h2>
      <p className="mb-4 text-sm text-ink-soft">想做几道菜？</p>
      <RadioGroup options={DISH_PRESETS} value={value} onChange={onChange} />

      {value === "自定义" && (
        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm text-ink-soft">菜品总数：</span>
          <input
            type="number"
            min={1}
            max={10}
            value={customDishCount ?? ""}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (Number.isFinite(n) && n > 0) onChangeCustomCount(n);
            }}
            placeholder="如：4"
            className="w-20 rounded-lg border border-tan px-3 py-2 text-center outline-none focus:border-brand"
          />
        </div>
      )}
    </div>
  );
}
