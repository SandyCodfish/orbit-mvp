// frontend/src/types/user.ts AND backend/src/types/user.ts (duplicate, kept in sync)

export type MbtiType =
  | 'ENFP' | 'ENFJ' | 'ENTP' | 'ENTJ'
  | 'ESFP' | 'ESFJ' | 'ESTP' | 'ESTJ'
  | 'INFP' | 'INFJ' | 'INTP' | 'INTJ'
  | 'ISFP' | 'ISFJ' | 'ISTP' | 'ISTJ';

export interface OnboardingData {
  name: string;            // step 1 — typed, ≤32 chars
  age: number;             // step 2 — slider 16–60
  mbti: MbtiType;          // step 3 — 4×4 grid
  hobbies: string[];       // step 4 — min 3 selected
  job: string;             // step 5 — typed
  university: string;      // step 6 — typed (may be empty)
  lookingFor: string;      // step 7 — typed (free text intent)
}

export interface DistilledInterest {
  tag: string;             // e.g., "specialty coffee"
  cn?: string;             // optional CN label e.g., "精品咖啡"
  evidence: string;        // 1-line: "12 posts at independent coffee shops in Beijing"
  weight: number;          // 0..1
}

export interface DistilledProfile {
  source: 'rednote' | 'wechat_self' | 'synthesized_onboarding';
  sourceUserId: string | null;
  displayName: string;
  bioSummary: string;             // 1 line
  interests: DistilledInterest[]; // 5–10
  vibe: string;                   // 1 line
  lookingForSignals: string[];    // archetype tags this person fits ("founder", "creative-writer", "weekend-climber")
  locationAnchors: string[];      // top POIs e.g., ["Metal Hands Coffee", "Tsinghua University"]
  languageRegister: string;       // "playful, bilingual EN+ZH" etc.
  distilledAt: string;            // ISO
}

export interface User {
  id: string;                      // = slot key (e.g., "alex", "default", "A")
  slot: string;
  onboarding: OnboardingData;
  distilled: DistilledProfile;     // either loaded from demoers/ or synthesized
  isDemoer: boolean;
  location: { latitude: number; longitude: number } | null;
  lastSeenAt: number;              // epoch ms
  isActive: boolean;
  closingAt: number | null;
  isVisible: boolean;              // go-dark toggle (true = visible to others)
}
