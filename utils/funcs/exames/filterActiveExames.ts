import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export function filterActiveExames(
  exames: ExameDeConsciencia[],
): ExameDeConsciencia[] {
  return exames.filter((exame) => !exame.getExpired());
}
