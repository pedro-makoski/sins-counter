import { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export interface StoredExameShape {
  id?: string;
  dia?: Date | string;
  historicsId?: unknown[];
  motivationText?: string;
  concluded?: boolean;
  expired?: boolean;
  xpEarned?: number;
}

export function hydrateExame(rawExame: unknown): ExameDeConsciencia {
  if (rawExame instanceof ExameDeConsciencia) {
    return rawExame;
  }

  const stored = (rawExame ?? {}) as StoredExameShape;
  const parsedDate =
    stored.dia instanceof Date
      ? stored.dia
      : new Date(stored.dia ?? Date.now());
  const historicsId = Array.isArray(stored.historicsId)
    ? stored.historicsId.filter(
        (item): item is string => typeof item === "string",
      )
    : [];
  const concluded =
    typeof stored.concluded === "boolean" ? stored.concluded : false;
  const expired = typeof stored.expired === "boolean" ? stored.expired : false;
  const xpEarned =
    typeof stored.xpEarned === "number" && Number.isFinite(stored.xpEarned)
      ? Math.max(0, stored.xpEarned)
      : 0;

  return new ExameDeConsciencia(
    parsedDate,
    historicsId,
    typeof stored.motivationText === "string" ? stored.motivationText : "",
    typeof stored.id === "string" ? stored.id : undefined,
    concluded,
    expired,
    xpEarned,
  );
}
