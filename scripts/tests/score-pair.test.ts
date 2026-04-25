import { scorePair, __setAnthropicMockForTests } from '../score-pair';

const A = {
  source: 'rednote' as const,
  sourceUserId: 'a',
  displayName: 'Alex',
  bioSummary: 'biotech founder',
  interests: [
    { tag: 'specialty coffee', evidence: 'x', weight: 0.8 },
    { tag: 'climbing', evidence: 'x', weight: 0.7 },
  ],
  vibe: 'cofounder energy',
  lookingForSignals: ['cofounder', 'vc'],
  locationAnchors: ['Metal Hands'],
  languageRegister: 'EN',
  distilledAt: '',
};
const B = {
  ...A,
  sourceUserId: 'b',
  displayName: 'Bob',
  lookingForSignals: ['founder'],
  vibe: 'founder vibes',
};

test('parses MatchScore from Claude JSON', async () => {
  __setAnthropicMockForTests({
    messages: {
      create: async () => ({
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              score: 92,
              tier: 'PERFECT',
              breakdown: {
                interestOverlap: 0.85,
                intentMatch: 0.9,
                vibeFit: 0.7,
                proximityBoost: 0,
              },
              rationale:
                'Both of you camp out at Metal Hands; their founder energy fits your cofounder note.',
            }),
          },
        ],
      }),
    },
  });
  const s = await scorePair(A, 'a cofounder for biotech', B, 'someone to ship with');
  expect(s.tier).toBe('PERFECT');
  expect(s.score).toBe(92);
  expect(s.fromClaude).toBe(true);
});
