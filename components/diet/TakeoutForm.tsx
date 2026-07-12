"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckboxGroup } from "@/components/ui/CheckboxGroup";
import { Modal } from "@/components/ui/Modal";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { MEAT_VEG_RATIO_OPTIONS, TASTE_TAG_OPTIONS } from "@/lib/constants";
import type { MeatVegRatio, NewTakeoutRecordInput, TasteTag } from "@/lib/types";

interface TakeoutFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: NewTakeoutRecordInput) => void;
}

export function TakeoutForm({ open, onClose, onSubmit }: TakeoutFormProps) {
  const [name, setName] = useState("");
  const [tasteTags, setTasteTags] = useState<TasteTag[]>([]);
  const [meatVegRatio, setMeatVegRatio] = useState<MeatVegRatio>("荤素均衡");
  const [note, setNote] = useState("");

  function reset() {
    setName("");
    setTasteTags([]);
    setMeatVegRatio("荤素均衡");
    setNote("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || tasteTags.length === 0) return;
    onSubmit({ name: name.trim(), tasteTags, meatVegRatio, note: note.trim() || undefined });
    reset();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="记录外卖/外食">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-ink">名称</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="如：麻辣香锅"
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
          <Button type="submit">记录</Button>
        </div>
      </form>
    </Modal>
  );
}
