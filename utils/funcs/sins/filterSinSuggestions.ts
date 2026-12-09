import type { Sin } from "@/utils/objects/Sin";
import {
  FAMOUS_SIN_SUGGESTIONS,
  type SinSuggestion,
} from "./famousSinSuggestions";
import { normalizeSinSearchText } from "./normalizeSinSearchText";

export function filterSinSuggestions(
  query: string,
  existingSins: Sin[],
): SinSuggestion[] {
  const normalizedQuery = normalizeSinSearchText(query);
  const existingNames = new Set(
    existingSins.map((sin) => normalizeSinSearchText(sin.getName())),
  );

  return FAMOUS_SIN_SUGGESTIONS.filter((suggestion) => {
    const normalizedSuggestion = normalizeSinSearchText(suggestion.name);

    if (existingNames.has(normalizedSuggestion)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      normalizedSuggestion.includes(normalizedQuery) ||
      normalizeSinSearchText(suggestion.category).includes(normalizedQuery)
    );
  });
}
