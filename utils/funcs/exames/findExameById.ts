import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export function findExameById(
  exames: ExameDeConsciencia[],
  exameId: string,
): ExameDeConsciencia | undefined {
  return exames.find((exame) => exame.getId() === exameId);
}
