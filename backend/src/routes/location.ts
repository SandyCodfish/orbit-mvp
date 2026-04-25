import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import type { User } from '../types/user';

const UpdateBody = z.object({
  id: z.string().min(1),
  latitude: z.number().gte(-90).lte(90),
  longitude: z.number().gte(-180).lte(180),
});

export function locationRouter(dataDir: string) {
  const r = Router();
  const usersPath = join(dataDir, 'users.json');

  r.post('/update-location', (req, res) => {
    const parsed = UpdateBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const { id, latitude, longitude } = parsed.data;
    const users = readJSON<Record<string, User>>(usersPath, {});
    const u = users[id];
    if (!u) return res.status(404).json({ error: 'unknown user' });
    users[id] = { ...u, location: { latitude, longitude }, lastSeenAt: Date.now(), isActive: true, closingAt: null };
    writeJSON(usersPath, users);
    res.json({ ok: true });
  });

  r.post('/mark-closing', (req, res) => {
    const raw = typeof req.body === 'string' ? safeJSONParse(req.body) : req.body;
    const id = raw?.id;
    if (typeof id !== 'string') return res.status(400).json({ error: 'id required' });
    const users = readJSON<Record<string, User>>(usersPath, {});
    if (!users[id]) return res.status(404).json({ error: 'unknown user' });
    users[id] = { ...users[id], isActive: false, closingAt: Date.now() };
    writeJSON(usersPath, users);
    res.json({ ok: true });
  });

  return r;
}

function safeJSONParse(s: string): { id?: unknown } {
  try { return JSON.parse(s); } catch { return {}; }
}
