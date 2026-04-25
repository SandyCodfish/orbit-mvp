import { jaccard, lookingForAlign, computeFallbackScore } from '../lib/score';

test('jaccard 0 for disjoint, 1 for identical', () => {
  expect(jaccard(['a','b'], ['c','d'])).toBe(0);
  expect(jaccard(['a','b'], ['a','b'])).toBe(1);
});

test('lookingForAlign hits when text mentions a signal', () => {
  expect(lookingForAlign('looking for a cofounder', ['founder','vc'])).toBeGreaterThan(0.7);
  expect(lookingForAlign('just want chill book friends', ['founder'])).toBeLessThan(0.3);
});

test('computeFallbackScore returns 0..100 with PERFECT tier when very aligned', () => {
  const s = computeFallbackScore({
    interestsA: ['coffee','climbing','reading'],
    interestsB: ['coffee','climbing','reading'],
    mbtiA: 'INFP',
    mbtiB: 'ENFJ',
    lookingForA: 'a quiet book friend',
    lookingForB: 'a quiet book friend',
    archetypesA: ['quiet-reader'],
    archetypesB: ['quiet-reader'],
    distanceMeters: 30,
  });
  expect(s.tier).toBe('PERFECT');
  expect(s.score).toBeGreaterThanOrEqual(90);
});
