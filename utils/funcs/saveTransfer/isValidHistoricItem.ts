import type { Hisotric } from "@/utils/objects/Historic";
import { hasExactKeys } from "./hasExactKeys";
import { isValidDateValue } from "./isValidDateValue";

const LEGACY_HISTORIC_KEYS = [
  "id",
  "dateTime",
  "exameDeConscienciaId",
  "sin",
  "quantTimes",
] as const;

const HISTORIC_KEYS = [
  "id",
  "dateTime",
  "exameDeConscienciaId",
  "sin",
  "quantTimes",
  "description",
] as const;

export function isValidHistoricItem(
  value: unknown,
  validateSinItem: (item: unknown) => boolean,
): value is Hisotric {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const hasCurrentShape = hasExactKeys(record, HISTORIC_KEYS);
  const hasLegacyShape = hasExactKeys(record, LEGACY_HISTORIC_KEYS);

  if (!hasCurrentShape && !hasLegacyShape) {
    return false;
  }

  if (hasCurrentShape && typeof record.description !== "string") {
    return false;
  }

  if (
    typeof record.id !== "string" ||
    !isValidDateValue(record.dateTime) ||
    typeof record.exameDeConscienciaId !== "string" ||
    typeof record.quantTimes !== "number" ||
    !Number.isFinite(record.quantTimes)
  ) {
    return false;
  }

  return Array.isArray(record.sin) && record.sin.every(validateSinItem);
}
