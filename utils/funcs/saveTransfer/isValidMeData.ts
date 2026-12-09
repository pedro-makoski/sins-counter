import { hasExactKeys } from "./hasExactKeys";
import { isStringArray } from "./isStringArray";

export interface StoredMePayload {
  sinsIdFixed: string[];
  nome: string;
}

const ME_KEYS = ["sinsIdFixed", "nome"] as const;

export function isValidMeData(value: unknown): value is StoredMePayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;

  if (!hasExactKeys(record, ME_KEYS)) {
    return false;
  }

  return (
    isStringArray(record.sinsIdFixed) &&
    typeof record.nome === "string" &&
    record.nome.trim().length > 0
  );
}
