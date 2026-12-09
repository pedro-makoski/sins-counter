export function hasExactKeys(
  record: Record<string, unknown>,
  expectedKeys: readonly string[],
): boolean {
  const actualKeys = Object.keys(record);

  if (actualKeys.length !== expectedKeys.length) {
    return false;
  }

  return expectedKeys.every((key) =>
    Object.prototype.hasOwnProperty.call(record, key),
  );
}
