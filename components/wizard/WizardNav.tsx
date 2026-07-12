"use client";

import { Button } from "@/components/ui/Button";

interface WizardNavProps {
  step: number;
  isLastStep: boolean;
  canProceed: boolean;
  submitting: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function WizardNav({
  step,
  isLastStep,
  canProceed,
  submitting,
  onPrev,
  onNext,
  onSubmit,
}: WizardNavProps) {
  return (
    <div className="mt-8 flex justify-between">
      <Button variant="secondary" onClick={onPrev} disabled={step === 0}>
        上一步
      </Button>
      {isLastStep ? (
        <Button onClick={onSubmit} disabled={!canProceed || submitting}>
          {submitting ? "生成中…" : "生成菜谱"}
        </Button>
      ) : (
        <Button onClick={onNext} disabled={!canProceed}>
          下一步
        </Button>
      )}
    </div>
  );
}
