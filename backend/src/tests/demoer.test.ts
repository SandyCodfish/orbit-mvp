import { mkdtempSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { findDemoer, slugifyName } from '../lib/demoer';

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'orbit-demoer-'));
  mkdirSync(join(dir, 'demoers'));
  writeFileSync(join(dir, 'demoers', 'alex.distilled.json'), JSON.stringify({
    source: 'rednote', sourceUserId: 'x', displayName: 'Alex', bioSummary: 'b', interests: [],
    vibe: 'v', lookingForSignals: ['founder'], locationAnchors: [], languageRegister: 'en', distilledAt: ''
  }));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

test('slugifyName lowercases and strips spaces', () => {
  expect(slugifyName('Alex Smith')).toBe('alex-smith');
  expect(slugifyName('  Bob ')).toBe('bob');
});

test('findDemoer matches by slug', () => {
  const p = findDemoer(dir, { name: 'Alex', override: undefined });
  expect(p?.displayName).toBe('Alex');
});

test('findDemoer override takes precedence', () => {
  const p = findDemoer(dir, { name: 'NotAlex', override: 'alex' });
  expect(p?.displayName).toBe('Alex');
});

test('findDemoer returns null when no match', () => {
  expect(findDemoer(dir, { name: 'Zelda', override: undefined })).toBeNull();
});
