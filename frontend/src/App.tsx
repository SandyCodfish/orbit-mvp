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
import { demoLocationForSlot, isDemoModeForced } from './lib/demoLocation';
import type { OnboardingData, User } from './types/user';

export default function App() {
  const slot = useUserStore(s => s.slot);
  const user = useUserStore(s => s.user);
  const setUser = useUserStore(s => s.setUser);
  const tab = useUIStore(s => s.tab);
  const setTab = useUIStore(s => s.setTab);
  const [locInfo, setLocInfo] = useState<{ kind: 'real' | 'demo'; reason?: string } | null>(null);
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

    const startWithLocation = async (loc: { latitude: number; longitude: number }, kind: 'real' | 'demo', reason?: string) => {
      if (cancelled) return;
      setLocInfo({ kind, reason });
      try {
        await api.post('/update-location', { id: user.id, latitude: loc.latitude, longitude: loc.longitude });
      } catch (e) {
        console.warn('[update-location]', e);
      }
      heartbeatRef.current?.stop();
      heartbeatRef.current = startHeartbeat({
        userId: user.id,
        initialLocation: loc,
        onError: (e) => console.warn('[heartbeat]', e),
      });
    };

    (async () => {
      // Forced demo mode — skip geolocation prompt entirely.
      if (isDemoModeForced()) {
        await startWithLocation(demoLocationForSlot(user.slot), 'demo', 'forced via ?demo=1');
        return;
      }
      const state = await probeGeoPermission();
      if (state === 'denied') {
        await startWithLocation(demoLocationForSlot(user.slot), 'demo', 'location permission denied');
        return;
      }
      try {
        const loc = await getCurrentLocation();
        await startWithLocation(loc, 'real');
      } catch (e) {
        await startWithLocation(demoLocationForSlot(user.slot), 'demo', `geolocation unavailable (${(e as Error).message})`);
      }
    })();

    return () => { cancelled = true; heartbeatRef.current?.stop(); };
  }, [user?.id]);

  if (!user) return <ScreenOnboarding onDone={submitOnboarding} />;

  return (
    <div className="min-h-screen pb-[88px] mx-auto" style={{ width: 390 }}>
      <StatusBar />
      {locInfo?.kind === 'demo' && (
        <div className="bg-accent text-ink px-4 py-1.5 t-label flex items-center justify-between">
          <span>📍 DEMO LOCATION · SANLITUN</span>
          <span className="t-body-sm normal-case opacity-70">{locInfo.reason}</span>
        </div>
      )}
      {tab === 'map'      && <ScreenMap />}
      {tab === 'discover' && <ScreenDiscover />}
      {tab === 'messages' && <ScreenMessages />}
      {tab === 'you'      && <ScreenYou />}
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
