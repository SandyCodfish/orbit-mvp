import { MBTI_TYPES, mbtiCompat } from '../mbti';

test('16 MBTI types', () => {
  expect(MBTI_TYPES).toHaveLength(16);
});

test('compat is symmetric and 0..1', () => {
  for (const a of MBTI_TYPES)
    for (const b of MBTI_TYPES) {
      expect(mbtiCompat(a, b)).toEqual(mbtiCompat(b, a));
      expect(mbtiCompat(a, b)).toBeGreaterThanOrEqual(0);
      expect(mbtiCompat(a, b)).toBeLessThanOrEqual(1);
    }
});

test('classic match INFP-ENFJ scores high', () => {
  expect(mbtiCompat('INFP', 'ENFJ')).toBeGreaterThan(0.7);
});
