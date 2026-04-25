import type { MatchTier } from '../types/villager';

export interface TierStyle { label: MatchTier; color: string; glow: boolean; pips: number; }

export function tierFor(score: number): TierStyle {
  if (score >= 90) return { label: 'PERFECT', color: '#39ff7a', glow: true, pips: 5 };
  if (score >= 75) return { label: 'STRONG',  color: '#7dfb6e', glow: true, pips: 4 };
  if (score >= 60) return { label: 'WARM',    color: '#c8e85b', glow: false, pips: 3 };
  if (score >= 40) return { label: 'MILD',    color: '#c0bdb1', glow: false, pips: 2 };
  return            { label: 'COLD',    color: '#8f8b7c', glow: false, pips: 1 };
}
