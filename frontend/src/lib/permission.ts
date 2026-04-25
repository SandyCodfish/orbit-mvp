export type GeoPermissionState = 'granted' | 'denied' | 'prompt' | 'unknown';

export async function probeGeoPermission(): Promise<GeoPermissionState> {
  if (!('permissions' in navigator)) return 'unknown';
  try {
    const status = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
    return status.state as GeoPermissionState;
  } catch {
    return 'unknown';
  }
}

export function getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
  return new Promise((resolve, reject) => {
    const tryWith = (highAccuracy: boolean, timeoutMs: number) => {
      navigator.geolocation.getCurrentPosition(
        pos => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        err => {
          if (!highAccuracy && err.code === err.POSITION_UNAVAILABLE) tryWith(true, 20_000);
          else reject(err);
        },
        { enableHighAccuracy: highAccuracy, timeout: timeoutMs, maximumAge: 0 }
      );
    };
    tryWith(false, 15_000);
  });
}
