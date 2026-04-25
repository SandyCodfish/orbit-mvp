import { mkdtempSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { __setAnthropicMockForTests } from '../distill';
import { seedAmbient } from '../seed-ambient';

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'seed-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test('writes N distilled files into outDir', async () => {
  __setAnthropicMockForTests({
    messages: {
      create: async () => ({
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              source: 'rednote',
              sourceUserId: 'x',
              displayName: 'X',
              bioSummary: '',
              interests: [{ tag: 'reading', evidence: 'x', weight: 0.5 }],
              vibe: 'v',
              lookingForSignals: ['quiet-reader'],
              locationAnchors: [],
              languageRegister: 'EN',
              distilledAt: new Date().toISOString(),
            }),
          },
        ],
      }),
    },
  });
  const inputPath = join(dir, 'in.jsonl');
  writeFileSync(
    inputPath,
    [
      JSON.stringify({ source_user_id: 'a', display_name: 'A', bio: '', posts: [] }),
      JSON.stringify({ source_user_id: 'b', display_name: 'B', bio: '', posts: [] }),
      JSON.stringify({ source_user_id: 'c', display_name: 'C', bio: '', posts: [] }),
    ].join('\n'),
  );
  const outDir = join(dir, 'out');
  await seedAmbient({ inputJsonl: inputPath, outDir, count: 2, seed: 42 });
  const files = readdirSync(outDir).filter((f) => f.endsWith('.distilled.json'));
  expect(files).toHaveLength(2);
});
