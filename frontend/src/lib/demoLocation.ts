// Demo-location fallback. When real geolocation is denied, unavailable, or the
// `?demo=1` URL flag is set, the app uses a deterministic small offset around
// Sanlitun (Beijing) per slot. Two slots end up within ~30–80m of each other —
// close enough to fire ProximityPopup, far enough apart to render distinctly.

const DEMO_CENTER = { latitude: 39.9374, longitude: 116.4536 }; // Metal Hands Coffee, Sanlitun

export function isDemoModeForced(search: string = window.location.search): boolean {
  const sp = new URLSearchParams(search);
  return sp.get('demo') === '1' || sp.get('demo') === 'true';
}

export function demoLocationForSlot(slot: string): { latitude: number; longitude: number } {
  // Hash the slot to a stable angle (0..2π) and small radius (15..55m)
  let h = 0;
  for (const c of slot) h = (h * 31 + c.charCodeAt(0)) | 0;
  const angle = ((Math.abs(h) % 360) * Math.PI) / 180;
  const radius = 15 + (Math.abs(h >> 8) % 40);
  const dLat = (radius / 111_111) * Math.cos(angle);
  const dLon = (radius / (111_111 * Math.cos((DEMO_CENTER.latitude * Math.PI) / 180))) * Math.sin(angle);
  return {
    latitude: DEMO_CENTER.latitude + dLat,
    longitude: DEMO_CENTER.longitude + dLon,
  };
}
