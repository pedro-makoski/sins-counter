import { normalizeSinSearchText } from "@/utils/funcs/sins/normalizeSinSearchText";
import { TEMPTATION_PRAYERS, type TemptationPrayer } from "./temptationPrayers";

export function selectPrayersForSin(sinName?: string): TemptationPrayer[] {
  const normalizedName = sinName ? normalizeSinSearchText(sinName) : "";

  if (!normalizedName) {
    return [...TEMPTATION_PRAYERS];
  }

  const prioritized: TemptationPrayer[] = [];
  const remaining: TemptationPrayer[] = [];

  for (const prayer of TEMPTATION_PRAYERS) {
    const isMatch = prayer.keywords.some(
      (keyword) =>
        normalizedName.includes(keyword) || keyword.includes(normalizedName),
    );

    if (isMatch) {
      prioritized.push(prayer);
    } else {
      remaining.push(prayer);
    }
  }

  return [...prioritized, ...remaining];
}
