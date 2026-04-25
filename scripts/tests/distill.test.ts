import { distillProfileFromRednote, __setAnthropicMockForTests } from '../distill';

test('returns a parsed DistilledProfile when Claude responds with valid JSON', async () => {
  __setAnthropicMockForTests({
    messages: {
      create: async () => ({
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              source: 'rednote',
              sourceUserId: 'u_test',
              displayName: 'Mira',
              bioSummary: 'coffee + photography in Beijing',
              interests: [
                {
                  tag: 'specialty coffee',
                  cn: '精品咖啡',
                  evidence: '12 posts at indie coffee shops',
                  weight: 0.9,
                },
              ],
              vibe: 'you read more than you post',
              lookingForSignals: ['founder', 'specialty-coffee-nerd'],
              locationAnchors: ['Metal Hands', 'The Bookworm'],
              languageRegister: 'playful, bilingual EN+ZH',
              distilledAt: new Date().toISOString(),
            }),
          },
        ],
      }),
    },
  });
  const out = await distillProfileFromRednote({
    source_user_id: 'u_test',
    display_name: 'Mira',
    bio: 'coffee nerd',
    posts: [{ id: 'p1', caption: 'Metal Hands again', hashtags: ['coffee'], like_count: 30 }],
  });
  expect(out.displayName).toBe('Mira');
  expect(out.interests[0].tag).toMatch(/coffee/i);
  expect(out.lookingForSignals).toContain('founder');
});
