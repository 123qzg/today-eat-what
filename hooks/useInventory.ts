"use client";

import { useCallback, useEffect, useState } from "react";
import { createIngredientId, loadInventory, saveInventory } from "@/lib/storage";
import type { FeedbackChoice, Ingredient, IngredientCategory } from "@/lib/types";

export interface NewIngredientInput {
  name: string;
  category: IngredientCategory;
  quantityText: string;
  note?: string;
}

function appendSuffix(text: string, suffix: string): string {
  if (text.includes(suffix)) return text;
  const trimmed = text.trim();
  if (!trimmed) return suffix;
  return `${trimmed}（${suffix}）`;
}

export function applyFeedback(ingredient: Ingredient, choice: FeedbackChoice): Ingredient {
  const now = new Date().toISOString();
  switch (choice) {
    case "used_up":
      return { ...ingredient, quantityText: "无", updatedAt: now };
    case "some_left":
      return {
        ...ingredient,
        quantityText: appendSuffix(ingredient.quantityText, "剩少量"),
        updatedAt: now,
      };
    case "barely_used":
      return { ...ingredient, updatedAt: now };
  }
}

export function useInventory() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reads localStorage after mount (unavailable during SSR) to avoid a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIngredients(loadInventory().ingredients);
    setIsLoaded(true);
  }, []);

  const addIngredient = useCallback(
    (input: NewIngredientInput) => {
      const newIngredient: Ingredient = {
        id: createIngredientId(),
        name: input.name,
        category: input.category,
        quantityText: input.quantityText,
        note: input.note,
        updatedAt: new Date().toISOString(),
      };
      setIngredients((prev) => {
        const next = [...prev, newIngredient];
        saveInventory({ version: 1, ingredients: next });
        return next;
      });
    },
    []
  );

  const updateIngredient = useCallback((id: string, updates: Partial<NewIngredientInput>) => {
    setIngredients((prev) => {
      const next = prev.map((ingredient) =>
        ingredient.id === id
          ? { ...ingredient, ...updates, updatedAt: new Date().toISOString() }
          : ingredient
      );
      saveInventory({ version: 1, ingredients: next });
      return next;
    });
  }, []);

  const deleteIngredient = useCallback((id: string) => {
    setIngredients((prev) => {
      const next = prev.filter((ingredient) => ingredient.id !== id);
      saveInventory({ version: 1, ingredients: next });
      return next;
    });
  }, []);

  const applyFeedbackToIngredient = useCallback(
    (id: string, choice: FeedbackChoice) => {
      setIngredients((prev) => {
        const next = prev.map((ingredient) =>
          ingredient.id === id ? applyFeedback(ingredient, choice) : ingredient
        );
        saveInventory({ version: 1, ingredients: next });
        return next;
      });
    },
    []
  );

  return {
    ingredients,
    isLoaded,
    addIngredient,
    updateIngredient,
    deleteIngredient,
    applyFeedbackToIngredient,
  };
}
