const R = 6_371_000;
const toRad = (x: number) => (x * Math.PI) / 180;
const toDeg = (x: number) => (x * 180) / Math.PI;

export function haversineMeters(lat1:number, lon1:number, lat2:number, lon2:number): number {
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

export function bearingDegrees(lat1:number, lon1:number, lat2:number, lon2:number): number {
  const φ1 = toRad(lat1), φ2 = toRad(lat2);
  const Δλ = toRad(lon2 - lon1);
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const θ = Math.atan2(y, x);
  return (toDeg(θ) + 360) % 360;
}

// Project a target onto a 0..100 percentage grid centered on `me`, with `radiusMeters` reaching ~45% from center.
export function latLngToVoxelXY(
  me: { latitude:number; longitude:number },
  them: { latitude:number; longitude:number },
  radiusMeters: number
): { top: number; left: number } {
  if (me.latitude === them.latitude && me.longitude === them.longitude) return { top: 50, left: 50 };
  const dist = haversineMeters(me.latitude, me.longitude, them.latitude, them.longitude);
  const bearing = bearingDegrees(me.latitude, me.longitude, them.latitude, them.longitude);
  const r = Math.min(45, (dist / radiusMeters) * 45); // cap to map edge
  const θ = toRad(bearing);
  const dx = r * Math.sin(θ);   // east-positive
  const dy = -r * Math.cos(θ);  // north-up so subtract
  return { left: 50 + dx, top: 50 + dy };
}
