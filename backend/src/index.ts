import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readJSON, writeJSON } from './lib/store';
import { isVisible } from './lib/visible';
import { seedDemo } from './lib/seedDemo';
import { profileRouter } from './routes/profile';
import { locationRouter } from './routes/location';
import { nearbyRouter } from './routes/nearby';
import { interactionsRouter } from './routes/interactions';
import { matchesRouter } from './routes/matches';
import { questsRouter } from './routes/quests';
import { threadsRouter } from './routes/threads';
import { monitorRouter } from './routes/monitor';
import { devScoreRouter } from './routes/devScore';
import type { User } from './types/user';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR
  ? resolve(process.env.DATA_DIR)
  : resolve(__dirname, '..', 'data');

const app = express();
app.use(express.json({ limit: '256kb' }));
app.use(express.text({ type: 'text/plain', limit: '8kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', profileRouter(DATA_DIR));
app.use('/api', locationRouter(DATA_DIR));
app.use('/api', nearbyRouter(DATA_DIR));
app.use('/api', interactionsRouter(DATA_DIR));
app.use('/api', matchesRouter(DATA_DIR));
app.use('/api', questsRouter(DATA_DIR));
app.use('/api', threadsRouter(DATA_DIR));
app.use(monitorRouter(DATA_DIR));

// Cleanup loop: every 15s, hard-remove users whose closing window expired
setInterval(() => {
  const path = `${DATA_DIR}/users.json`;
  const users = readJSON<Record<string, User>>(path, {});
  const now = Date.now();
  let changed = false;
  for (const [id, u] of Object.entries(users)) {
    if (!isVisible(u, now) && !u.isActive) {
      delete users[id];
      changed = true;
    }
  }
  if (changed) writeJSON(path, users);
}, 15_000);

seedDemo(DATA_DIR);

if (process.env.NODE_ENV !== 'production') {
  const scriptsDir = resolve(__dirname, '..', '..', 'scripts');
  app.use('/api', devScoreRouter(DATA_DIR, scriptsDir));
}

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`[orbit-backend] listening on :${port} | data=${DATA_DIR}`));
