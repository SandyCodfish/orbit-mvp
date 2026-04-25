# Orbit MVP — Hackathon Demo

A proximity-based social "nudger" for the hackathon. Two demoers walk near each other; their phones light up with a personalized match score and rationale derived from real Xiaohongshu activity, distilled by Claude.

## What you need

- Node 20+, npm
- An `.env` with `ANTHROPIC_API_KEY=…`
- One Xiaohongshu profile per demoer, scraped via the Hail-Mary scraper at `~/Desktop/project-hail-mary/.worktrees/exp-self-graph-seed/scrape_rednote.py`. Output should be a JSON file shaped like `data/rednote_users.jsonl` lines.
- `cloudflared` installed locally (for phone-on-stage demo)

## One-time setup (≈ 8 min)

```bash
cd ~/Desktop/orbit-mvp
cp .env.example .env  # paste ANTHROPIC_API_KEY
(cd frontend && npm install)
(cd backend  && npm install)
(cd scripts  && npm install)
```

## Pre-demo pipeline (≈ 5 min)

1. **Distill yourself**: extract your scraped Rednote profile JSON into `scripts/_inputs/alex.raw.json`, then:
   ```bash
   npm run distill -- --in scripts/_inputs/alex.raw.json --out backend/data/demoers/alex.distilled.json
   ```
2. **Distill your teammate** (whenever their scrape lands):
   ```bash
   npm run distill -- --in scripts/_inputs/teammate.raw.json --out backend/data/demoers/teammate.distilled.json
   ```
3. **Seed 5 ambient villagers** from Hail-Mary's 698-profile corpus:
   ```bash
   npm run seed:ambient -- \
     --in /Users/alexsmith/Desktop/project-hail-mary/data/rednote_users.jsonl \
     --out backend/data/ambient \
     --count 5 --seed 7
   ```
4. **Warm the demoer pair-score cache** (Claude judge with rationale):
   ```bash
   npm run dev   # in another terminal, leave running
   curl -s -X POST http://localhost:3001/api/dev/warm-pair-score \
     -H 'content-type: application/json' \
     -d '{"aDemoerSlug":"alex","bDemoerSlug":"teammate","aLookingFor":"a cofounder for biotech","bLookingFor":"someone to climb with"}'
   ```

## Demo time

```bash
npm run dev:tunnel
# → opens cloudflared tunnel; copy the *.trycloudflare.com URL
```

On phone 1: `<tunnel>?user=A&demoer=alex` → onboard with name "Alex" → land in Orbit map.
On phone 2: `<tunnel>?user=B&demoer=teammate` → onboard with teammate's name → land in Orbit map.

Walk within 80m of each other → ProximityPopup fires on both, with the cached Claude rationale ("Both of you camp out at Metal Hands; their founder energy fits your cofounder note.").

Tap into VillagerSheet → 4 breakdown bars + WAVE / COFFEE INVITE buttons. Wave → reciprocal wave from other phone → match created → MATCH CONFIRMED system event in Messages.

## Recovery cheatsheet

- App stuck on onboarding? `localStorage.clear()` in DevTools, refresh, add `&newuser`.
- ProximityPopup not firing? Both demoers must be visible (Eye toggle), score ≥ 85, distance ≤ 80m. Check `/monitor` to confirm both are 🟢.
- Distill failure? `npm run -s distill -- --in … --out …` and check stdout — usually invalid JSON return; rerun.
- API key error? Double-check `.env` and that you're running from repo root.

## Architecture (5-line)

`frontend/` (Vite/React/TS/Tailwind) → `/api/*` → `backend/` (Express, JSON files, Haversine 100m/30s).
Onboarding writes to `backend/data/users.json`; demoer match by `slugify(name)` against `backend/data/demoers/*.distilled.json`.
Heartbeat every 5s → server filters visible users (30s TTL) → scores them (Claude cache or Jaccard fallback).
Distillation = Claude Sonnet 4.6 with cached system prompt; rationale = Claude judge with 1-line second-person tone.
Tunnel via `cloudflared tunnel --url http://localhost:5173` for phone-on-stage demo.
