import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export function sortExamesByDateDesc(
  exames: ExameDeConsciencia[],
): ExameDeConsciencia[] {
  return [...exames].sort(
    (first, second) => second.getDia().getTime() - first.getDia().getTime(),
  );
}
