import { Hisotric } from "@/utils/objects/Historic";
import type { Sin } from "@/utils/objects/Sin";

export interface StoredHistoricShape {
  id?: string;
  dateTime?: Date | string;
  exameDeConscienciaId?: string;
  sin?: unknown[];
  quantTimes?: number;
  description?: string;
}

export function hydrateHistoric(
  rawHistoric: unknown,
  hydrateNestedSin: (value: unknown) => Sin,
): Hisotric {
  if (rawHistoric instanceof Hisotric) {
    return rawHistoric;
  }

  const stored = (rawHistoric ?? {}) as StoredHistoricShape;
  const parsedDate =
    stored.dateTime instanceof Date
      ? stored.dateTime
      : new Date(stored.dateTime ?? Date.now());
  const nestedSins = Array.isArray(stored.sin)
    ? stored.sin.map(hydrateNestedSin)
    : [];

  return new Hisotric(
    parsedDate,
    typeof stored.exameDeConscienciaId === "string"
      ? stored.exameDeConscienciaId
      : "",
    nestedSins,
    typeof stored.quantTimes === "number" ? stored.quantTimes : 0,
    typeof stored.description === "string" ? stored.description : "",
    typeof stored.id === "string" ? stored.id : undefined,
  );
}
