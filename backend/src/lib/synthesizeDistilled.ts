import type { DistilledProfile, OnboardingData } from '../types/user';
import { HOBBIES_BY_ID } from '../data/hobbies';

// Onboarding answers → distilled-shape (no LLM). Used for non-demoer users.
export function synthesizeDistilled(o: OnboardingData): DistilledProfile {
  const interests = o.hobbies.map(id => {
    const h = HOBBIES_BY_ID[id];
    return {
      tag: h?.en ?? id,
      cn: h?.cn,
      evidence: 'self-reported in onboarding',
      weight: 0.7,
    };
  });
  const vibe = `${o.mbti} ${o.age}-yr-old ${o.job ? o.job.toLowerCase() : 'human'}`.slice(0, 140);
  const archetypeFromLF = inferArchetypes(o.lookingFor);
  return {
    source: 'synthesized_onboarding',
    sourceUserId: null,
    displayName: o.name,
    bioSummary: [o.job, o.university].filter(Boolean).join(' · '),
    interests,
    vibe,
    lookingForSignals: archetypeFromLF,
    locationAnchors: [],
    languageRegister: 'mixed',
    distilledAt: new Date().toISOString(),
  };
}

function inferArchetypes(lf: string): string[] {
  const t = lf.toLowerCase();
  const out: string[] = [];
  if (t.includes('cofounder') || t.includes('co-founder') || t.includes('founder')) out.push('founder');
  if (t.includes('vc') || t.includes('investor')) out.push('vc');
  if (t.includes('climb')) out.push('weekend-climber');
  if (t.includes('coffee')) out.push('specialty-coffee-nerd');
  if (t.includes('read') || t.includes('book')) out.push('quiet-reader');
  if (t.includes('date') || t.includes('relationship')) out.push('dating');
  if (t.includes('friend')) out.push('platonic-friend');
  return out;
}
