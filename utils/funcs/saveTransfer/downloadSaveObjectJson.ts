import type { SaveObject } from "@/utils/objects/SaveObject";

const EXPORT_FILENAME = "sins-counter-save.json";

export function downloadSaveObjectJson(saveObject: SaveObject): void {
  const serialized = JSON.stringify(saveObject.getData(), null, 2);
  const blob = new Blob([serialized], { type: "application/json" });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = objectUrl;
  anchor.download = EXPORT_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(objectUrl);
}
