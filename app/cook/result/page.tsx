"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StockConsumeConfirm } from "@/components/inventory/StockConsumeConfirm";
import { RecipeCard } from "@/components/recipe/RecipeCard";
import { ShoppingList } from "@/components/recipe/ShoppingList";
import { useDietRecords } from "@/hooks/useDietRecords";
import { useInventory } from "@/hooks/useInventory";
import { loadLastRecipe } from "@/lib/storage";
import type { RecipeResult } from "@/lib/types";

export default function CookResultPage() {
  const { ingredients, updateIngredient, applyFeedbackToIngredient } = useInventory();
  const { addAppGeneratedRecords } = useDietRecords();
  const [recipe, setRecipe] = useState<RecipeResult | null | undefined>(undefined);
  const [selectedNames, setSelectedNames] = useState<Set<string>>(new Set());
  const [recordedCount, setRecordedCount] = useState<number | null>(null);

  useEffect(() => {
    // Reads sessionStorage after mount (unavailable during SSR) to avoid a hydration mismatch.
    const loaded = loadLastRecipe();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRecipe(loaded);
    if (loaded) {
      setSelectedNames(new Set(loaded.dishes.map((d) => d.name)));
    }
  }, []);

  if (recipe === undefined) return null;

  if (recipe === null) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <p className="text-sm text-ink-soft">
          没有找到菜谱结果，请回到
          <Link href="/cook" className="font-medium text-ink hover:underline">
            点餐向导
          </Link>
          重新生成。
        </p>
      </main>
    );
  }

  const usedIngredients = ingredients.filter((i) =>
    recipe.usedStockIngredientNames.includes(i.name)
  );

  function toggleDish(name: string) {
    setSelectedNames((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }

  function handleAddToDietRecord() {
    if (!recipe) return;
    const dishesToRecord = recipe.dishes.filter((d) => selectedNames.has(d.name));
    if (dishesToRecord.length === 0) return;
    addAppGeneratedRecords(dishesToRecord);
    setRecordedCount(dishesToRecord.length);
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-8">
      <PageHeader title="今天的菜谱" backHref="/cook" />

      {recipe.dishes.map((dish) => (
        <RecipeCard
          key={dish.name}
          dish={dish}
          selected={recordedCount === null ? selectedNames.has(dish.name) : undefined}
          onToggleSelect={recordedCount === null ? () => toggleDish(dish.name) : undefined}
        />
      ))}

      {recipe.shoppingList && recipe.shoppingList.length > 0 && (
        <ShoppingList items={recipe.shoppingList} />
      )}

      <Card>
        {recordedCount === null ? (
          <>
            <p className="mb-3 text-sm text-ink-soft">
              勾选你实际做了的菜品，加入饮食记录（不一定要全盘采纳菜谱）
            </p>
            <Button onClick={handleAddToDietRecord} disabled={selectedNames.size === 0}>
              加入饮食记录
            </Button>
          </>
        ) : (
          <p className="text-sm text-ink-soft">已将 {recordedCount} 道菜加入饮食记录</p>
        )}
      </Card>

      <StockConsumeConfirm
        ingredients={usedIngredients}
        updateIngredient={updateIngredient}
        applyFeedbackToIngredient={applyFeedbackToIngredient}
      />
    </main>
  );
}
