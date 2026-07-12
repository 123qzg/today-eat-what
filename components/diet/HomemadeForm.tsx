"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxGroup } from "@/components/ui/CheckboxGroup";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Modal } from "@/components/ui/Modal";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { StockConsumeConfirm } from "@/components/inventory/StockConsumeConfirm";
import { MEAT_VEG_RATIO_OPTIONS, TASTE_TAG_OPTIONS } from "@/lib/constants";
import { useInventory } from "@/hooks/useInventory";
import type { MatchIngredientsResponse, MeatVegRatio, NewHomemadeRecordInput, TasteTag } from "@/lib/types";

interface HomemadeFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewHomemadeRecordInput) => void;
}

const FAVORITE_OPTIONS: { value: "yes" | "no"; label: string }[] = [
  { value: "yes", label: "是" },
  { value: "no", label: "否" },
];

type Stage = "form" | "matching" | "candidates" | "confirm";

export function HomemadeForm({ open, onClose, onSubmit }: HomemadeFormProps) {
  const { ingredients, updateIngredient, applyFeedbackToIngredient } = useInventory();
  const [name, setName] = useState("");
  const [tasteTags, setTasteTags] = useState<TasteTag[]>([]);
  const [meatVegRatio, setMeatVegRatio] = useState<MeatVegRatio>("荤素均衡");
  const [isFavorite, setIsFavorite] = useState<"yes" | "no">("no");
  const [note, setNote] = useState("");
  const [stage, setStage] = useState<Stage>("form");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  function reset() {
    setName("");
    setTasteTags([]);
    setMeatVegRatio("荤素均衡");
    setIsFavorite("no");
    setNote("");
    setStage("form");
    setSelectedIds(new Set());
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || tasteTags.length === 0) return;

    onSubmit({
      name: name.trim(),
      tasteTags,
      meatVegRatio,
      isFavorite: isFavorite === "yes",
      note: note.trim() || undefined,
    });

    if (ingredients.length === 0) {
      handleClose();
      return;
    }

    setStage("matching");
    try {
      const res = await fetch("/api/match-ingredients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dishName: name.trim(), stockNames: ingredients.map((i) => i.name) }),
      });
      const body: MatchIngredientsResponse = await res.json();
      const matchedIds = new Set(
        ingredients.filter((i) => body.matchedNames?.includes(i.name)).map((i) => i.id)
      );
      setSelectedIds(matchedIds);
    } catch {
      setSelectedIds(new Set());
    }
    setStage("candidates");
  }

  function toggleSelected(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const modalTitle =
    stage === "form"
      ? "记录自制菜"
      : stage === "matching"
        ? "匹配食材中"
        : stage === "candidates"
          ? "这次用了哪些库存食材？"
          : "核对库存消耗";

  return (
    <Modal open={open} onClose={handleClose} title={modalTitle}>
      {stage === "form" && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-ink">名称</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="如：土豆炖茄子"
              required
              className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </label>

          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">口味标签（可多选）</span>
            <CheckboxGroup options={TASTE_TAG_OPTIONS} value={tasteTags} onChange={setTasteTags} />
          </div>

          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">荤素比例</span>
            <RadioGroup options={MEAT_VEG_RATIO_OPTIONS} value={meatVegRatio} onChange={setMeatVegRatio} />
          </div>

          <div className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">是否常做/收藏</span>
            <RadioGroup options={FAVORITE_OPTIONS} value={isFavorite} onChange={setIsFavorite} />
          </div>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-ink">做法备注（可选）</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="顺手记录一下具体怎么做的"
              className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </label>

          <div className="mt-2 flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={handleClose}>
              取消
            </Button>
            <Button type="submit">记录</Button>
          </div>
        </form>
      )}

      {stage === "matching" && <LoadingSpinner label="AI 正在匹配可能用到的库存食材…" />}

      {stage === "candidates" && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-ink-soft">
            已按菜名自动预选可能用到的库存食材，可以勾选调整
          </p>
          <div className="flex flex-col gap-2">
            {ingredients.map((ingredient) => (
              <label key={ingredient.id} className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={selectedIds.has(ingredient.id)}
                  onChange={() => toggleSelected(ingredient.id)}
                  className="h-4 w-4 accent-brand"
                />
                {ingredient.name}
                <span className="text-xs text-ink-faint">{ingredient.quantityText}</span>
              </label>
            ))}
          </div>
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="secondary" onClick={handleClose}>
              跳过库存确认
            </Button>
            <Button onClick={() => setStage("confirm")} disabled={selectedIds.size === 0}>
              确认，核对库存
            </Button>
          </div>
        </div>
      )}

      {stage === "confirm" && (
        <div className="flex flex-col gap-4">
          <StockConsumeConfirm
            ingredients={ingredients.filter((i) => selectedIds.has(i.id))}
            updateIngredient={updateIngredient}
            applyFeedbackToIngredient={applyFeedbackToIngredient}
            title="核对库存消耗"
            description="按实际用量更新这几种食材的库存"
          />
          <div className="flex justify-end">
            <Button onClick={handleClose}>完成</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
