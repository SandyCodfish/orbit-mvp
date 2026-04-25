import type { MatchBreakdown, MatchScore, MatchTier } from '../types/villager';
import type { MbtiType } from '../types/user';

const MBTI_GOLD = new Set([
  'INFP-ENFJ','ENFJ-INFP','INTJ-ENFP','ENFP-INTJ',
  'INTP-ENTJ','ENTJ-INTP','ISFP-ESFJ','ESFJ-ISFP',
  'ISFJ-ESFP','ESFP-ISFJ','ISTJ-ESTP','ESTP-ISTJ',
  'ISTP-ENTJ','ENTJ-ISTP','INFJ-ENTP','ENTP-INFJ',
]);

export function jaccard(a: string[], b: string[]): number {
  if (a.length === 0 && b.length === 0) return 0;
  const A = new Set(a.map(s => s.toLowerCase()));
  const B = new Set(b.map(s => s.toLowerCase()));
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}

export function mbtiCompat(a: MbtiType, b: MbtiType): number {
  if (MBTI_GOLD.has(`${a}-${b}`)) return 0.92;
  let s = 0.4;
  for (let i = 0; i < 4; i++) if (a[i] === b[i]) s += 0.12;
  return Math.min(1, Math.max(0, s));
}

export function lookingForAlign(lookingForText: string, archetypes: string[]): number {
  const t = lookingForText.toLowerCase();
  if (archetypes.length === 0) return 0;
  let hits = 0;
  for (const a of archetypes) {
    const tokens = a.toLowerCase().split('-');
    if (tokens.some(tok => t.includes(tok))) hits++;
  }
  if (hits === 0) return 0;
  const ratio = hits / archetypes.length;
  return Math.max(ratio, 0.75);
}

export function tierFor(score: number): MatchTier {
  if (score >= 90) return 'PERFECT';
  if (score >= 75) return 'STRONG';
  if (score >= 60) return 'WARM';
  if (score >= 40) return 'MILD';
  return 'COLD';
}

export function proximityBoost(distanceMeters: number): number {
  if (distanceMeters <= 30) return 1;
  if (distanceMeters >= 200) return 0;
  return 1 - (distanceMeters - 30) / 170;
}

export interface FallbackInput {
  interestsA: string[];
  interestsB: string[];
  mbtiA: MbtiType;
  mbtiB: MbtiType;
  lookingForA: string;
  lookingForB: string;
  archetypesA: string[];
  archetypesB: string[];
  distanceMeters: number;
}

export function computeFallbackScore(i: FallbackInput): MatchScore {
  const interestOverlap = jaccard(i.interestsA, i.interestsB);
  const intentMatch = (lookingForAlign(i.lookingForA, i.archetypesB) + lookingForAlign(i.lookingForB, i.archetypesA)) / 2;
  const vibeFit = mbtiCompat(i.mbtiA, i.mbtiB);
  const prox = proximityBoost(i.distanceMeters);
  // weighted blend; intent failure caps at 40
  let raw = (interestOverlap * 0.35 + intentMatch * 0.35 + vibeFit * 0.20 + prox * 0.10) * 100;
  if (intentMatch === 0 && (i.archetypesA.length > 0 || i.archetypesB.length > 0)) raw = Math.min(raw, 40);
  const score = Math.round(Math.max(0, Math.min(100, raw)));
  const breakdown: MatchBreakdown = { interestOverlap, intentMatch, vibeFit, proximityBoost: prox };
  const sharedTags = i.interestsA.filter(x => i.interestsB.map(y => y.toLowerCase()).includes(x.toLowerCase())).slice(0, 2);
  const rationale = sharedTags.length > 0
    ? `You both lean into ${sharedTags.join(' + ')}.`
    : `Different lanes — but the energy could still spark.`;
  return { score, tier: tierFor(score), breakdown, rationale, fromClaude: false };
}
