import { useState } from 'react';
import { useUserStore } from '../store/userStore';
import { useThreads } from '../hooks/useThreads';
import { useReceived } from '../hooks/useReceived';
import { TopBar } from '../components/TopBar';
import { SystemEventCard } from '../components/SystemEventCard';
import { ThreadDetail } from './messages/ThreadDetail';

export function ScreenMessages() {
  const user = useUserStore(s => s.user);
  const setVisible = useUserStore(s => s.setVisible);
  const { data: threads } = useThreads(user?.id ?? '');
  const { data: received } = useReceived(user?.id ?? '');
  const [openOtherId, setOpenOtherId] = useState<string | null>(null);

  if (!user) return null;
  if (openOtherId) return <ThreadDetail userId={user.id} otherId={openOtherId} onBack={() => setOpenOtherId(null)} />;

  // synthesize system cards from received interactions for the demo (without inserting into backend)
  const recent = received?.received ?? [];

  return (
    <>
      <TopBar title="MESSAGES" cn="消息" isVisible={user.isVisible} onToggleVisible={() => setVisible(!user.isVisible)} />
      <h3 className="t-label mt-3 mx-4">SYSTEM · 系统</h3>
      {recent.length === 0 && <div className="px-4 py-2 t-body text-ink/60">Nothing yet — when someone waves you'll see it here.</div>}
      {recent.slice(0, 6).map(r => (
        <SystemEventCard key={r.id} m={{ id: r.id, threadId: 'system', fromUserId: 'system', body: `${r.fromDisplayName} sent you a ${r.type}.`, systemKind: 'NUDGE_RECEIVED', sentAt: r.sentAt }} />
      ))}
      <h3 className="t-label mt-4 mx-4">THREADS · 对话</h3>
      {(threads?.threads ?? []).filter(t => !t.isSystem).length === 0 && (
        <div className="px-4 py-2 t-body text-ink/60">No conversations yet. Wave hello to start one.</div>
      )}
      {(threads?.threads ?? []).filter(t => !t.isSystem).map(t => {
        const otherId = t.participantIds.find(p => p !== user.id) ?? '';
        return (
          <button key={t.id} onClick={() => setOpenOtherId(otherId)} className="block w-[calc(100%-2rem)] mx-4 my-1 p-3 text-left">
            <div className="flex justify-between"><span className="t-h3">{otherId}</span><span className="t-label">{t.unreadCountByUser[user.id] ?? 0} new</span></div>
            <p className="t-body-sm text-ink/70 truncate">{t.lastMessage?.body ?? '...'}</p>
          </button>
        );
      })}
    </>
  );
}
