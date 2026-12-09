import type { ConfessionReport } from "./buildConfessionReport";
import { formatConfessionReportText } from "./formatConfessionReportText";

function buildConfessionFilename(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `relatorio-confissao-${year}-${month}-${day}.txt`;
}

export function downloadConfessionReportTxt(report: ConfessionReport): void {
  const content = formatConfessionReportText(report);
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = objectUrl;
  anchor.download = buildConfessionFilename(report.generatedAt);
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(objectUrl);
}
