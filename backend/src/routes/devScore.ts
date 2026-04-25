import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readPairCache } from '../lib/pairCache';

const Body = z.object({
  aDemoerSlug: z.string(),
  bDemoerSlug: z.string(),
  aLookingFor: z.string(),
  bLookingFor: z.string(),
});

export function devScoreRouter(dataDir: string, scriptsDir: string) {
  const r = Router();

  r.post('/dev/warm-pair-score', async (req, res) => {
    const parsed = Body.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const a = join(dataDir, 'demoers', `${parsed.data.aDemoerSlug}.distilled.json`);
    const b = join(dataDir, 'demoers', `${parsed.data.bDemoerSlug}.distilled.json`);
    if (!existsSync(a) || !existsSync(b)) return res.status(404).json({ error: 'one or both demoer files missing' });
    const out = join(dataDir, 'scores', `${[parsed.data.aDemoerSlug, parsed.data.bDemoerSlug].sort().join('__')}.json`);
    const tsxBin = join(scriptsDir, 'node_modules', '.bin', 'tsx');
    const child = spawn(tsxBin, [
      'score-pair.ts',
      '--a', a, '--b', b,
      '--a-lf', parsed.data.aLookingFor, '--b-lf', parsed.data.bLookingFor,
      '--out', out,
    ], { env: process.env, cwd: scriptsDir });
    let stderr = '';
    child.stderr.on('data', d => { stderr += d.toString(); });
    child.on('close', code => {
      if (code !== 0) return res.status(500).json({ error: 'score-pair failed', stderr });
      const cached = readPairCache(dataDir, parsed.data.aDemoerSlug, parsed.data.bDemoerSlug);
      res.json({ ok: true, score: cached });
    });
  });

  return r;
}
