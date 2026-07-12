import { TasteTagChips } from "@/components/diet/TasteTagChips";
import { DIET_SOURCE_LABELS } from "@/lib/constants";
import type { DietRecord } from "@/lib/types";

const SOURCE_BADGE_CLASSES: Record<DietRecord["sourceType"], string> = {
  app_generated: "bg-brand text-cream",
  takeout: "bg-sage-soft text-sage",
  homemade: "bg-gold-soft text-brand-soft",
};

export function DietRecordItem({ record }: { record: DietRecord }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-tan-soft py-2.5 last:border-none">
      <div>
        <div className="flex items-center gap-2">
          <span className="font-medium text-ink">{record.dishName}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${SOURCE_BADGE_CLASSES[record.sourceType]}`}>
            {DIET_SOURCE_LABELS[record.sourceType]}
          </span>
        </div>
        <div className="mt-1">
          <TasteTagChips tasteTags={record.tasteTags} meatVegRatio={record.meatVegRatio} />
        </div>
        {record.note && <p className="mt-1 text-sm text-ink-soft">{record.note}</p>}
      </div>
    </div>
  );
}
