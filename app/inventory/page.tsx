"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { IngredientForm } from "@/components/inventory/IngredientForm";
import { IngredientList } from "@/components/inventory/IngredientList";
import { useInventory } from "@/hooks/useInventory";
import type { Ingredient } from "@/lib/types";

export default function InventoryPage() {
  const { ingredients, isLoaded, addIngredient, updateIngredient, deleteIngredient } =
    useInventory();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Ingredient | undefined>(undefined);

  function openAddForm() {
    setEditing(undefined);
    setFormOpen(true);
  }

  function openEditForm(ingredient: Ingredient) {
    setEditing(ingredient);
    setFormOpen(true);
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <PageHeader title="食材库存" backHref="/" />

      <div className="mb-6 flex gap-2">
        <Link href="/inventory/review">
          <Button variant="secondary">重新核对库存</Button>
        </Link>
        <Button onClick={openAddForm}>+ 新增食材</Button>
      </div>

      {isLoaded && (
        <IngredientList
          ingredients={ingredients}
          onEdit={openEditForm}
          onDelete={deleteIngredient}
        />
      )}

      <IngredientForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        initial={editing}
        onSubmit={(input) => {
          if (editing) {
            updateIngredient(editing.id, input);
          } else {
            addIngredient(input);
          }
        }}
      />
    </main>
  );
}
