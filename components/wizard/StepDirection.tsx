"use client";

import { RadioGroup } from "@/components/ui/RadioGroup";
import { MEAL_DIRECTIONS } from "@/lib/constants";
import type { MealDirection } from "@/lib/types";

interface StepDirectionProps {
  value: MealDirection;
  onChange: (value: MealDirection) => void;
}

export function StepDirection({ value, onChange }: StepDirectionProps) {
  return (
    <div>
      <h2 className="mb-1 text-lg font-semibold text-ink">今日方向</h2>
      <p className="mb-4 text-sm text-ink-soft">想吃点什么样的？</p>
      <RadioGroup options={MEAL_DIRECTIONS} value={value} onChange={onChange} />
    </div>
  );
}
