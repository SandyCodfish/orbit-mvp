import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { writeJSON } from './store';
import type { Quest } from '../types/quest';

export function seedDemo(dataDir: string): void {
  const questsPath = join(dataDir, 'quests.json');
  if (existsSync(questsPath)) return; // don't overwrite existing
  const now = Date.now();
  const seedQuests: Quest[] = [
    { id: 'q_demo_1', hostId: 'ambient:mira', hostDisplayName: 'Mira', slot: 'COFFEE', title: 'Coffee at Metal Hands',  cn: '咖啡', location: 'Metal Hands', latitude: 39.9374, longitude: 116.4536, startsAt: now + 30 * 60_000,    seats: 2, filled: 0, rewardXp: 80,  requests: [], createdAt: now },
    { id: 'q_demo_2', hostId: 'ambient:kenji', hostDisplayName: 'Kenji', slot: 'CLIMB',  title: 'Bouldering after work', cn: '攀岩', location: 'Pekarock',    latitude: 39.938,  longitude: 116.452,  startsAt: now + 3 * 3600_000,  seats: 4, filled: 1, rewardXp: 120, requests: [], createdAt: now },
    { id: 'q_demo_3', hostId: 'ambient:zoe',   hostDisplayName: 'Zoe',   slot: 'STUDY',  title: 'Quiet read · 阅读',     cn: '阅读', location: 'The Bookworm', latitude: 39.937,  longitude: 116.4525, startsAt: now + 6 * 3600_000,  seats: 3, filled: 0, rewardXp: 50,  requests: [], createdAt: now },
  ];
  writeJSON(questsPath, seedQuests);
}
