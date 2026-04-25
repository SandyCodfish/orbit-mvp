import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readdirSync, existsSync } from 'node:fs';
import { readJSON } from '../lib/store';
import { isVisible } from '../lib/visible';
import { haversineMeters } from '../lib/geo';
import { computeFallbackScore } from '../lib/score';
import { readPairCache } from '../lib/pairCache';
import type { User, DistilledProfile } from '../types/user';
import type { Villager } from '../types/villager';

const Body = z.object({
  id: z.string().min(1),
  latitude: z.number(), longitude: z.number(),
});

const RADIUS_M = 100;
const AMBIENT_RING_MIN_M = 25;
const AMBIENT_RING_MAX_M = 90;

export function nearbyRouter(dataDir: string) {
  const r = Router();
  const usersPath = join(dataDir, 'users.json');
  const ambientDir = join(dataDir, 'ambient');

  r.post('/nearby', (req, res) => {
    const parsed = Body.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const { id, latitude, longitude } = parsed.data;
    const now = Date.now();
    const users = readJSON<Record<string, User>>(usersPath, {});
    const me = users[id];
    if (!me) return res.status(404).json({ error: 'unknown user' });

    const villagers: Villager[] = [];

    for (const [otherId, u] of Object.entries(users)) {
      if (otherId === id) continue;
      if (!u.location) continue;
      if (!isVisible(u, now) || !u.isVisible) continue;
      const dist = haversineMeters(latitude, longitude, u.location.latitude, u.location.longitude);
      if (dist > RADIUS_M) continue;
      const cached = readPairCache(dataDir, me.id, u.id);
      const score = cached ?? computeFallbackScore({
        interestsA: me.distilled.interests.map(x=>x.tag),
        interestsB: u.distilled.interests.map(x=>x.tag),
        mbtiA: me.onboarding.mbti, mbtiB: u.onboarding.mbti,
        lookingForA: me.onboarding.lookingFor, lookingForB: u.onboarding.lookingFor,
        archetypesA: me.distilled.lookingForSignals, archetypesB: u.distilled.lookingForSignals,
        distanceMeters: dist,
      });
      villagers.push(toVillager(otherId, u.distilled, u.onboarding.mbti, u.location, dist, score, false, u.isDemoer));
    }

    if (existsSync(ambientDir)) {
      let i = 0;
      for (const file of readdirSync(ambientDir).filter(f => f.endsWith('.distilled.json'))) {
        const distilled = readJSON<DistilledProfile | null>(join(ambientDir, file), null);
        if (!distilled) continue;
        const ringStep = (i % 8) * (Math.PI / 4);
        const r0 = AMBIENT_RING_MIN_M + ((i * 17) % (AMBIENT_RING_MAX_M - AMBIENT_RING_MIN_M));
        const dLat = (r0 / 111_111) * Math.cos(ringStep);
        const dLon = (r0 / (111_111 * Math.cos(latitude * Math.PI/180))) * Math.sin(ringStep);
        const lat = latitude + dLat, lon = longitude + dLon;
        const dist = haversineMeters(latitude, longitude, lat, lon);
        const fakeMbti = (['INFP','ENFJ','INTJ','ENFP','ISTP','ESFJ','INFJ','ENTP'] as const)[i % 8];
        const score = computeFallbackScore({
          interestsA: me.distilled.interests.map(x=>x.tag),
          interestsB: distilled.interests.map(x=>x.tag),
          mbtiA: me.onboarding.mbti, mbtiB: fakeMbti,
          lookingForA: me.onboarding.lookingFor, lookingForB: '',
          archetypesA: me.distilled.lookingForSignals, archetypesB: distilled.lookingForSignals,
          distanceMeters: dist,
        });
        villagers.push(toVillager(`ambient:${file}`, distilled, fakeMbti, { latitude:lat, longitude:lon }, dist, score, true, false));
        i++;
      }
    }

    villagers.sort((a, b) => b.match.score - a.match.score);
    res.json({ villagers });
  });

  return r;
}

function toVillager(id:string, d:DistilledProfile, mbti:any, loc:{latitude:number;longitude:number}, dist:number, match:any, isAmbient:boolean, isDemoer:boolean): Villager {
  return {
    id, displayName: d.displayName, mbti,
    ageRange: '20s', interestTags: d.interests.slice(0,5).map(x=>x.tag),
    vibe: d.vibe, lookingForSignals: d.lookingForSignals,
    isAmbient, isDemoer, location: loc, distance: dist, bearing: 0,
    match, metCount: 0, voxelPattern: pickVoxelPattern(id),
  };
}
// Mirrors frontend/src/data/voxelPatterns.ts pickVoxelPattern — kept duplicated since backend cannot import frontend.
function pickVoxelPattern(seed: string): string {
  const keys = ['mira','kenji','zoe','you','nadia','rio','lex'];
  let h = 0; for (const c of seed) h = (h*31 + c.charCodeAt(0)) | 0;
  return keys[Math.abs(h) % keys.length];
}
