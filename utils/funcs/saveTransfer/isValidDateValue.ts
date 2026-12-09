export function isValidDateValue(value: unknown): boolean {
  if (typeof value !== "string" && typeof value !== "number") {
    return false;
  }

  const parsedTime = new Date(value).getTime();
  return !Number.isNaN(parsedTime);
}
