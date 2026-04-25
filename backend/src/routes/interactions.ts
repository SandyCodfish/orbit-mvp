import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import type { User } from '../types/user';

interface Interaction { id: string; fromId: string; toId: string; type: 'wave'|'smile'|'coffee'; sentAt: number; }
interface Match { id: string; users: [string,string]; createdAt: number; status: 'active'|'completed'; }

const SendBody = z.object({ fromId: z.string(), toId: z.string(), type: z.enum(['wave','smile','coffee']) });

export function interactionsRouter(dataDir: string) {
  const r = Router();
  const interPath = join(dataDir, 'interactions.json');
  const matchPath = join(dataDir, 'matches.json');
  const usersPath = join(dataDir, 'users.json');

  r.post('/send-interaction', (req, res) => {
    const parsed = SendBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const { fromId, toId, type } = parsed.data;
    const inters = readJSON<Interaction[]>(interPath, []);
    inters.push({ id: `int_${Date.now()}_${Math.random().toString(36).slice(2,8)}`, fromId, toId, type, sentAt: Date.now() });
    writeJSON(interPath, inters);
    // reciprocal check → match
    const matches = readJSON<Match[]>(matchPath, []);
    const reciprocal = inters.find(i => i.fromId === toId && i.toId === fromId);
    let isMatch = false;
    if (reciprocal && !matches.find(m => m.users.includes(fromId) && m.users.includes(toId) && m.status === 'active')) {
      matches.push({ id: `m_${Date.now()}`, users: [fromId, toId], createdAt: Date.now(), status: 'active' });
      writeJSON(matchPath, matches);
      isMatch = true;
    }
    res.json({ ok: true, isMatch });
  });

  r.get('/received-interactions/:id', (req, res) => {
    const userId = req.params.id;
    const inters = readJSON<Interaction[]>(interPath, []).filter(i => i.toId === userId);
    const users = readJSON<Record<string, User>>(usersPath, {});
    res.json({ received: inters.map(i => ({ ...i, fromDisplayName: users[i.fromId]?.distilled?.displayName ?? i.fromId })) });
  });

  return r;
}
