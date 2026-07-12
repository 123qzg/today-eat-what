import { Card } from "@/components/ui/Card";
import { TasteTagChips } from "@/components/diet/TasteTagChips";
import type { Dish } from "@/lib/types";

interface RecipeCardProps {
  dish: Dish;
  selected?: boolean;
  onToggleSelect?: () => void;
}

export function RecipeCard({ dish, selected, onToggleSelect }: RecipeCardProps) {
  return (
    <Card className="relative">
      {dish.source === "recipe_library" && (
        <span
          title="来自你的菜谱库"
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-cream shadow-sm"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
            <path
              d="M12 3.5l2.47 5.4 5.93.63-4.4 4.06 1.2 5.86L12 16.7l-5.2 2.75 1.2-5.86-4.4-4.06 5.93-.63L12 3.5Z"
              fill="currentColor"
            />
          </svg>
        </span>
      )}
      <div className="mb-3 flex flex-wrap items-center gap-2 pr-8">
        {onToggleSelect && (
          <input
            type="checkbox"
            checked={selected}
            onChange={onToggleSelect}
            aria-label={`将${dish.name}加入饮食记录`}
            className="h-4 w-4 accent-brand"
          />
        )}
        <span className="rounded-full bg-gold-soft px-2 py-0.5 text-xs font-medium text-brand-soft">
          {dish.type === "soup" ? "汤" : "菜"}
        </span>
        <h3 className="text-lg font-semibold text-ink">{dish.name}</h3>
        {dish.source === "recipe_library" && (
          <span className="rounded-full bg-tan-soft px-2 py-0.5 text-xs font-medium text-ink-soft">
            常做的菜
          </span>
        )}
        <TasteTagChips tasteTags={dish.tasteTags} meatVegRatio={dish.meatVegRatio} />
      </div>

      {dish.note && (
        <p className="mb-4 rounded-lg bg-cream-deep px-3 py-2 text-sm text-ink-soft">
          你之前记录的做法：{dish.note}
        </p>
      )}

      <div className="mb-4">
        <h4 className="mb-1 text-sm font-medium text-ink-soft">所需食材</h4>
        <ul className="flex flex-wrap gap-2">
          {dish.ingredients.map((ingredient) => (
            <li
              key={ingredient.name}
              className={`rounded-lg px-2.5 py-1 text-sm ${
                ingredient.fromStock ? "bg-emerald-50 text-emerald-700" : "bg-tan-soft text-ink-soft"
              }`}
            >
              {ingredient.name} {ingredient.amount}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="mb-1 text-sm font-medium text-ink-soft">制作步骤</h4>
        <ol className="flex flex-col gap-2">
          {dish.steps.map((step) => (
            <li key={step.order} className="flex gap-2 text-sm text-ink">
              <span className="shrink-0 font-medium text-ink-faint">{step.order}.</span>
              <span>{step.instruction}</span>
              <span className="shrink-0 text-ink-faint">约{step.estimatedMinutes}分钟</span>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}
