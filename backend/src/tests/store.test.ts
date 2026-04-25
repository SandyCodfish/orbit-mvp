import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { readJSON, writeJSON } from '../lib/store';

let dir: string;
beforeEach(() => { dir = mkdtempSync(join(tmpdir(), 'orbit-store-')); });
afterEach(() => { rmSync(dir, { recursive: true, force: true }); });

test('reads default when file missing', () => {
  expect(readJSON(join(dir, 'x.json'), { count: 0 })).toEqual({ count: 0 });
});

test('round-trips through writeJSON', () => {
  const p = join(dir, 'y.json');
  writeJSON(p, { hi: 1 });
  expect(readJSON(p, {})).toEqual({ hi: 1 });
});
