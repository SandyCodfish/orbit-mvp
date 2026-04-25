export function getSlot(search: string = window.location.search): string {
  const sp = new URLSearchParams(search);
  return sp.get('user') ?? 'default';
}

export function getDemoerOverride(search: string = window.location.search): string | undefined {
  return new URLSearchParams(search).get('demoer') ?? undefined;
}

export function scopedKey(base: string, slot: string): string { return `${base}-${slot}`; }

export function readUser<T>(slot: string, fallback: T): T {
  try { const raw = localStorage.getItem(scopedKey('orbit-user', slot)); return raw ? JSON.parse(raw) as T : fallback; }
  catch { return fallback; }
}
export function writeUser<T>(slot: string, value: T): void {
  localStorage.setItem(scopedKey('orbit-user', slot), JSON.stringify(value));
}
export function clearUser(slot: string): void {
  localStorage.removeItem(scopedKey('orbit-user', slot));
}
