import { useEffect, useRef, useState } from 'react';
import { useUserStore } from './store/userStore';
import { useUIStore } from './store/uiStore';
import { ScreenOnboarding } from './screens/ScreenOnboarding';
import { ScreenMap } from './screens/ScreenMap';
import { ScreenDiscover } from './screens/ScreenDiscover';
import { ScreenMessages } from './screens/ScreenMessages';
import { ScreenYou } from './screens/ScreenYou';
import { BottomNav } from './components/BottomNav';
import { StatusBar } from './components/StatusBar';
import { startHeartbeat, type HeartbeatHandle } from './lib/heartbeat';
import { getCurrentLocation, probeGeoPermission } from './lib/permission';
import { api } from './lib/api';
import { getDemoerOverride } from './lib/slot';
import type { OnboardingData, User } from './types/user';

export default function App() {
  const slot = useUserStore(s => s.slot);
  const user = useUserStore(s => s.user);
  const setUser = useUserStore(s => s.setUser);
  const tab = useUIStore(s => s.tab);
  const setTab = useUIStore(s => s.setTab);
  const [permErr, setPermErr] = useState<string | null>(null);
  const heartbeatRef = useRef<HeartbeatHandle | null>(null);

  const submitOnboarding = async (data: OnboardingData) => {
    const { user } = await api.post<{ slot: string; onboarding: OnboardingData; demoerOverride?: string }, { user: User }>(
      '/profile',
      { slot, onboarding: data, demoerOverride: getDemoerOverride() }
    );
    setUser(user);
  };

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      const state = await probeGeoPermission();
      if (state === 'denied') { setPermErr('Location denied — enable in OS settings.'); return; }
      try {
        const loc = await getCurrentLocation();
        if (cancelled) return;
        await api.post('/update-location', { id: user.id, latitude: loc.latitude, longitude: loc.longitude });
        heartbeatRef.current?.stop();
        heartbeatRef.current = startHeartbeat({
          userId: user.id,
          initialLocation: loc,
          onError: (e) => console.warn('[heartbeat]', e),
        });
      } catch (e) {
        setPermErr(`Could not get location: ${(e as Error).message}`);
      }
    })();
    return () => { cancelled = true; heartbeatRef.current?.stop(); };
  }, [user?.id]);

  if (!user) return <ScreenOnboarding onDone={submitOnboarding} />;

  return (
    <div className="min-h-screen pb-[88px] mx-auto" style={{ width: 390 }}>
      <StatusBar />
      {permErr && <div className="bg-danger text-surface px-4 py-2 t-label">{permErr}</div>}
      {tab === 'map'      && <ScreenMap />}
      {tab === 'discover' && <ScreenDiscover />}
      {tab === 'messages' && <ScreenMessages />}
      {tab === 'you'      && <ScreenYou />}
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
