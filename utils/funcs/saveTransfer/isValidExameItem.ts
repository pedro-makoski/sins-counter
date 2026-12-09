import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { hasExactKeys } from "./hasExactKeys";
import { isStringArray } from "./isStringArray";
import { isValidDateValue } from "./isValidDateValue";

const LEGACY_EXAME_KEYS = ["id", "dia", "historicsId"] as const;
const EXAME_KEYS = ["id", "dia", "historicsId", "motivationText"] as const;

export function isValidExameItem(value: unknown): value is ExameDeConsciencia {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const hasCurrentShape = hasExactKeys(record, EXAME_KEYS);
  const hasLegacyShape = hasExactKeys(record, LEGACY_EXAME_KEYS);

  if (!hasCurrentShape && !hasLegacyShape) {
    return false;
  }

  if (hasCurrentShape && typeof record.motivationText !== "string") {
    return false;
  }

  return (
    typeof record.id === "string" &&
    isValidDateValue(record.dia) &&
    isStringArray(record.historicsId)
  );
}
