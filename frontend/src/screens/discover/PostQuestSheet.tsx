import { useState } from 'react';
import { Button } from '../../components/Button';
import { api } from '../../lib/api';
import type { Quest } from '../../types/quest';

const SLOTS = ['COFFEE', 'FOOD', 'WALK', 'STUDY', 'CLIMB'] as const;

export function PostQuestSheet({ hostId, location, onClose, onPosted }: { hostId: string; location: { latitude: number; longitude: number } | null; onClose: () => void; onPosted: () => void }) {
  const [title, setTitle] = useState('');
  const [cn, setCn] = useState('');
  const [slot, setSlot] = useState<typeof SLOTS[number]>('COFFEE');
  const [seats, setSeats] = useState(2);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!location) return;
    setBusy(true);
    try {
      await api.post<unknown, { quest: Quest }>('/quests', {
        hostId, slot, title: title || `${slot.toLowerCase()} quest`, cn,
        location: 'right here', latitude: location.latitude, longitude: location.longitude,
        startsAt: Date.now() + 30 * 60_000, seats, rewardXp: 50,
      });
      onPosted(); onClose();
    } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-ink/40" onClick={onClose}>
      <div className="w-[390px] mx-auto bg-surface border-t-[4px] border-ink p-5 space-y-3" onClick={e => e.stopPropagation()}>
        <div className="t-h2">POST A QUEST</div>
        <div className="grid grid-cols-5 gap-1">
          {SLOTS.map(s => (
            <button key={s} onClick={() => setSlot(s)} className={`t-label py-2 border-[3px] border-ink ${slot === s ? 'bg-primary-fill' : 'bg-surface'}`}>{s}</button>
          ))}
        </div>
        <input className="block-flat w-full px-3 py-2 t-body" placeholder="title (e.g. coffee at metal hands)" value={title} onChange={e => setTitle(e.target.value)} />
        <input className="block-flat w-full px-3 py-2 t-body" placeholder="中文 short label" value={cn} onChange={e => setCn(e.target.value)} />
        <div className="flex items-center gap-2 t-label">SEATS
          <input type="number" min={1} max={8} value={seats} onChange={e => setSeats(Number(e.target.value))} className="block-flat w-16 px-2 py-1" />
        </div>
        <div className="flex gap-2"><Button variant="ghost" onClick={onClose}>CANCEL</Button><Button variant="primary-fill" full disabled={busy} onClick={submit}>POST</Button></div>
      </div>
    </div>
  );
}
