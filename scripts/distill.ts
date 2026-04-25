import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getClient, MAX_TOKENS, MODEL, __setAnthropicForTests } from './lib/claude';
import {
  DistilledProfileSchema,
  RednoteProfileSchema,
  type DistilledProfile,
  type RednoteProfile,
} from './lib/schema';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SYSTEM = readFileSync(join(__dirname, 'prompts', 'distill.system.md'), 'utf8');

export const __setAnthropicMockForTests = __setAnthropicForTests;

export async function distillProfileFromRednote(input: RednoteProfile): Promise<DistilledProfile> {
  const parsed = RednoteProfileSchema.parse(input);
  const client = getClient();

  const userMessage = `\
Rednote profile:
${JSON.stringify(
  {
    source_user_id: parsed.source_user_id,
    display_name: parsed.display_name,
    bio: parsed.bio,
    ip_city: parsed.ip_city,
    posts: parsed.posts.slice(0, 30).map((p) => ({
      caption: (p.caption ?? '').slice(0, 240),
      hashtags: p.hashtags,
      poi: p.location?.poi_name,
      likes: p.like_count,
      timestamp: p.timestamp,
    })),
  },
  null,
  2,
)}

Output schema (return ONLY this JSON, nothing else):
{
  "source": "rednote",
  "sourceUserId": string,
  "displayName": string,
  "bioSummary": string,
  "interests": [{ "tag": string, "cn": string?, "evidence": string, "weight": number }],
  "vibe": string,
  "lookingForSignals": string[],
  "locationAnchors": string[],
  "languageRegister": string,
  "distilledAt": ISO8601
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
  const json = text.slice(jsonStart, jsonEnd + 1);
  return DistilledProfileSchema.parse(JSON.parse(json));
}

// CLI: tsx distill.ts --in <rednote.json> --out <distilled.json>
async function main() {
  const args = process.argv.slice(2);
  const inIdx = args.indexOf('--in');
  const outIdx = args.indexOf('--out');
  if (inIdx < 0 || outIdx < 0) {
    console.error('usage: distill --in <rednote.json> --out <distilled.json>');
    process.exit(2);
  }
  const input = JSON.parse(readFileSync(args[inIdx + 1], 'utf8'));
  const out = await distillProfileFromRednote(input);
  writeFileSync(args[outIdx + 1], JSON.stringify(out, null, 2));
  console.log(
    `[distill] ${basename(args[outIdx + 1])} ← ${out.interests.length} interests, ${out.lookingForSignals.length} signals`,
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
