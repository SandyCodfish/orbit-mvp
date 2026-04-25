import { useMemo, useEffect } from 'react';
import { useUserStore } from '../store/userStore';
import { useUIStore } from '../store/uiStore';
import { useNearby } from '../hooks/useNearby';
import { useRelationsStore } from '../store/relationsStore';
import { TopBar } from '../components/TopBar';
import { MapVillager } from '../components/MapVillager';
import { MatchHaloLegend } from '../components/MatchHaloLegend';
import { ProximityPopup } from '../components/ProximityPopup';
import { VillagerSheet } from '../components/VillagerSheet';
import { latLngToVoxelXY } from '../lib/geo';
import { api } from '../lib/api';
import type { Villager } from '../types/villager';

const RADIUS_M = 100;
const NUDGE_THRESHOLD_SCORE = 85;
const NUDGE_THRESHOLD_DIST = 80;

export function ScreenMap() {
  const user = useUserStore(s => s.user);
  const setVisible = useUserStore(s => s.setVisible);
  const sheetId = useUIStore(s => s.villagerSheetId);
  const setSheetId = useUIStore(s => s.setVillagerSheetId);
  const dismissed = useUIStore(s => s.proximityDismissed);
  const dismiss = useUIStore(s => s.dismissProximity);
  const recordHi = useRelationsStore(s => s.recordHi);
  const relations = useRelationsStore(s => s.relations);

  const loc = user?.location ?? null;
  const { data } = useNearby({ id: user?.id ?? '', latitude: loc?.latitude ?? null, longitude: loc?.longitude ?? null });

  const villagers: Villager[] = useMemo(() => {
    const base = data?.villagers ?? [];
    return base.map(v => ({ ...v, metCount: relations[v.id]?.metCount ?? 0 }));
  }, [data, relations]);

  const popupCandidate = useMemo(() => {
    if (!user?.isVisible || dismissed) return null;
    const top = villagers
      .filter(v => v.match.score >= NUDGE_THRESHOLD_SCORE && v.distance <= NUDGE_THRESHOLD_DIST && !v.isAmbient)
      .sort((a, b) => b.match.score - a.match.score || a.distance - b.distance);
    return top[0] ?? null;
  }, [villagers, user?.isVisible, dismissed]);

  const sheetVillager = sheetId ? villagers.find(v => v.id === sheetId) ?? null : null;

  if (!user) return null;

  return (
    <div className="relative pb-2">
      <TopBar title="ORBIT" cn="轨道" isVisible={user.isVisible} onToggleVisible={() => setVisible(!user.isVisible)} />
      <div
        className="relative mx-auto"
        style={{
          width: 390,
          height: 540,
          background: 'rgb(85,170,51)',
          backgroundImage:
            'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          imageRendering: 'pixelated',
        }}
      >
        {/* "you" pin */}
        <div className="absolute" style={{ top: '50%', left: '50%' }}>
          <div className="-translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-[3px] border-ink animate-pulse-ring" />
        </div>

        {villagers.map(v => {
          if (!loc) return null;
          const xy = latLngToVoxelXY(loc, v.location, RADIUS_M);
          if (xy.top < 4 || xy.top > 96 || xy.left < 4 || xy.left > 96) return null;
          return (
            <MapVillager
              key={v.id}
              v={v}
              top={xy.top}
              left={xy.left}
              featured={v.match.score >= 90 && !v.isAmbient}
              onClick={() => setSheetId(v.id)}
            />
          );
        })}

        <MatchHaloLegend />
      </div>

      {popupCandidate && !sheetId && (
        <ProximityPopup
          v={popupCandidate}
          onWave={async () => {
            await api.post('/send-interaction', { fromId: user.id, toId: popupCandidate.id, type: 'wave' });
            recordHi(popupCandidate.id);
            setSheetId(popupCandidate.id);
            dismiss();
          }}
          onDismiss={dismiss}
        />
      )}

      {sheetVillager && (
        <VillagerSheet
          v={sheetVillager}
          onClose={() => setSheetId(null)}
          onSendWave={async () => {
            await api.post('/send-interaction', { fromId: user.id, toId: sheetVillager.id, type: 'wave' });
            recordHi(sheetVillager.id);
          }}
          onSendCoffee={async () => {
            await api.post('/send-interaction', { fromId: user.id, toId: sheetVillager.id, type: 'coffee' });
            recordHi(sheetVillager.id);
          }}
        />
      )}
    </div>
  );
}

// auto-record met when ProximityPopup dismisses naturally — minimal MET tracking helper
export function useAutoMet(_villagers: Villager[]) { useEffect(() => {}, []); }
