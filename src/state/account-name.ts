/** A nickname is enough; do not require a child's legal name. */
export const DISPLAY_NAME_LIMIT = 32;

export function normalizeDisplayName(value: string): string {
  return value.normalize('NFC').replace(/[\p{Cc}\p{Cf}]/gu, '').trim().replace(/\s+/gu, ' ');
}

export function isDisplayName(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const name = normalizeDisplayName(value);
  return Array.from(name).length >= 2 && Array.from(name).length <= DISPLAY_NAME_LIMIT && /[\p{L}\p{N}]/u.test(name);
}

export function accountName(metadata: Record<string, unknown>): string | null {
  for (const value of [metadata.display_name, metadata.full_name, metadata.name]) {
    if (isDisplayName(value)) return normalizeDisplayName(value);
  }
  return null;
}
