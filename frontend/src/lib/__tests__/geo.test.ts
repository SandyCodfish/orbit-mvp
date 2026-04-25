import { haversineMeters, bearingDegrees, latLngToVoxelXY } from '../geo';

test('haversine 0 for same point', () => {
  expect(haversineMeters(0,0,0,0)).toBe(0);
});

test('bearing east is ~90°', () => {
  expect(Math.round(bearingDegrees(0,0,0,1))).toBe(90);
});

test('latLngToVoxelXY centers self at 50/50', () => {
  const xy = latLngToVoxelXY({ latitude:0, longitude:0 }, { latitude:0, longitude:0 }, 80);
  expect(xy.left).toBe(50);
  expect(xy.top).toBe(50);
});

test('latLngToVoxelXY puts target ~80m east near 75% left', () => {
  const me = { latitude: 0, longitude: 0 };
  const them = { latitude: 0, longitude: 80 / 111_111 };
  const xy = latLngToVoxelXY(me, them, 80);
  expect(xy.left).toBeGreaterThan(80);
  expect(Math.abs(xy.top - 50)).toBeLessThan(2);
});
