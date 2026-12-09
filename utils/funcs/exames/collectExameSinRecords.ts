import type { Hisotric } from "@/utils/objects/Historic";
import type { Sin } from "@/utils/objects/Sin";

export interface ExameSinRecord {
  sin: Sin;
  historic: Hisotric;
}

export function collectExameSinRecords(
  exameId: string,
  sins: Sin[],
): ExameSinRecord[] {
  const records: ExameSinRecord[] = [];

  for (const sin of sins) {
    for (const historic of sin.getHistoric()) {
      if (historic.getExameDeConscienciaId() === exameId) {
        records.push({ sin, historic });
      }
    }
  }

  return records;
}
