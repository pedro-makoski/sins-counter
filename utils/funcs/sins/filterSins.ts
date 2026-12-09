import type { Sin } from "@/utils/objects/Sin";
import { normalizeSinSearchText } from "./normalizeSinSearchText";

export type SinDifficultyFilter = "all" | "hard" | "common";

export function filterSins(
  sins: Sin[],
  searchQuery: string,
  difficultyFilter: SinDifficultyFilter,
): Sin[] {
  const normalizedQuery = normalizeSinSearchText(searchQuery);

  return sins.filter((sin) => {
    if (difficultyFilter === "hard" && !sin.getIsHardToResolve()) {
      return false;
    }

    if (difficultyFilter === "common" && sin.getIsHardToResolve()) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return normalizeSinSearchText(sin.getName()).includes(normalizedQuery);
  });
}
