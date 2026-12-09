import { hasExactKeys } from "./hasExactKeys";
import { isStringArray } from "./isStringArray";

export interface StoredMePayload {
  sinsIdFixed?: string[];
  nome: string;
  xp?: number;
}

const LEGACY_ME_KEYS = ["sinsIdFixed", "nome"] as const;
const LEGACY_ME_XP_KEYS = ["sinsIdFixed", "nome", "xp"] as const;
const MINIMAL_ME_KEYS = ["nome"] as const;
const ME_KEYS = ["nome", "xp"] as const;

export function isValidMeData(value: unknown): value is StoredMePayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const hasCurrentShape = hasExactKeys(record, ME_KEYS);
  const hasMinimalShape = hasExactKeys(record, MINIMAL_ME_KEYS);
  const hasLegacyShape = hasExactKeys(record, LEGACY_ME_KEYS);
  const hasLegacyXpShape = hasExactKeys(record, LEGACY_ME_XP_KEYS);

  if (
    !hasCurrentShape &&
    !hasMinimalShape &&
    !hasLegacyShape &&
    !hasLegacyXpShape
  ) {
    return false;
  }

  if (
    (hasCurrentShape || hasLegacyXpShape) &&
    (typeof record.xp !== "number" ||
      !Number.isFinite(record.xp) ||
      record.xp < 0)
  ) {
    return false;
  }

  if (
    (hasLegacyShape || hasLegacyXpShape) &&
    !isStringArray(record.sinsIdFixed)
  ) {
    return false;
  }

  return typeof record.nome === "string" && record.nome.trim().length > 0;
}
