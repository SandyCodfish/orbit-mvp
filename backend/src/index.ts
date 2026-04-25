import express from 'express';

const app = express();
app.use(express.json({ limit: '256kb' }));
app.use(express.text({ type: 'text/plain', limit: '8kb' })); // for sendBeacon

app.get('/api/health', (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => console.log(`[orbit-backend] listening on :${port}`));
