import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import { haversineMeters } from '../lib/geo';
import type { User } from '../types/user';

interface Match { id: string; users: [string,string]; createdAt: number; status: 'active'|'completed'; }
const CompleteBody = z.object({ userId: z.string() });

export function matchesRouter(dataDir: string) {
  const r = Router();
  const matchPath = join(dataDir, 'matches.json');
  const usersPath = join(dataDir, 'users.json');

  r.get('/current-match/:id', (req, res) => {
    const userId = req.params.id;
    const matches = readJSON<Match[]>(matchPath, []);
    const m = matches.find(x => x.status === 'active' && x.users.includes(userId));
    if (!m) return res.json({ hasMatch: false });
    const users = readJSON<Record<string, User>>(usersPath, {});
    const otherId = m.users[0] === userId ? m.users[1] : m.users[0];
    const other = users[otherId];
    const me = users[userId];
    const distance = me?.location && other?.location
      ? haversineMeters(me.location.latitude, me.location.longitude, other.location.latitude, other.location.longitude)
      : null;
    res.json({
      hasMatch: true,
      match: {
        id: m.id,
        otherUser: other ? { id: otherId, displayName: other.distilled.displayName, mbti: other.onboarding.mbti, location: other.location } : null,
        distance,
      },
    });
  });

  r.post('/complete-meeting', (req, res) => {
    const parsed = CompleteBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const matches = readJSON<Match[]>(matchPath, []);
    const idx = matches.findIndex(x => x.status === 'active' && x.users.includes(parsed.data.userId));
    if (idx < 0) return res.status(404).json({ error: 'no active match' });
    matches[idx] = { ...matches[idx], status: 'completed' };
    writeJSON(matchPath, matches);
    res.json({ ok: true, matchId: matches[idx].id });
  });

  return r;
}
