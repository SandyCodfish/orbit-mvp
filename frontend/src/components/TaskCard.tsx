import type { Quest } from '../types/quest';
import { Chip } from './Chip';
import { Coffee, Pizza, Footprints, BookOpen, Mountain } from 'lucide-react';

const SLOT_ICON = { COFFEE: Coffee, FOOD: Pizza, WALK: Footprints, STUDY: BookOpen, CLIMB: Mountain } as const;

export function TaskCard({ q, onRequest, requested }: { q: Quest; onRequest: () => void; requested: boolean }) {
  const Icon = SLOT_ICON[q.slot];
  return (
    <div className="block p-3 mx-4 mb-3 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Icon size={18} />
        <div className="t-label flex-1">{q.slot} · {q.cn || ''}</div>
        <Chip variant="accent">+{q.rewardXp} XP</Chip>
      </div>
      <div className="t-h3">{q.title}</div>
      <div className="t-body-sm text-ink/70">📍 {q.location} · 🪑 {q.filled}/{q.seats}</div>
      <div className="flex justify-between items-center">
        <div className="t-body-sm">by {q.hostDisplayName}</div>
        <button
          onClick={onRequest}
          disabled={requested || q.filled >= q.seats}
          className={`t-label border-[3px] border-ink px-3 py-2 ${requested ? 'bg-accent' : q.filled >= q.seats ? 'bg-surface-3' : 'bg-primary-fill'}`}
        >
          {requested ? 'REQUESTED' : q.filled >= q.seats ? 'FULL' : 'REQUEST SLOT'}
        </button>
      </div>
    </div>
  );
}
