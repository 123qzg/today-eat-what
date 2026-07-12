import type { MeatVegRatio, TasteTag } from "@/lib/types";

export function TasteTagChips({
  tasteTags,
  meatVegRatio,
}: {
  tasteTags: TasteTag[];
  meatVegRatio?: MeatVegRatio;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tasteTags.map((tag) => (
        <span key={tag} className="rounded-full bg-tan-soft px-2 py-0.5 text-xs text-ink-soft">
          {tag}
        </span>
      ))}
      {meatVegRatio && (
        <span className="rounded-full bg-sage-soft px-2 py-0.5 text-xs font-medium text-sage">
          {meatVegRatio}
        </span>
      )}
    </div>
  );
}
