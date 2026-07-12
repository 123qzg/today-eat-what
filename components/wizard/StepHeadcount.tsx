"use client";

import { MAX_HEADCOUNT, MIN_HEADCOUNT } from "@/lib/constants";

interface StepHeadcountProps {
  value: number;
  onChange: (value: number) => void;
}

export function StepHeadcount({ value, onChange }: StepHeadcountProps) {
  return (
    <div>
      <h2 className="mb-1 text-lg font-semibold text-ink">用餐人数</h2>
      <p className="mb-4 text-sm text-ink-soft">这顿饭大概几个人吃？</p>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => onChange(Math.max(MIN_HEADCOUNT, value - 1))}
          className="h-10 w-10 rounded-full border border-tan text-lg text-ink-soft hover:bg-tan-soft"
        >
          −
        </button>
        <input
          type="number"
          min={MIN_HEADCOUNT}
          max={MAX_HEADCOUNT}
          value={value}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n)) {
              onChange(Math.min(MAX_HEADCOUNT, Math.max(MIN_HEADCOUNT, n)));
            }
          }}
          className="w-16 rounded-lg border border-tan px-3 py-2 text-center text-lg outline-none focus:border-brand"
        />
        <button
          type="button"
          onClick={() => onChange(Math.min(MAX_HEADCOUNT, value + 1))}
          className="h-10 w-10 rounded-full border border-tan text-lg text-ink-soft hover:bg-tan-soft"
        >
          +
        </button>
        <span className="text-sm text-ink-soft">人（1-10人）</span>
      </div>
    </div>
  );
}
