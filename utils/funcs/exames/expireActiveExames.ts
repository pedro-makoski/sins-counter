import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export function expireActiveExames(exames: ExameDeConsciencia[]): void {
  for (const exame of exames) {
    if (!exame.getExpired()) {
      exame.setExpired(true);
    }
  }
}
