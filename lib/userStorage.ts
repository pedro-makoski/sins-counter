import { SaveObject } from "@/utils/objects/SaveObject";

const DEFAULT_USER_NAME = "Usuario Não Identificado";
const STORAGE_CHANGE_EVENT = "sins-counter-storage-change";

export function saveUserName(name: string): string {
  const sanitizedName = name.trim();
  const saveObject = new SaveObject();
  const me = saveObject.getMe();

  me.setNome(sanitizedName);
  saveObject.setMe(me);
  saveObject.save();

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
  }

  return sanitizedName;
}

export function loadSavedUserName(): string | null {
  const saveObject = new SaveObject();
  const savedName = saveObject.getMe().getNome().trim();

  if (!savedName || savedName === DEFAULT_USER_NAME) {
    return null;
  }

  return savedName;
}

export function subscribeUserName(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STORAGE_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STORAGE_CHANGE_EVENT, onStoreChange);
  };
}

export function getSavedUserNameServerSnapshot(): string | null {
  return null;
}
