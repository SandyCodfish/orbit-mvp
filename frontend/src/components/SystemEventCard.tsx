import { Bell, Users, Coffee, X } from 'lucide-react';
import type { Message } from '../types/message';

const ICON = { TEAM_FORMED: Users, NUDGE_RECEIVED: Bell, SLOT_REQUEST: Coffee, TEAM_DISBANDED: X, MEETING_COMPLETED: Users } as const;

export function SystemEventCard({ m }: { m: Message }) {
  const Icon = m.systemKind ? ICON[m.systemKind] : Bell;
  return (
    <div className="block-flat mx-4 my-2 p-3 flex gap-3 items-center">
      <Icon size={20} />
      <div className="flex-1">
        <div className="t-label">{m.systemKind?.replaceAll('_', ' ')}</div>
        <p className="t-body-sm">{m.body}</p>
      </div>
      <span className="t-body-sm text-ink/50">{new Date(m.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    </div>
  );
}
