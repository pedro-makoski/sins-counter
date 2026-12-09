import { DEFAULT_USER_NAME, type SaveObject } from "@/utils/objects/SaveObject";

export function getSavedUserName(saveObject: SaveObject): string | null {
  const savedName = saveObject.getMe().getNome().trim();

  if (!savedName || savedName === DEFAULT_USER_NAME) {
    return null;
  }

  return savedName;
}
