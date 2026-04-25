import { useState } from 'react';
import { useUserStore } from '../store/userStore';
import { TopBar } from '../components/TopBar';
import { HeroCard } from './you/HeroCard';
import { TabProfile } from './you/TabProfile';
import { TabEncounters } from './you/TabEncounters';
import { TabCrafting } from './you/TabCrafting';
import { TabStats } from './you/TabStats';

const TABS = [
  { id: 'profile', label: 'Profile', cn: '资料' },
  { id: 'encounters', label: 'Encounters', cn: '遇见' },
  { id: 'crafting', label: 'Crafting', cn: '锻造' },
  { id: 'stats', label: 'Stats', cn: '数据' },
] as const;
type SubTab = typeof TABS[number]['id'];

export function ScreenYou() {
  const user = useUserStore(s => s.user);
  const setVisible = useUserStore(s => s.setVisible);
  const [tab, setTab] = useState<SubTab>('profile');
  if (!user) return null;
  return (
    <>
      <TopBar title="YOU" cn="你" isVisible={user.isVisible} onToggleVisible={() => setVisible(!user.isVisible)} />
      <HeroCard user={user} level={4} xp={120} xpToNext={250} />
      <div className="mx-4 mt-3 grid grid-cols-4 gap-1">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`t-label py-2 border-[3px] border-ink ${tab === t.id ? 'bg-primary-fill' : 'bg-surface'}`}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'profile' && <TabProfile user={user} />}
      {tab === 'encounters' && <TabEncounters />}
      {tab === 'crafting' && <TabCrafting />}
      {tab === 'stats' && <TabStats />}
    </>
  );
}
