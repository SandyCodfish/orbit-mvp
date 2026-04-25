import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import { pairThreadId } from '../lib/systemEvents';
import type { Message, Thread } from '../types/message';

const SendBody = z.object({ fromUserId: z.string(), body: z.string().min(1).max(500) });

export function threadsRouter(dataDir: string) {
  const r = Router();
  const path = join(dataDir, 'threads.json');

  r.get('/threads/:userId', (req, res) => {
    const data = readJSON<{ threads: Thread[]; messages: Message[] }>(path, { threads: [], messages: [] });
    const ts = data.threads
      .filter(t => t.participantIds.includes(req.params.userId))
      .sort((a, b) => (b.lastMessage?.sentAt ?? 0) - (a.lastMessage?.sentAt ?? 0));
    res.json({ threads: ts });
  });

  r.get('/threads/:userId/:otherId', (req, res) => {
    const tid = pairThreadId(req.params.userId, req.params.otherId);
    const data = readJSON<{ threads: Thread[]; messages: Message[] }>(path, { threads: [], messages: [] });
    const messages = data.messages.filter(m => m.threadId === tid).sort((a,b) => a.sentAt - b.sentAt);
    res.json({ threadId: tid, messages });
  });

  r.post('/threads/:userId/:otherId/messages', (req, res) => {
    const parsed = SendBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const tid = pairThreadId(req.params.userId, req.params.otherId);
    const data = readJSON<{ threads: Thread[]; messages: Message[] }>(path, { threads: [], messages: [] });
    let t = data.threads.find(x => x.id === tid);
    if (!t) {
      t = { id: tid, participantIds: [req.params.userId, req.params.otherId], isSystem: false, lastMessage: null, unreadCountByUser: {} };
      data.threads.push(t);
    }
    const m: Message = { id: `msg_${Date.now()}`, threadId: tid, fromUserId: parsed.data.fromUserId, body: parsed.data.body, sentAt: Date.now() };
    data.messages.push(m);
    t.lastMessage = m;
    const otherId = parsed.data.fromUserId === req.params.userId ? req.params.otherId : req.params.userId;
    t.unreadCountByUser[otherId] = (t.unreadCountByUser[otherId] ?? 0) + 1;
    writeJSON(path, data);
    res.json({ message: m });
  });

  return r;
}
