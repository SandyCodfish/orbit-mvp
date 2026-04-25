import { isVisible } from '../lib/visible';

const now = 1_700_000_000_000;

test('active user within 30s is visible', () => {
  expect(isVisible({ lastSeenAt: now - 5_000, isActive: true, closingAt: null }, now)).toBe(true);
});

test('user inactive >30s is hidden', () => {
  expect(isVisible({ lastSeenAt: now - 31_000, isActive: true, closingAt: null }, now)).toBe(false);
});

test('closing user visible for 10s grace then hidden', () => {
  expect(isVisible({ lastSeenAt: now - 5_000, isActive: false, closingAt: now - 5_000 }, now)).toBe(true);
  expect(isVisible({ lastSeenAt: now - 5_000, isActive: false, closingAt: now - 11_000 }, now)).toBe(false);
});
