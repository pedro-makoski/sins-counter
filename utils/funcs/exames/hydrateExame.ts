import { ExameDeConsciencia } from "@/utils/objects/ExameDeConsciencia";

export interface StoredExameShape {
  id?: string;
  dia?: Date | string;
  historicsId?: unknown[];
  motivationText?: string;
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

  return new ExameDeConsciencia(
    parsedDate,
    historicsId,
    typeof stored.motivationText === "string" ? stored.motivationText : "",
    typeof stored.id === "string" ? stored.id : undefined,
  );
}
