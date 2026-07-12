"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createRecordId,
  loadDietRecords,
  loadHomemadeRecipes,
  saveDietRecords,
  saveHomemadeRecipes,
  todayDateString,
} from "@/lib/storage";
import type {
  Dish,
  DietRecord,
  HomemadeRecipeEntry,
  NewHomemadeRecordInput,
  NewTakeoutRecordInput,
} from "@/lib/types";

export function useDietRecords() {
  const [records, setRecords] = useState<DietRecord[]>([]);
  const [homemadeRecipes, setHomemadeRecipes] = useState<HomemadeRecipeEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reads localStorage after mount (unavailable during SSR) to avoid a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRecords(loadDietRecords());
    setHomemadeRecipes(loadHomemadeRecipes());
    setIsLoaded(true);
  }, []);

  const addTakeoutRecord = useCallback((input: NewTakeoutRecordInput) => {
    const record: DietRecord = {
      id: createRecordId(),
      date: todayDateString(),
      sourceType: "takeout",
      dishName: input.name,
      tasteTags: input.tasteTags,
      meatVegRatio: input.meatVegRatio,
      note: input.note,
      createdAt: new Date().toISOString(),
    };
    setRecords((prev) => {
      const next = [...prev, record];
      saveDietRecords(next);
      return next;
    });
  }, []);

  const addHomemadeRecord = useCallback((input: NewHomemadeRecordInput) => {
    const name = input.name.trim();
    const now = new Date().toISOString();

    setHomemadeRecipes((prev) => {
      const existing = prev.find((r) => r.name === name);
      const next = existing
        ? prev.map((r) =>
            r.id === existing.id
              ? {
                  ...r,
                  tasteTags: input.tasteTags,
                  meatVegRatio: input.meatVegRatio,
                  isFavorite: input.isFavorite,
                  note: input.note,
                  updatedAt: now,
                }
              : r
          )
        : [
            ...prev,
            {
              id: createRecordId(),
              name,
              tasteTags: input.tasteTags,
              meatVegRatio: input.meatVegRatio,
              isFavorite: input.isFavorite,
              note: input.note,
              updatedAt: now,
            },
          ];
      saveHomemadeRecipes(next);
      return next;
    });

    const record: DietRecord = {
      id: createRecordId(),
      date: todayDateString(),
      sourceType: "homemade",
      dishName: name,
      tasteTags: input.tasteTags,
      meatVegRatio: input.meatVegRatio,
      note: input.note,
      createdAt: now,
    };
    setRecords((prev) => {
      const next = [...prev, record];
      saveDietRecords(next);
      return next;
    });
  }, []);

  const addAppGeneratedRecords = useCallback((dishes: Dish[]) => {
    const date = todayDateString();
    const now = new Date().toISOString();
    const newRecords: DietRecord[] = dishes.map((dish) => ({
      id: createRecordId(),
      date,
      sourceType: "app_generated",
      dishName: dish.name,
      tasteTags: dish.tasteTags,
      meatVegRatio: dish.meatVegRatio,
      createdAt: now,
    }));
    setRecords((prev) => {
      const next = [...prev, ...newRecords];
      saveDietRecords(next);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((recipeId: string) => {
    setHomemadeRecipes((prev) => {
      const next = prev.map((r) =>
        r.id === recipeId
          ? { ...r, isFavorite: !r.isFavorite, updatedAt: new Date().toISOString() }
          : r
      );
      saveHomemadeRecipes(next);
      return next;
    });
  }, []);

  return {
    records,
    homemadeRecipes,
    isLoaded,
    addTakeoutRecord,
    addHomemadeRecord,
    addAppGeneratedRecords,
    toggleFavorite,
  };
}
