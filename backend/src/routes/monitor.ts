import { Router } from 'express';
import { join } from 'node:path';
import { readJSON } from '../lib/store';
import type { User } from '../types/user';

export function monitorRouter(dataDir: string) {
  const r = Router();
  r.get('/monitor', (_req, res) => {
    const users = readJSON<Record<string, User>>(join(dataDir, 'users.json'), {});
    const rows = Object.values(users).map(u => `<tr><td>${u.id}</td><td>${u.distilled?.displayName ?? '-'}</td><td>${u.onboarding?.mbti ?? '-'}</td><td>${u.location ? `${u.location.latitude.toFixed(5)}, ${u.location.longitude.toFixed(5)}` : '-'}</td><td>${u.isActive ? '🟢' : '🔴'}</td></tr>`).join('');
    res.type('html').send(`<!doctype html><meta charset=utf-8><title>Orbit monitor</title><style>body{font-family:monospace;padding:1rem}td{padding:.25rem .75rem;border-bottom:1px solid #ddd}</style><h1>Orbit users</h1><table><tr><th>id</th><th>name</th><th>mbti</th><th>loc</th><th>active</th></tr>${rows}</table>`);
  });
  return r;
}
