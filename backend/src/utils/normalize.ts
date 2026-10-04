/** Normalizes document identifiers for deduplication: trim, collapse internal whitespace, uppercase. */
export function normalizeDocumentNumber(value: string): string {
  return value.trim().replace(/\s+/g, "").toUpperCase();
}

export function normalizeDocumentType(value: string): string {
  return value.trim().toUpperCase();
}

export function normalizePhone(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}
