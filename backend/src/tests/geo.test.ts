import { haversineMeters } from '../lib/geo';

test('zero distance for same point', () => {
  expect(haversineMeters(40.0, 116.0, 40.0, 116.0)).toBe(0);
});

test('~111km per degree of latitude at the equator', () => {
  const m = haversineMeters(0, 0, 1, 0);
  expect(m).toBeGreaterThan(110_000);
  expect(m).toBeLessThan(112_000);
});

test('80m threshold matches a small block', () => {
  // Beijing Sanlitun rough block diagonal
  const m = haversineMeters(39.937, 116.453, 39.9377, 116.4537);
  expect(m).toBeLessThan(120);
});
