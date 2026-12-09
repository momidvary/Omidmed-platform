"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EXERCISE_CATEGORIES } from "@/lib/types";
import type { Difficulty, Exercise, ExerciseCategory, ExerciseRegionId, Stage } from "@/lib/types";

/*
 * Library filters survive opening an exercise and coming back (browser back
 * or the breadcrumb) within the same tab. Stored per tab in sessionStorage;
 * filters hold no patient data.
 */

export const LIBRARY_FILTERS_KEY = "physioai:exercise-library:filters:v1";

export interface LibraryFilters {
  query: string;
  region: ExerciseRegionId | "";
  category: ExerciseCategory | "";
  review: Exercise["review"] | "";
  difficulty: Difficulty | "";
  stage: Stage | "";
}

export const EMPTY_FILTERS: LibraryFilters = { query: "", region: "", category: "", review: "", difficulty: "", stage: "" };

const REGIONS = new Set<string>([
  "neck", "shoulder", "low-back", "hip", "knee", "ankle-foot", "post-op", "neuro", "sports",
  "thoracic", "elbow", "wrist-hand",
]);
const pick = <T extends string>(value: unknown, allowed: readonly string[] | Set<string>): T | "" =>
  typeof value === "string" && (Array.isArray(allowed) ? allowed.includes(value) : (allowed as Set<string>).has(value))
    ? (value as T)
    : "";

/** Parse stored filters, dropping anything unknown or malformed. */
export function parseStoredFilters(raw: string | null): LibraryFilters {
  if (!raw) return EMPTY_FILTERS;
  try {
    const v = JSON.parse(raw) as Record<string, unknown>;
    return {
      query: typeof v.query === "string" ? v.query.slice(0, 200) : "",
      region: pick<ExerciseRegionId>(v.region, REGIONS),
      category: pick<ExerciseCategory>(v.category, EXERCISE_CATEGORIES),
      review: pick<Exercise["review"]>(v.review, ["approved", "pending"]),
      difficulty: pick<Difficulty>(v.difficulty, ["beginner", "intermediate", "advanced"]),
      stage: pick<Stage>(v.stage, ["acute", "subacute", "chronic", "post-op", "return-to-sport"]),
    };
  } catch {
    return EMPTY_FILTERS;
  }
}

export function useLibraryFilters() {
  const [filters, setFilters] = useState<LibraryFilters>(EMPTY_FILTERS);
  const restored = useRef(false);

  useEffect(() => {
    let stored = EMPTY_FILTERS;
    try {
      stored = parseStoredFilters(sessionStorage.getItem(LIBRARY_FILTERS_KEY));
    } catch {
      // Storage can be unavailable (private mode); start unfiltered.
    }
    restored.current = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sessionStorage hydration; cannot run during SSR
    setFilters(stored);
  }, []);

  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(LIBRARY_FILTERS_KEY, JSON.stringify(filters));
    } catch {
      // Not persisting is harmless.
    }
  }, [filters]);

  const set = useCallback(
    <K extends keyof LibraryFilters>(key: K) => (value: LibraryFilters[K]) => setFilters((f) => ({ ...f, [key]: value })),
    []
  );

  return {
    ...filters,
    setQuery: set("query"),
    setRegion: set("region"),
    setCategory: set("category"),
    setReview: set("review"),
    setDifficulty: set("difficulty"),
    setStage: set("stage"),
    clearFilters: () => setFilters(EMPTY_FILTERS),
  };
}
