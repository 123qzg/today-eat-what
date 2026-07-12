"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { INGREDIENT_CATEGORIES } from "@/lib/constants";
import type { Ingredient, IngredientCategory } from "@/lib/types";
import type { NewIngredientInput } from "@/hooks/useInventory";

interface IngredientFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewIngredientInput) => void;
  initial?: Ingredient;
}

export function IngredientForm({ open, onClose, onSubmit, initial }: IngredientFormProps) {
  const [name, setName] = useState(initial?.name ?? "");
  const [category, setCategory] = useState<IngredientCategory>(initial?.category ?? "生鲜");
  const [quantityText, setQuantityText] = useState(initial?.quantityText ?? "");
  const [note, setNote] = useState(initial?.note ?? "");

  function reset() {
    setName(initial?.name ?? "");
    setCategory(initial?.category ?? "生鲜");
    setQuantityText(initial?.quantityText ?? "");
    setNote(initial?.note ?? "");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !quantityText.trim()) return;
    onSubmit({ name: name.trim(), category, quantityText: quantityText.trim(), note: note.trim() || undefined });
    reset();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? "编辑食材" : "新增食材"}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">食材名称</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="如：番茄"
            required
            className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">分类</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as IngredientCategory)}
            className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
          >
            {INGREDIENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">数量描述</span>
          <input
            value={quantityText}
            onChange={(e) => setQuantityText(e.target.value)}
            placeholder="如：2个 / 大半瓶 / 少许"
            required
            className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">备注（可选）</span>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="rounded-lg border border-tan px-3 py-2 text-sm outline-none focus:border-brand"
          />
        </label>

        <div className="mt-2 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button type="submit">{initial ? "保存" : "添加"}</Button>
        </div>
      </form>
    </Modal>
  );
}
