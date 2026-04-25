import { api } from './api';
import { getCurrentLocation } from './permission';

const HEARTBEAT_MS = 5_000;
const GPS_REFRESH_MS = 120_000;

export interface HeartbeatHandle { stop: () => void; }

export function startHeartbeat(opts: {
  userId: string;
  initialLocation: { latitude: number; longitude: number };
  onError?: (e: unknown) => void;
}): HeartbeatHandle {
  let cur = opts.initialLocation;
  let stopped = false;
  let lastGps = Date.now();
  let busy = false;

  const tick = async () => {
    if (stopped || busy) return;
    busy = true;
    try {
      if (Date.now() - lastGps > GPS_REFRESH_MS) {
        try { cur = await getCurrentLocation(); lastGps = Date.now(); } catch (e) { opts.onError?.(e); }
      }
      await api.post('/update-location', { id: opts.userId, latitude: cur.latitude, longitude: cur.longitude });
    } catch (e) { opts.onError?.(e); }
    finally { busy = false; }
  };

  const interval = window.setInterval(tick, HEARTBEAT_MS);
  void tick();

  const onUnload = () => { api.beacon('/mark-closing', { id: opts.userId }); };
  window.addEventListener('beforeunload', onUnload);
  window.addEventListener('pagehide', onUnload);

  return {
    stop: () => {
      stopped = true;
      clearInterval(interval);
      window.removeEventListener('beforeunload', onUnload);
      window.removeEventListener('pagehide', onUnload);
    },
  };
}
