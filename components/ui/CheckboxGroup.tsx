"use client";

interface CheckboxOption<T extends string> {
  value: T;
  label: string;
}

interface CheckboxGroupProps<T extends string> {
  options: CheckboxOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
}

export function CheckboxGroup<T extends string>({ options, value, onChange }: CheckboxGroupProps<T>) {
  function toggle(option: T) {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option));
    } else {
      onChange([...value, option]);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const selected = value.includes(option.value);
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => toggle(option.value)}
            className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              selected
                ? "border-white/35 bg-brand/60 text-cream backdrop-blur-xl"
                : "glass-chip text-ink-soft hover:border-white/40"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
