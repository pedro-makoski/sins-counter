import type { Sin } from "@/utils/objects/Sin";

export function calculateSinOccurrences(sin: Sin): number {
  return sin
    .getHistoric()
    .reduce((total, entry) => total + entry.getQuantTimes(), 0);
}
