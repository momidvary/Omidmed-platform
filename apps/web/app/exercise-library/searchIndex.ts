import { localizeExercise } from "@/lib/data/exerciseLibraryFa";
import { foldForSearch } from "@/lib/text/searchNormalize";
import type { Exercise } from "@/lib/types";
import { exerciseLibraryText } from "./text";

/**
 * Text searched for one exercise, in both languages and folded once: names,
 * purpose, goal, equipment, body region and exercise type. Searching in either
 * language finds the exercise whatever language the page is shown in.
 */
export function librarySearchText(ex: Exercise): string {
  const fa = localizeExercise(ex, "fa");
  return foldForSearch(
    [
      ex.name, ex.purpose, ex.goal, ex.equipment, fa.name, fa.purpose, fa.goal, fa.equipment,
      exerciseLibraryText.en.regionShort[ex.region], exerciseLibraryText.fa.regionShort[ex.region],
      exerciseLibraryText.en.category[ex.category], exerciseLibraryText.fa.category[ex.category],
    ].join(" ")
  );
}
