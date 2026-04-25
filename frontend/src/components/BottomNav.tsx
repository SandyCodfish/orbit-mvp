import { Compass, Map, MessageSquare, User as UserIcon } from 'lucide-react';

export type TabId = 'map' | 'discover' | 'messages' | 'you';

const TABS: { id: TabId; label: string; cn: string; Icon: typeof Map }[] = [
  { id: 'map', label: 'Orbit', cn: '轨道', Icon: Compass },
  { id: 'discover', label: 'Discover', cn: '探索', Icon: Map },
  { id: 'messages', label: 'Messages', cn: '消息', Icon: MessageSquare },
  { id: 'you', label: 'You', cn: '你', Icon: UserIcon },
];

export function BottomNav({ active, onChange }: { active: TabId; onChange: (id: TabId) => void }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[390px] border-t-[3px] border-ink bg-surface flex">
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          aria-label={label}
          className={`flex-1 py-3 flex flex-col items-center gap-1 ${active === id ? 'bg-primary-fill' : ''}`}
        >
          <Icon size={18} strokeWidth={2.5} />
          <span className="t-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
