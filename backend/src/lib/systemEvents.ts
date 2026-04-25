import { join } from 'node:path';
import { readJSON, writeJSON } from './store';
import type { Message, Thread, SystemEventKind } from '../types/message';

export function systemThreadId(userId: string): string { return `system:${userId}`; }
export function pairThreadId(a: string, b: string): string { return [a,b].sort().join('::'); }

export function pushSystemEvent(dataDir: string, userId: string, kind: SystemEventKind, body: string, meta?: Record<string,string>): void {
  const path = join(dataDir, 'threads.json');
  const data = readJSON<{ threads: Thread[]; messages: Message[] }>(path, { threads: [], messages: [] });
  const tid = systemThreadId(userId);
  let t = data.threads.find(x => x.id === tid);
  if (!t) {
    t = { id: tid, participantIds: ['system', userId], isSystem: true, lastMessage: null, unreadCountByUser: { [userId]: 0 } };
    data.threads.push(t);
  }
  const m: Message = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,
    threadId: tid, fromUserId: 'system', body, systemKind: kind, systemMeta: meta, sentAt: Date.now(),
  };
  data.messages.push(m);
  t.lastMessage = m;
  t.unreadCountByUser[userId] = (t.unreadCountByUser[userId] ?? 0) + 1;
  writeJSON(path, data);
}
