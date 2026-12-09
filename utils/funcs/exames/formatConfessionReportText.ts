import type { ConfessionReport } from "./buildConfessionReport";
import { formatExameDate } from "./formatExameDate";

function formatOccurrenceLabel(totalOccurrences: number): string {
  return totalOccurrences === 1 ? "1 vez" : `${totalOccurrences} vezes`;
}

export function formatConfessionReportText(report: ConfessionReport): string {
  const headerLines = [
    "Relatório para Confissão",
    `Gerado em: ${formatExameDate(report.generatedAt)}`,
    `Exames considerados: ${report.examesCount}`,
    `Pecados distintos: ${report.totalSinsCount}`,
    `Total de ocorrências: ${report.totalOccurrences}`,
    "",
    "Pecados cometidos:",
  ];

  if (report.items.length === 0) {
    return [...headerLines, "Nenhum pecado registrado nos exames ativos."].join(
      "\n",
    );
  }

  const itemLines = report.items.map(
    (item) =>
      `- ${item.sinName}: ${formatOccurrenceLabel(item.totalOccurrences)}`,
  );

  return [...headerLines, ...itemLines].join("\n");
}
