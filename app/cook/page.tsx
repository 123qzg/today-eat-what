"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { StepDirection } from "@/components/wizard/StepDirection";
import { StepDishCount } from "@/components/wizard/StepDishCount";
import { StepHeadcount } from "@/components/wizard/StepHeadcount";
import { StepIngredientMode } from "@/components/wizard/StepIngredientMode";
import { WizardNav } from "@/components/wizard/WizardNav";
import { WizardProgress } from "@/components/wizard/WizardProgress";
import { useDietRecords } from "@/hooks/useDietRecords";
import { useInventory } from "@/hooks/useInventory";
import { useWizardState, WIZARD_STEP_COUNT } from "@/hooks/useWizardState";
import { saveLastRecipe } from "@/lib/storage";
import type { GenerateRecipeError, GenerateRecipeResponse } from "@/lib/types";

export default function CookWizardPage() {
  const router = useRouter();
  const { ingredients } = useInventory();
  const { homemadeRecipes } = useDietRecords();
  const { step, params, update, next, prev } = useWizardState();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLastStep = step === WIZARD_STEP_COUNT - 1;
  const canProceed =
    step !== 3 || params.dishPreset !== "自定义" || Boolean(params.customDishCount);

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wizardParams: params,
          stockSnapshot: params.ingredientMode === "use_stock" ? ingredients : undefined,
          recipeLibrary: homemadeRecipes,
        }),
      });
      const body: GenerateRecipeResponse | GenerateRecipeError = await res.json();
      if (!body.ok) {
        setError(body.message);
        return;
      }
      saveLastRecipe(body.data);
      router.push("/cook/result");
    } catch {
      setError("网络异常，请检查连接后重试");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <PageHeader title="今日点餐" backHref="/" />

      <WizardProgress step={step} />

      <Card>
        {step === 0 && (
          <StepDirection value={params.direction} onChange={(v) => update({ direction: v })} />
        )}
        {step === 1 && (
          <StepIngredientMode
            value={params.ingredientMode}
            onChange={(v) => update({ ingredientMode: v })}
            stockCount={ingredients.length}
          />
        )}
        {step === 2 && (
          <StepHeadcount value={params.headcount} onChange={(v) => update({ headcount: v })} />
        )}
        {step === 3 && (
          <StepDishCount
            value={params.dishPreset}
            onChange={(v) => update({ dishPreset: v })}
            customDishCount={params.customDishCount}
            onChangeCustomCount={(v) => update({ customDishCount: v })}
          />
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
        )}

        <WizardNav
          step={step}
          isLastStep={isLastStep}
          canProceed={canProceed}
          submitting={submitting}
          onPrev={prev}
          onNext={next}
          onSubmit={handleSubmit}
        />
      </Card>
    </main>
  );
}
