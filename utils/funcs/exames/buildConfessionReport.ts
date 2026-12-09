import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import type { Sin } from "@/utils/objects/Sin";
import { collectExameSinRecords } from "./collectExameSinRecords";
import { filterActiveExames } from "./filterActiveExames";

export interface ConfessionReportItem {
  sinId: string;
  sinName: string;
  totalOccurrences: number;
}

export interface ConfessionReport {
  generatedAt: Date;
  examesCount: number;
  totalSinsCount: number;
  totalOccurrences: number;
  items: ConfessionReportItem[];
}

export function buildConfessionReport(
  exames: ExameDeConsciencia[],
  sins: Sin[],
  generatedAt: Date = new Date(),
): ConfessionReport {
  const activeExames = filterActiveExames(exames);
  const aggregatedBySinId = new Map<string, ConfessionReportItem>();

  for (const exame of activeExames) {
    const records = collectExameSinRecords(exame.getId(), sins);

    for (const record of records) {
      const occurrences = record.historic.getQuantTimes();

      if (occurrences <= 0) {
        continue;
      }

      const sinId = record.sin.getId();
      const existing = aggregatedBySinId.get(sinId);

      if (existing) {
        existing.totalOccurrences += occurrences;
        continue;
      }

      aggregatedBySinId.set(sinId, {
        sinId,
        sinName: record.sin.getName(),
        totalOccurrences: occurrences,
      });
    }
  }

  const items = Array.from(aggregatedBySinId.values()).sort(
    (first, second) =>
      second.totalOccurrences - first.totalOccurrences ||
      first.sinName.localeCompare(second.sinName, "pt-BR"),
  );

  const totalOccurrences = items.reduce(
    (sum, item) => sum + item.totalOccurrences,
    0,
  );

  return {
    generatedAt,
    examesCount: activeExames.length,
    totalSinsCount: items.length,
    totalOccurrences,
    items,
  };
}
