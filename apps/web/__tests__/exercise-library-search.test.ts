import { describe, expect, it } from "vitest";
import { librarySearchText } from "@/app/exercise-library/searchIndex";
import { exerciseLibraryText } from "@/app/exercise-library/text";
import { EMPTY_FILTERS, parseStoredFilters } from "@/app/exercise-library/useLibraryFilters";
import { exercises } from "@/lib/data/exercises";
import { foldForSearch, matchesSearch } from "@/lib/text/searchNormalize";

const search = (query: string) =>
  exercises.filter((exercise) => matchesSearch(librarySearchText(exercise), query)).map((exercise) => exercise.id);

describe("library search folding", () => {
  it("treats Arabic-keyboard ي and ك as Persian ی and ک", () => {
    expect(foldForSearch("كمر")).toBe(foldForSearch("کمر"));
    expect(foldForSearch("زانوي")).toBe(foldForSearch("زانوی"));
    expect(matchesSearch("درد کمر", "كمر")).toBe(true);
  });

  it("matches with or without the zero-width non-joiner", () => {
    expect(matchesSearch("نیم‌زانو", "نیم زانو")).toBe(true);
    expect(matchesSearch("نیم زانو", "نیم‌زانو")).toBe(true);
  });

  it("folds Persian and Arabic digits, harakat and tatweel", () => {
    expect(foldForSearch("۹۰ درجه")).toBe("90 درجه");
    expect(foldForSearch("٩٠")).toBe("90");
    expect(foldForSearch("ـتمـرین")).toBe("تمرین");
    expect(foldForSearch("کَتِف")).toBe("کتف");
  });

  it("requires every query word, in any order and case", () => {
    expect(matchesSearch("Wrist extensor eccentric", "ECCENTRIC wrist")).toBe(true);
    expect(matchesSearch("Wrist extensor eccentric", "wrist knee")).toBe(false);
    expect(matchesSearch("anything", "   ")).toBe(true);
  });
});

describe("library search index", () => {
  it("finds exercises by body region name in either language", () => {
    const elbow = exercises.filter((exercise) => exercise.region === "elbow").map((exercise) => exercise.id);
    expect(elbow.length).toBeGreaterThanOrEqual(3);
    expect(search("آرنج")).toEqual(expect.arrayContaining(elbow));
    expect(search("elbow")).toEqual(expect.arrayContaining(elbow));
  });

  it("finds Persian names typed with an Arabic keyboard", () => {
    const lowBack = exercises.filter((exercise) => exercise.region === "low-back").map((exercise) => exercise.id);
    expect(search("كمر")).toEqual(expect.arrayContaining(lowBack));
  });

  it("gives every exercise region a short label in both languages", () => {
    for (const exercise of exercises) {
      expect(exerciseLibraryText.en.regionShort[exercise.region], exercise.id).toBeTruthy();
      expect(exerciseLibraryText.fa.regionShort[exercise.region], exercise.id).toMatch(/[؀-ۿ]/);
    }
  });
});

describe("stored library filters", () => {
  it("restores known values", () => {
    const raw = JSON.stringify({ query: "زانو", region: "wrist-hand", category: "strength", review: "pending", difficulty: "beginner", stage: "chronic" });
    expect(parseStoredFilters(raw)).toEqual({ query: "زانو", region: "wrist-hand", category: "strength", review: "pending", difficulty: "beginner", stage: "chronic" });
  });

  it("drops unknown values and malformed input", () => {
    expect(parseStoredFilters(null)).toEqual(EMPTY_FILTERS);
    expect(parseStoredFilters("{not json")).toEqual(EMPTY_FILTERS);
    expect(parseStoredFilters(JSON.stringify({ region: "spleen", review: "approved", stage: 4, query: 12 }))).toEqual({
      ...EMPTY_FILTERS,
      review: "approved",
    });
    expect(parseStoredFilters(JSON.stringify({ query: "x".repeat(500) })).query).toHaveLength(200);
  });
});
