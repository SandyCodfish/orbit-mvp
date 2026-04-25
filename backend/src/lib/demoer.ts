import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { DistilledProfile } from '../types/user';
import { readJSON } from './store';

export function slugifyName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function findDemoer(
  dataDir: string,
  opts: { name: string; override: string | undefined }
): DistilledProfile | null {
  const slugs: string[] = [];
  if (opts.override) slugs.push(slugifyName(opts.override));
  slugs.push(slugifyName(opts.name));
  for (const slug of slugs) {
    if (!slug) continue;
    const path = join(dataDir, 'demoers', `${slug}.distilled.json`);
    if (existsSync(path)) return readJSON<DistilledProfile | null>(path, null);
  }
  return null;
}
