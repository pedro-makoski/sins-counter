import type { Sin } from "@/utils/objects/Sin";
import { normalizeSinSearchText } from "./normalizeSinSearchText";

export function hasDuplicateSinName(
  sins: Sin[],
  candidateName: string,
  ignoreSinId?: string,
): boolean {
  const normalizedCandidate = normalizeSinSearchText(candidateName);

  if (!normalizedCandidate) {
    return false;
  }

  return sins.some((sin) => {
    if (ignoreSinId && sin.getId() === ignoreSinId) {
      return false;
    }

    return normalizeSinSearchText(sin.getName()) === normalizedCandidate;
  });
}
