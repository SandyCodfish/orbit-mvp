import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { readJSON, writeJSON } from './store';
import type { MatchScore } from '../types/villager';

export function pairCacheKey(a: string, b: string): string {
  return [a, b].sort().join('__');
}

export function readPairCache(dataDir: string, a: string, b: string): MatchScore | null {
  const p = join(dataDir, 'scores', `${pairCacheKey(a, b)}.json`);
  if (!existsSync(p)) return null;
  return readJSON<MatchScore | null>(p, null);
}

export function writePairCache(dataDir: string, a: string, b: string, score: MatchScore): void {
  writeJSON(join(dataDir, 'scores', `${pairCacheKey(a, b)}.json`), score);
}
