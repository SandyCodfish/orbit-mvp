import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import type { Quest, SlotRequest } from '../types/quest';
import type { User } from '../types/user';

const CreateBody = z.object({
  hostId: z.string(),
  slot: z.enum(['COFFEE','FOOD','WALK','STUDY','CLIMB']),
  title: z.string().min(1).max(80),
  cn: z.string().max(40).default(''),
  location: z.string().max(120),
  latitude: z.number(), longitude: z.number(),
  startsAt: z.number(),
  seats: z.number().int().min(1).max(8),
  rewardXp: z.number().int().min(0).max(500).default(50),
});

const RequestBody = z.object({ fromUserId: z.string() });
const AcceptBody  = z.object({ fromUserId: z.string() });

export function questsRouter(dataDir: string) {
  const r = Router();
  const path = join(dataDir, 'quests.json');
  const usersPath = join(dataDir, 'users.json');

  r.get('/quests', (_req, res) => {
    res.json({ quests: readJSON<Quest[]>(path, []) });
  });

  r.post('/quests', (req, res) => {
    const parsed = CreateBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const users = readJSON<Record<string, User>>(usersPath, {});
    const host = users[parsed.data.hostId];
    if (!host) return res.status(404).json({ error: 'unknown host' });
    const all = readJSON<Quest[]>(path, []);
    const q: Quest = {
      id: `q_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,
      hostDisplayName: host.distilled.displayName,
      filled: 0, requests: [], createdAt: Date.now(),
      ...parsed.data,
    };
    all.push(q);
    writeJSON(path, all);
    res.json({ quest: q });
  });

  r.post('/quests/:id/request-slot', (req, res) => {
    const parsed = RequestBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const all = readJSON<Quest[]>(path, []);
    const q = all.find(x => x.id === req.params.id);
    if (!q) return res.status(404).json({ error: 'quest not found' });
    if (q.requests.find(x => x.fromUserId === parsed.data.fromUserId)) return res.json({ quest: q });
    const sr: SlotRequest = { questId: q.id, fromUserId: parsed.data.fromUserId, status: 'requested', requestedAt: Date.now() };
    q.requests.push(sr);
    writeJSON(path, all);
    res.json({ quest: q });
  });

  r.post('/quests/:id/accept-slot', (req, res) => {
    const parsed = AcceptBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const all = readJSON<Quest[]>(path, []);
    const q = all.find(x => x.id === req.params.id);
    if (!q) return res.status(404).json({ error: 'quest not found' });
    const sr = q.requests.find(x => x.fromUserId === parsed.data.fromUserId);
    if (!sr) return res.status(404).json({ error: 'no such request' });
    if (q.filled >= q.seats) return res.status(409).json({ error: 'full' });
    sr.status = 'accepted';
    q.filled += 1;
    writeJSON(path, all);
    res.json({ quest: q });
  });

  return r;
}
