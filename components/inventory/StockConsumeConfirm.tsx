"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { FEEDBACK_CHOICES } from "@/lib/constants";
import { parseCountableQuantity } from "@/lib/quantity";
import type { FeedbackChoice, Ingredient } from "@/lib/types";
import type { NewIngredientInput } from "@/hooks/useInventory";

interface CountableInputProps {
  initial: number;
  unit: string;
  confirmed: boolean;
  onConfirm: (count: number) => void;
}

function CountableInput({ initial, unit, confirmed, onConfirm }: CountableInputProps) {
  const [value, setValue] = useState(initial);

  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-16 rounded-lg border border-tan px-2 py-1 text-center text-sm outline-none focus:border-brand"
      />
      <span className="text-sm text-ink-soft">{unit}</span>
      <button
        onClick={() => onConfirm(value)}
        className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
          confirmed
            ? "border-gold bg-gold-soft text-brand-soft"
            : "border-tan text-ink-soft hover:border-ink-faint"
        }`}
      >
        {confirmed ? "已确认" : "确认"}
      </button>
    </div>
  );
}

interface StockConsumeConfirmProps {
  ingredients: Ingredient[];
  updateIngredient: (id: string, updates: Partial<NewIngredientInput>) => void;
  applyFeedbackToIngredient: (id: string, choice: FeedbackChoice) => void;
  title?: string;
  description?: string;
  onSkip?: () => void;
}

export function StockConsumeConfirm({
  ingredients,
  updateIngredient,
  applyFeedbackToIngredient,
  title = "用得怎么样？",
  description = "帮忙确认一下这次用到的库存食材剩多少，方便更新库存",
  onSkip,
}: StockConsumeConfirmProps) {
  const [confirmed, setConfirmed] = useState<Record<string, FeedbackChoice | "confirmed">>({});

  if (ingredients.length === 0) return null;

  function confirmCountable(ingredient: Ingredient, count: number, unit: string) {
    updateIngredient(ingredient.id, { quantityText: `${count}${unit}` });
    setConfirmed((prev) => ({ ...prev, [ingredient.id]: "confirmed" }));
  }

  function confirmVague(ingredient: Ingredient, choice: FeedbackChoice) {
    applyFeedbackToIngredient(ingredient.id, choice);
    setConfirmed((prev) => ({ ...prev, [ingredient.id]: choice }));
  }

  return (
    <Card>
      <h3 className="mb-1 font-semibold text-ink">{title}</h3>
      <p className="mb-3 text-sm text-ink-soft">{description}</p>
      <div className="flex flex-col gap-3">
        {ingredients.map((ingredient) => {
          const parsed = parseCountableQuantity(ingredient.quantityText);
          const state = confirmed[ingredient.id];
          return (
            <div key={ingredient.id} className="flex items-center justify-between gap-2">
              <span className="text-sm text-ink">{ingredient.name}</span>
              {parsed ? (
                <CountableInput
                  initial={parsed.count}
                  unit={parsed.unit}
                  confirmed={state === "confirmed"}
                  onConfirm={(count) => confirmCountable(ingredient, count, parsed.unit)}
                />
              ) : (
                <div className="flex gap-1.5">
                  {FEEDBACK_CHOICES.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => confirmVague(ingredient, option.value)}
                      className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                        state === option.value
                          ? "border-gold bg-gold-soft text-brand-soft"
                          : "border-tan text-ink-soft hover:border-ink-faint"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {onSkip && (
        <button onClick={onSkip} className="mt-4 text-xs text-ink-faint hover:text-ink-soft">
          跳过此步骤
        </button>
      )}
    </Card>
  );
}
