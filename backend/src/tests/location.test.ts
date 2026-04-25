import express from 'express';
import request from 'supertest';
import { locationRouter } from '../routes/location';
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

let dataDir: string;
beforeEach(() => {
  dataDir = mkdtempSync(join(tmpdir(), 'orbit-loc-'));
  writeFileSync(join(dataDir, 'users.json'), JSON.stringify({
    A: { id:'A', slot:'A', onboarding:{}, distilled:{}, isDemoer:false, location:null, lastSeenAt:0, isActive:false, closingAt:null, isVisible:true },
  }));
});
afterEach(() => rmSync(dataDir, { recursive: true, force: true }));

const makeApp = () => { const a = express(); a.use(express.json()); a.use(express.text({ type: 'text/plain' })); a.use('/api', locationRouter(dataDir)); return a; };

test('update-location stores lat/lng + activates', async () => {
  const r = await request(makeApp()).post('/api/update-location').send({ id:'A', latitude:39.9, longitude:116.4 });
  expect(r.status).toBe(200);
  const data = JSON.parse(readFileSync(join(dataDir,'users.json'),'utf8'));
  expect(data.A.location).toEqual({ latitude:39.9, longitude:116.4 });
  expect(data.A.isActive).toBe(true);
});

test('mark-closing accepts text/plain (sendBeacon)', async () => {
  const r = await request(makeApp()).post('/api/mark-closing').set('Content-Type','text/plain').send(JSON.stringify({ id:'A' }));
  expect(r.status).toBe(200);
  const data = JSON.parse(readFileSync(join(dataDir,'users.json'),'utf8'));
  expect(data.A.isActive).toBe(false);
  expect(data.A.closingAt).toBeGreaterThan(0);
});
