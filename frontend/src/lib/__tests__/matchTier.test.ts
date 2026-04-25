import { tierFor } from '../matchTier';
test('tier mapping', () => {
  expect(tierFor(95).label).toBe('PERFECT');
  expect(tierFor(80).label).toBe('STRONG');
  expect(tierFor(65).label).toBe('WARM');
  expect(tierFor(50).label).toBe('MILD');
  expect(tierFor(20).label).toBe('COLD');
});
