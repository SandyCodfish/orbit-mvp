import express from 'express';
import request from 'supertest';
import { profileRouter } from '../routes/profile';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

let dataDir: string;
beforeEach(() => {
  dataDir = mkdtempSync(join(tmpdir(), 'orbit-prof-'));
  mkdirSync(join(dataDir, 'demoers'));
  writeFileSync(join(dataDir, 'demoers', 'alex.distilled.json'), JSON.stringify({
    source: 'rednote', sourceUserId: 'x', displayName: 'Alex', bioSummary: 'b',
    interests: [{ tag: 'coffee', evidence: '12 posts', weight: 0.9 }],
    vibe: 'v', lookingForSignals: ['founder'], locationAnchors: [], languageRegister: 'en',
    distilledAt: new Date().toISOString(),
  }));
});
afterEach(() => rmSync(dataDir, { recursive: true, force: true }));

const makeApp = () => {
  const a = express(); a.use(express.json()); a.use('/api', profileRouter(dataDir)); return a;
};

const ONBOARD = {
  name: 'Alex', age: 22, mbti: 'INFP', hobbies: ['specialty-coffee','reading'],
  job: 'founder', university: 'Tsinghua', lookingFor: 'a cofounder',
};

test('attaches demoer profile when slug matches', async () => {
  const r = await request(makeApp()).post('/api/profile').send({ slot: 'A', onboarding: ONBOARD });
  expect(r.status).toBe(200);
  expect(r.body.user.isDemoer).toBe(true);
  expect(r.body.user.distilled.lookingForSignals).toContain('founder');
});

test('synthesizes distilled when no demoer match', async () => {
  const r = await request(makeApp()).post('/api/profile').send({ slot: 'B', onboarding: { ...ONBOARD, name: 'Zelda' } });
  expect(r.status).toBe(200);
  expect(r.body.user.isDemoer).toBe(false);
  expect(r.body.user.distilled.source).toBe('synthesized_onboarding');
});
