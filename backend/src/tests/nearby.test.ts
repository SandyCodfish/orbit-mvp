import express from 'express';
import request from 'supertest';
import { nearbyRouter } from '../routes/nearby';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

let dataDir: string;
beforeEach(() => {
  dataDir = mkdtempSync(join(tmpdir(), 'orbit-near-'));
  mkdirSync(join(dataDir, 'ambient'));
  // user "me" at Sanlitun, "you-friend" 50m away — both demoer
  writeFileSync(join(dataDir, 'users.json'), JSON.stringify({
    me: makeUser('me','INFP','Alex',['coffee','climbing'],'a cofounder',{ latitude:39.937, longitude:116.453 }, true, ['founder']),
    fr: makeUser('fr','ENFJ','Bob',['coffee','climbing'],'a cofounder',{ latitude:39.9374, longitude:116.4534 }, true, ['founder']),
  }));
  writeFileSync(join(dataDir,'ambient','villager-mira.distilled.json'), JSON.stringify(distilled('Mira', ['founder','specialty-coffee-nerd'], ['coffee','reading'])));
});
afterEach(() => rmSync(dataDir, { recursive: true, force: true }));

function makeUser(id:string, mbti:string, name:string, hobbies:string[], lookingFor:string, location:any, isDemoer:boolean, signals:string[]) {
  return {
    id, slot:id, isDemoer,
    onboarding: { name, age: 25, mbti, hobbies, job: '', university: '', lookingFor },
    distilled: distilled(name, signals, hobbies),
    location, lastSeenAt: Date.now(), isActive: true, closingAt: null, isVisible: true,
  };
}
function distilled(name:string, signals:string[], hobbies:string[]) {
  return {
    source:'rednote', sourceUserId:'x', displayName:name, bioSummary:'b',
    interests: hobbies.map(t=>({tag:t, evidence:'x', weight:0.7})),
    vibe:'v', lookingForSignals:signals, locationAnchors:[], languageRegister:'en', distilledAt:new Date().toISOString()
  };
}

const makeApp = () => { const a = express(); a.use(express.json()); a.use('/api', nearbyRouter(dataDir)); return a; };

test('returns nearby live demoer + ambient with scores', async () => {
  const r = await request(makeApp()).post('/api/nearby').send({ id:'me', latitude:39.937, longitude:116.453 });
  expect(r.status).toBe(200);
  const ids = r.body.villagers.map((v:any)=>v.id);
  expect(ids).toContain('fr');
  expect(ids.some((i:string)=>i.startsWith('ambient:'))).toBe(true);
  const friend = r.body.villagers.find((v:any)=>v.id==='fr');
  expect(friend.match.score).toBeGreaterThan(60);
  expect(friend.distance).toBeLessThan(80);
});
