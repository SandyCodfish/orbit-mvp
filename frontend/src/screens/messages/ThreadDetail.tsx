import { useState } from 'react';
import { useThreadDetail } from '../../hooks/useThreads';
import { api } from '../../lib/api';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/Button';

export function ThreadDetail({ userId, otherId, onBack }: { userId: string; otherId: string; onBack: () => void }) {
  const { data } = useThreadDetail(userId, otherId);
  const [body, setBody] = useState('');
  const qc = useQueryClient();
  const send = async () => {
    if (!body.trim()) return;
    await api.post(`/threads/${userId}/${otherId}/messages`, { fromUserId: userId, body });
    setBody('');
    qc.invalidateQueries({ queryKey: ['thread', userId, otherId] });
    qc.invalidateQueries({ queryKey: ['threads', userId] });
  };
  return (
    <div className="flex flex-col h-[calc(100vh-150px)]">
      <div className="px-4 py-2 border-b-[3px] border-ink flex items-center gap-2">
        <button onClick={onBack} className="t-label">← BACK</button>
        <span className="t-h3">{otherId}</span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {(data?.messages ?? []).map(m => (
          <div key={m.id} className={`max-w-[80%] ${m.fromUserId === userId ? 'ml-auto bg-primary-fill' : 'bg-surface-2'} border-2 border-ink px-3 py-2 t-body`}>
            {m.body}
          </div>
        ))}
      </div>
      <div className="p-3 flex gap-2 border-t-[3px] border-ink">
        <input value={body} onChange={e => setBody(e.target.value)} className="block-flat flex-1 px-3 py-2 t-body" placeholder="say hi…" />
        <Button variant="primary-fill" onClick={send}>SEND</Button>
      </div>
    </div>
  );
}
