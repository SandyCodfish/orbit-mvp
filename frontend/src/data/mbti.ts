import type { MbtiType } from '../types/user';

export const MBTI_TYPES: MbtiType[] = [
  'ENFP', 'ENFJ', 'ENTP', 'ENTJ',
  'ESFP', 'ESFJ', 'ESTP', 'ESTJ',
  'INFP', 'INFJ', 'INTP', 'INTJ',
  'ISFP', 'ISFJ', 'ISTP', 'ISTJ',
];

// Each axis: shared letter = +0.25 to vibeFit; opposite N/S, T/F often pair well in romance.
// Rough heuristic: classic "gold pairs" get a flat boost.
const GOLD_PAIRS = new Set([
  'INFP-ENFJ', 'ENFJ-INFP',
  'INTJ-ENFP', 'ENFP-INTJ',
  'INTP-ENTJ', 'ENTJ-INTP',
  'ISFP-ESFJ', 'ESFJ-ISFP',
  'ISFJ-ESFP', 'ESFP-ISFJ',
  'ISTJ-ESTP', 'ESTP-ISTJ',
  'ISTP-ENTJ', 'ENTJ-ISTP',
  'INFJ-ENTP', 'ENTP-INFJ',
]);

export function mbtiCompat(a: MbtiType, b: MbtiType): number {
  if (GOLD_PAIRS.has(`${a}-${b}`)) return 0.92;
  let score = 0.4;
  for (let i = 0; i < 4; i++) if (a[i] === b[i]) score += 0.12;
  return Math.min(1, Math.max(0, score));
}
