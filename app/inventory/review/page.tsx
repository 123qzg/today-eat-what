"use client";

import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StockConsumeConfirm } from "@/components/inventory/StockConsumeConfirm";
import { useInventory } from "@/hooks/useInventory";

export default function InventoryReviewPage() {
  const { ingredients, isLoaded, updateIngredient, applyFeedbackToIngredient } = useInventory();

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <PageHeader title="重新核对库存" backHref="/inventory" />

      {isLoaded && ingredients.length === 0 && (
        <Card className="text-center text-sm text-ink-soft">还没有食材可以核对。</Card>
      )}

      {isLoaded && ingredients.length > 0 && (
        <StockConsumeConfirm
          ingredients={ingredients}
          updateIngredient={updateIngredient}
          applyFeedbackToIngredient={applyFeedbackToIngredient}
          title="逐项核对库存"
          description="按实际情况更新每种食材的剩余数量"
        />
      )}
    </main>
  );
}
