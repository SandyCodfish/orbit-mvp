import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { distillProfileFromRednote } from './distill';

export interface SeedOpts {
  inputJsonl: string;
  outDir: string;
  count: number;
  seed?: number;
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

export async function seedAmbient(opts: SeedOpts): Promise<void> {
  const lines = readFileSync(opts.inputJsonl, 'utf8').split('\n').filter(Boolean);
  const r = rng(opts.seed ?? Date.now());
  const idx = new Set<number>();
  while (idx.size < Math.min(opts.count, lines.length)) idx.add(Math.floor(r() * lines.length));
  mkdirSync(opts.outDir, { recursive: true });
  for (const i of idx) {
    const profile = JSON.parse(lines[i]);
    try {
      const distilled = await distillProfileFromRednote(profile);
      const slug = (profile.source_user_id || profile.display_name || `villager-${i}`)
        .toString()
        .replace(/[^a-z0-9]/gi, '')
        .slice(0, 24)
        .toLowerCase();
      writeFileSync(
        join(opts.outDir, `villager-${slug}.distilled.json`),
        JSON.stringify(distilled, null, 2),
      );
      console.log(`[seed] ✓ ${distilled.displayName}`);
    } catch (e) {
      console.warn(`[seed] skip ${profile.source_user_id}: ${(e as Error).message}`);
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const inIdx = args.indexOf('--in');
  const outIdx = args.indexOf('--out');
  const nIdx = args.indexOf('--count');
  if (inIdx < 0 || outIdx < 0 || nIdx < 0) {
    console.error('usage: seed-ambient --in <jsonl> --out <dir> --count <n> [--seed <int>]');
    process.exit(2);
  }
  const seedArg = args.indexOf('--seed');
  await seedAmbient({
    inputJsonl: args[inIdx + 1],
    outDir: args[outIdx + 1],
    count: Number(args[nIdx + 1]),
    seed: seedArg >= 0 ? Number(args[seedArg + 1]) : undefined,
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
