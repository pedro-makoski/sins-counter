import type { Sin } from "@/utils/objects/Sin";

export function findSinById(sins: Sin[], sinId: string): Sin | undefined {
  return sins.find((sin) => sin.getId() === sinId);
}
