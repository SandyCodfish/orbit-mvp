export const ACTIVE_TTL_MS = 30_000;
export const CLOSING_GRACE_MS = 10_000;

export function isVisible(
  u: { lastSeenAt: number; isActive: boolean; closingAt: number | null },
  now: number
): boolean {
  if (u.isActive) return now - u.lastSeenAt <= ACTIVE_TTL_MS;
  if (u.closingAt != null) return now - u.closingAt <= CLOSING_GRACE_MS;
  return false;
}
