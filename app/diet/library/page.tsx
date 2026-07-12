"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { TasteTagChips } from "@/components/diet/TasteTagChips";
import { useDietRecords } from "@/hooks/useDietRecords";

export default function RecipeLibraryPage() {
  const { homemadeRecipes, isLoaded, toggleFavorite } = useDietRecords();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <PageHeader title="我的菜谱库" backHref="/diet" />

      {isLoaded && homemadeRecipes.length === 0 && (
        <Card className="text-center text-sm text-ink-soft">
          还没有记录过自制菜，去&ldquo;饮食记录&rdquo;页记录一次自制菜后会自动出现在这里。
        </Card>
      )}

      <div className="flex flex-col gap-3">
        {homemadeRecipes.map((recipe) => {
          const expanded = expandedId === recipe.id;
          return (
            <Card key={recipe.id}>
              <div className="flex items-start justify-between gap-3">
                <button
                  className="flex-1 text-left"
                  onClick={() => setExpandedId(expanded ? null : recipe.id)}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink">{recipe.name}</span>
                    {recipe.isFavorite && <span className="text-gold">★ 常做</span>}
                  </div>
                  <div className="mt-1">
                    <TasteTagChips tasteTags={recipe.tasteTags} meatVegRatio={recipe.meatVegRatio} />
                  </div>
                </button>
                <button
                  onClick={() => toggleFavorite(recipe.id)}
                  className={`shrink-0 rounded-full border px-3 py-1 text-xs transition-colors ${
                    recipe.isFavorite
                      ? "border-gold bg-gold-soft text-brand-soft"
                      : "border-tan text-ink-soft hover:border-ink-faint"
                  }`}
                >
                  {recipe.isFavorite ? "取消常做" : "标记常做"}
                </button>
              </div>
              {expanded && (
                <p className="mt-3 text-sm text-ink-soft">
                  {recipe.note || "还没有记录做法备注"}
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </main>
  );
}
