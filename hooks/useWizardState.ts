"use client";

import { useState } from "react";
import type { WizardParams } from "@/lib/types";

const DEFAULT_PARAMS: WizardParams = {
  direction: "随机",
  ingredientMode: "use_stock",
  headcount: 2,
  dishPreset: "两菜一汤",
};

export const WIZARD_STEP_COUNT = 4;

export function useWizardState() {
  const [step, setStep] = useState(0);
  const [params, setParams] = useState<WizardParams>(DEFAULT_PARAMS);

  function update(patch: Partial<WizardParams>) {
    setParams((prev) => ({ ...prev, ...patch }));
  }

  function next() {
    setStep((s) => Math.min(s + 1, WIZARD_STEP_COUNT - 1));
  }

  function prev() {
    setStep((s) => Math.max(s - 1, 0));
  }

  return { step, params, update, next, prev, setStep };
}
