// frontend/src/types/villager.ts AND backend/src/types/villager.ts

import type { MbtiType } from './user';

export type MatchTier = 'PERFECT' | 'STRONG' | 'WARM' | 'MILD' | 'COLD';

export interface MatchBreakdown {
  interestOverlap: number;   // 0..1
  intentMatch: number;       // 0..1 — did A.lookingFor align with B's archetype tags?
  vibeFit: number;           // 0..1 — MBTI compat + register similarity
  proximityBoost: number;    // 0..1 — closer = higher
}

export interface MatchScore {
  score: number;             // 0..100
  tier: MatchTier;
  breakdown: MatchBreakdown;
  rationale: string;         // 1 sentence (Claude-judge for demoer pair, templated for others)
  fromClaude: boolean;
}

export interface Villager {
  id: string;
  displayName: string;
  mbti: MbtiType;
  ageRange: string;          // "20s", "30s" — coarse for ambient privacy
  interestTags: string[];    // top 3-5 from distilled.interests
  vibe: string;
  lookingForSignals: string[];
  isAmbient: boolean;        // pre-distilled non-demoer
  isDemoer: boolean;
  location: { latitude: number; longitude: number };
  distance: number;          // meters from "you"
  bearing: number;           // degrees from "you" (0 = north)
  match: MatchScore;
  metCount: number;          // from relations store (client-side derived)
  voxelPattern: string;      // pattern key for VoxelFace (cycled deterministically)
}
