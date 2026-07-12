"use client";

interface RadioOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}

interface RadioGroupProps<T extends string> {
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function RadioGroup<T extends string>({ options, value, onChange }: RadioGroupProps<T>) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-xl border p-4 text-left transition-all ${
              selected
                ? "border-white/35 bg-brand/60 shadow-[0_8px_20px_rgba(24,9,5,0.2)] backdrop-blur-xl"
                : "glass-subtle hover:-translate-y-px hover:border-white/40"
            }`}
          >
            <div className={`font-medium ${selected ? "text-cream" : "text-ink"}`}>
              {option.label}
            </div>
            {option.description && (
              <div className={`mt-1 text-sm ${selected ? "text-tan" : "text-ink-soft"}`}>
                {option.description}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
