import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getClient, MAX_TOKENS, MODEL, __setAnthropicForTests } from './lib/claude';
import { MatchScoreSchema } from './lib/scoreSchema';
import type { DistilledProfile } from './lib/schema';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SYSTEM = readFileSync(join(__dirname, 'prompts', 'score-pair.system.md'), 'utf8');

export const __setAnthropicMockForTests = __setAnthropicForTests;

export interface MatchScoreOut {
  score: number;
  tier: 'PERFECT' | 'STRONG' | 'WARM' | 'MILD' | 'COLD';
  breakdown: {
    interestOverlap: number;
    intentMatch: number;
    vibeFit: number;
    proximityBoost: number;
  };
  rationale: string;
  fromClaude: true;
}

export async function scorePair(
  A: DistilledProfile,
  lookingForA: string,
  B: DistilledProfile,
  lookingForB: string,
): Promise<MatchScoreOut> {
  const client = getClient();
  const userMessage = `\
A:
${JSON.stringify(
  {
    name: A.displayName,
    vibe: A.vibe,
    interests: A.interests.map((i) => i.tag),
    signals: A.lookingForSignals,
    lookingFor: lookingForA,
  },
  null,
  2,
)}

B:
${JSON.stringify(
  {
    name: B.displayName,
    vibe: B.vibe,
    interests: B.interests.map((i) => i.tag),
    signals: B.lookingForSignals,
    lookingFor: lookingForB,
  },
  null,
  2,
)}

Output schema (return ONLY this JSON):
{
  "score": number 0..100,
  "tier": "PERFECT"|"STRONG"|"WARM"|"MILD"|"COLD",
  "breakdown": { "interestOverlap": 0..1, "intentMatch": 0..1, "vibeFit": 0..1, "proximityBoost": 0 },
  "rationale": string (≤180 chars, second person addressing the *viewer A*)
}`;
  const res = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
    messages: [{ role: 'user', content: userMessage }],
  });
  const text = res.content.map((c) => (c.type === 'text' ? c.text : '')).join('').trim();
  const jsonStart = text.indexOf('{');
  const jsonEnd = text.lastIndexOf('}');
  const parsed = MatchScoreSchema.parse(JSON.parse(text.slice(jsonStart, jsonEnd + 1)));
  return { ...parsed, fromClaude: true };
}

async function main() {
  const args = process.argv.slice(2);
  const aIdx = args.indexOf('--a');
  const bIdx = args.indexOf('--b');
  const aLfIdx = args.indexOf('--a-lf');
  const bLfIdx = args.indexOf('--b-lf');
  const outIdx = args.indexOf('--out');
  if ([aIdx, bIdx, aLfIdx, bLfIdx, outIdx].some((i) => i < 0)) {
    console.error(
      'usage: score-pair --a <distilled.json> --b <distilled.json> --a-lf "text" --b-lf "text" --out <score.json>',
    );
    process.exit(2);
  }
  const A = JSON.parse(readFileSync(args[aIdx + 1], 'utf8'));
  const B = JSON.parse(readFileSync(args[bIdx + 1], 'utf8'));
  const out = await scorePair(A, args[aLfIdx + 1], B, args[bLfIdx + 1]);
  mkdirSync(dirname(args[outIdx + 1]), { recursive: true });
  writeFileSync(args[outIdx + 1], JSON.stringify(out, null, 2));
  console.log(
    `[score] ${A.displayName} × ${B.displayName} → ${out.score} (${out.tier}) — ${out.rationale}`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
