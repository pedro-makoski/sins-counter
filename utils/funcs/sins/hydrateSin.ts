import { Sin } from "@/utils/objects/Sin";
import { hydrateHistoric } from "./hydrateHistoric";

export interface StoredSinShape {
  id?: string;
  name?: string;
  isHardToResolve?: boolean;
  othersSins?: unknown[];
  historic?: unknown[];
}

export function hydrateSin(rawSin: unknown): Sin {
  if (rawSin instanceof Sin) {
    return rawSin;
  }

  const stored = (rawSin ?? {}) as StoredSinShape;
  const nestedSins = Array.isArray(stored.othersSins)
    ? stored.othersSins.map(hydrateSin)
    : [];
  const hydratedHistoric = Array.isArray(stored.historic)
    ? stored.historic.map((entry) => hydrateHistoric(entry, hydrateSin))
    : [];

  return new Sin(
    typeof stored.name === "string" ? stored.name : "",
    Boolean(stored.isHardToResolve),
    nestedSins,
    hydratedHistoric,
    typeof stored.id === "string" ? stored.id : undefined,
  );
}
