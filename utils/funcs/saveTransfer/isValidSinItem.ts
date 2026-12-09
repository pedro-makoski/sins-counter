import type { Sin } from "@/utils/objects/Sin";
import { hasExactKeys } from "./hasExactKeys";
import { isValidHistoricItem } from "./isValidHistoricItem";

const SIN_KEYS = [
  "id",
  "name",
  "isHardToResolve",
  "othersSins",
  "historic",
] as const;

export function isValidSinItem(value: unknown): value is Sin {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  if (!hasExactKeys(record, SIN_KEYS)) {
    return false;
  }

  if (
    typeof record.id !== "string" ||
    typeof record.name !== "string" ||
    typeof record.isHardToResolve !== "boolean"
  ) {
    return false;
  }

  if (!Array.isArray(record.othersSins) || !Array.isArray(record.historic)) {
    return false;
  }

  const hasValidNestedSins = record.othersSins.every(isValidSinItem);
  const hasValidHistoric = record.historic.every((item) =>
    isValidHistoricItem(item, isValidSinItem),
  );

  return hasValidNestedSins && hasValidHistoric;
}
