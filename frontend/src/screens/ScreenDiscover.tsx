import { useMemo, useState } from 'react';
import { useUserStore } from '../store/userStore';
import { useQuests } from '../hooks/useQuests';
import { useQueryClient } from '@tanstack/react-query';
import { TopBar } from '../components/TopBar';
import { TaskCard } from '../components/TaskCard';
import { Button } from '../components/Button';
import { Chip } from '../components/Chip';
import { api } from '../lib/api';
import { haversineMeters } from '../lib/geo';
import { PostQuestSheet } from './discover/PostQuestSheet';
import type { Quest } from '../types/quest';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'near', label: '<500m' },
  { id: 'today', label: 'Today' },
  { id: 'COFFEE', label: 'Coffee' },
  { id: 'FOOD', label: 'Food' },
] as const;

export function ScreenDiscover() {
  const user = useUserStore(s => s.user);
  const { data } = useQuests();
  const qc = useQueryClient();
  const [filter, setFilter] = useState<typeof FILTERS[number]['id']>('all');
  const [postOpen, setPostOpen] = useState(false);

  const quests = useMemo(() => {
    let qs: Quest[] = data?.quests ?? [];
    const now = Date.now();
    if (filter === 'near' && user?.location) {
      qs = qs.filter(q => haversineMeters(user.location!.latitude, user.location!.longitude, q.latitude, q.longitude) < 500);
    } else if (filter === 'today') {
      const eod = new Date(); eod.setHours(23, 59, 59, 999);
      qs = qs.filter(q => q.startsAt >= now && q.startsAt <= eod.getTime());
    } else if (filter === 'COFFEE' || filter === 'FOOD') {
      qs = qs.filter(q => q.slot === filter);
    }
    return qs.sort((a, b) => a.startsAt - b.startsAt);
  }, [data, filter, user?.location]);

  const requestSlot = async (q: Quest) => {
    if (!user) return;
    await api.post(`/quests/${q.id}/request-slot`, { fromUserId: user.id });
    qc.invalidateQueries({ queryKey: ['quests'] });
  };

  if (!user) return null;
  return (
    <>
      <TopBar title="DISCOVER" cn="探索" isVisible={user.isVisible} onToggleVisible={() => useUserStore.getState().setVisible(!user.isVisible)} />
      <div className="px-4 py-3 flex gap-2 overflow-x-auto">
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} className={`t-label border-2 border-ink px-3 py-2 whitespace-nowrap ${filter === f.id ? 'bg-primary-fill' : 'bg-surface'}`}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="block mx-4 p-3 mb-3 flex gap-2 items-center">
        <span className="t-label">AI AGENT</span>
        <p className="t-body-sm text-ink/70 flex-1">"3 quests within 200m match your interests. Tap one to join."</p>
      </div>
      <div className="px-4 mb-3">
        <Button variant="primary" full onClick={() => setPostOpen(true)}>+ POST YOUR OWN QUEST</Button>
      </div>
      {quests.length === 0 ? (
        <div className="px-4 py-8 text-center t-body text-ink/60">No quests match. Try a different filter or post one.</div>
      ) : (
        quests.map(q => (
          <TaskCard
            key={q.id}
            q={q}
            requested={q.requests.some(r => r.fromUserId === user.id)}
            onRequest={() => requestSlot(q)}
          />
        ))
      )}
      <div className="px-4 my-3 flex flex-wrap gap-1">
        <Chip>showing {quests.length}</Chip>
      </div>
      {postOpen && <PostQuestSheet hostId={user.id} location={user.location} onClose={() => setPostOpen(false)} onPosted={() => qc.invalidateQueries({ queryKey: ['quests'] })} />}
    </>
  );
}
