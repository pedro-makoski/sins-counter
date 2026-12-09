import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { hasExactKeys } from "./hasExactKeys";
import { isStringArray } from "./isStringArray";
import { isValidDateValue } from "./isValidDateValue";

const EXAME_KEYS = ["id", "dia", "historicsId"] as const;

export function isValidExameItem(value: unknown): value is ExameDeConsciencia {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  if (!hasExactKeys(record, EXAME_KEYS)) {
    return false;
  }

  return (
    typeof record.id === "string" &&
    isValidDateValue(record.dia) &&
    isStringArray(record.historicsId)
  );
}
