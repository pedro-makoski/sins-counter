import type { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";
import { hasExactKeys } from "./hasExactKeys";
import { isStringArray } from "./isStringArray";
import { isValidDateValue } from "./isValidDateValue";

const LEGACY_EXAME_KEYS = ["id", "dia", "historicsId"] as const;
const MOTIVATION_EXAME_KEYS = [
  "id",
  "dia",
  "historicsId",
  "motivationText",
] as const;
const EXAME_KEYS = [
  "id",
  "dia",
  "historicsId",
  "motivationText",
  "concluded",
  "xpEarned",
] as const;

export function isValidExameItem(value: unknown): value is ExameDeConsciencia {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const hasCurrentShape = hasExactKeys(record, EXAME_KEYS);
  const hasMotivationShape = hasExactKeys(record, MOTIVATION_EXAME_KEYS);
  const hasLegacyShape = hasExactKeys(record, LEGACY_EXAME_KEYS);

  if (!hasCurrentShape && !hasMotivationShape && !hasLegacyShape) {
    return false;
  }

  if (
    (hasCurrentShape || hasMotivationShape) &&
    typeof record.motivationText !== "string"
  ) {
    return false;
  }

  if (hasCurrentShape) {
    if (typeof record.concluded !== "boolean") {
      return false;
    }

    if (
      typeof record.xpEarned !== "number" ||
      !Number.isFinite(record.xpEarned) ||
      record.xpEarned < 0
    ) {
      return false;
    }
  }

  return (
    typeof record.id === "string" &&
    isValidDateValue(record.dia) &&
    isStringArray(record.historicsId)
  );
}
