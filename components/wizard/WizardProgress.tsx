const STEP_LABELS = ["方向", "食材模式", "人数", "菜品搭配"];

export function WizardProgress({ step }: { step: number }) {
  return (
    <div className="mb-6 flex items-center gap-2">
      {STEP_LABELS.map((label, i) => (
        <div key={label} className="flex flex-1 items-center gap-2">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
              i <= step ? "bg-brand text-cream" : "bg-tan-soft text-ink-faint"
            }`}
          >
            {i + 1}
          </div>
          <span className={`text-xs ${i <= step ? "text-ink" : "text-ink-faint"}`}>
            {label}
          </span>
          {i < STEP_LABELS.length - 1 && <div className="h-px flex-1 bg-tan" />}
        </div>
      ))}
    </div>
  );
}
