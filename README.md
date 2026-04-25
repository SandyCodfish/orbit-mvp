# Orbit MVP — Hackathon Demo

A proximity-based social "nudger". Two phones walk near each other; both screens light up with a personalized match score and rationale derived from each villager's distilled interest profile. Voxel-overworld UI, MBTAI-style 8-step onboarding, Cloudflare-tunnel-fronted Express + Haversine proximity backend.

**Runs out of the box. No API key needed.** The repo ships with 6 pre-distilled villagers (Mira, Kenji, Zoe, Nadia, Rio, Lex) so the map is alive on first boot. Match scores fall back to interest-overlap (Jaccard) + MBTI-compatibility + intent-alignment when no Claude API key is configured.

---

## 60-second setup

```bash
git clone https://github.com/SandyCodfish/orbit-mvp.git
cd orbit-mvp
(cd frontend && npm install)
(cd backend  && npm install)
(cd scripts  && npm install)
npm install   # root concurrently
```

Requirements: Node 20+, npm. (Optional: `cloudflared` if you want a public URL for phones.)

---

## Run the demo

**Local (laptop browser):**
```bash
npm run dev
```
Then open two windows:
- `http://localhost:5173/?user=A` — onboard as "Alex"
- `http://localhost:5173/?user=B` — onboard as "Bob"

Both browsers will share `localhost`, so they'll appear at the same coordinates on the map → ProximityPopup auto-fires (≥85 score, ≤80m).

**Two phones over the LAN:**
```bash
npm run dev:tunnel
# stdout shows: https://<random>.trycloudflare.com
```
Open that URL on each phone with `?user=A` or `?user=B`. Walk within 80m of each other → both phones nudge.

---

## What you'll see

1. **Onboarding (8 steps)** — Welcome → Name typed → Age slider 16–60 → MBTI 4×4 grid → Hobbies (≥3 from 24) → Job typed → University typed → Looking-for typed.
2. **Voxel map** — Orbit's voxel-overworld theme (Space Grotesk + Lexend + beveled blocks). "You" pulse in the center. The 6 seeded villagers placed by bearing+distance from real GPS, each with a match-tier halo: PERFECT 90+ (neon green glow), STRONG 75+, WARM 60+, MILD 40+, COLD <40.
3. **ProximityPopup** auto-fires at ≥85 score + ≤80m + visible. Shows match rationale + interest chips + "WAVE HELLO · 打招呼" button.
4. **VillagerSheet** (tap any villager) — full profile: vibe, looking-for, 4 breakdown bars (Interests, Intent, Vibe, Proximity), interest tags, WAVE / COFFEE INVITE actions.
5. **4 wired tabs** in the bottom nav:
   - **Orbit** — the map screen above
   - **Discover** — 3 seeded quests (Coffee at Metal Hands, Climb at Pekarock, Read at The Bookworm) with filter bar, AI banner, and POST QUEST sheet
   - **Messages** — system events (NUDGE_RECEIVED, TEAM_FORMED) + thread list + 1-on-1 chat
   - **You** — hero card + Profile / Encounters / Crafting / Stats sub-tabs
6. **Reciprocal wave → match.** Wave at someone → if they wave back, both sides get a "TEAM_FORMED" system event in Messages.

---

## The seeded data (this is what the UI consumes)

Each villager is one JSON file at `backend/data/ambient/villager-<name>.distilled.json`. Example (`villager-mira.distilled.json`):

```json
{
  "source": "rednote",
  "sourceUserId": "seed-mira",
  "displayName": "Mira",
  "bioSummary": "Coffee nerd · weekends at indie roasters · UCSD biochem dropout turned founder",
  "interests": [
    { "tag": "specialty coffee", "cn": "精品咖啡", "evidence": "12 posts at independent coffee shops in Beijing", "weight": 0.95 },
    { "tag": "photography",      "cn": "摄影",     "evidence": "film photo posts every weekend",                "weight": 0.80 },
    { "tag": "reading",          "cn": "阅读",     "evidence": "Bookworm visits, philosophy quotes",            "weight": 0.70 },
    { "tag": "biotech",          "cn": "生物科技", "evidence": "side project posts about CRISPR + diagnostics", "weight": 0.65 },
    { "tag": "vinyl",            "cn": "黑胶",     "evidence": "shop visits in Sanlitun",                       "weight": 0.55 }
  ],
  "vibe": "you read more than you post; quietly building something interesting",
  "lookingForSignals": ["founder", "specialty-coffee-nerd", "literature-grad", "biotech"],
  "locationAnchors": ["Metal Hands Coffee", "The Bookworm", "Sanlitun"],
  "languageRegister": "playful, bilingual EN+ZH, music-heavy",
  "distilledAt": "2026-04-25T15:00:00Z"
}
```

The 6 seeded villagers:

| File | Persona | Looking for |
|---|---|---|
| `villager-mira.distilled.json`  | Coffee/biotech founder | founder, specialty-coffee-nerd, biotech |
| `villager-kenji.distilled.json` | Backend engineer / climber | weekend-climber, engineer, anime-friend |
| `villager-zoe.distilled.json`   | Lit PhD / writer | quiet-reader, literature-grad, writer |
| `villager-nadia.distilled.json` | Early-stage VC | founder, vc, product-builder |
| `villager-rio.distilled.json`   | Indie game dev / cook | creative, cook-friend, vinyl-collector |
| `villager-lex.distilled.json`   | Designer / cyclist | design-curator, weekend-cyclist, language-partner |

These files are committed and will appear on the map for any user. Match scores between you (the onboarded user) and each villager are computed live by `backend/src/lib/score.ts` using:
- **Interests overlap** (Jaccard on `interests[].tag`)
- **Intent match** (your `lookingFor` text vs the villager's `lookingForSignals` archetypes)
- **Vibe fit** (MBTI compatibility table — INFP↔ENFJ, INTJ↔ENFP gold pairs etc.)
- **Proximity boost** (closer = higher)

If your `lookingFor` text mentions any of the villager's archetype tags ("a cofounder" → matches "founder", "someone to climb with" → matches "weekend-climber"), the match score jumps significantly.

---

## Add your own villager

Create a new file at `backend/data/ambient/villager-<slug>.distilled.json` matching the shape above. The backend will pick it up on next request to `/api/nearby` (no restart required for added files; remove the data dir's `users.json` to reset state if needed). 5–10 interests, 3–6 lookingForSignals, 1-line vibe, 3 location anchors.

---

## Demoer linking (optional, for stage names)

If you want phone A's onboarding name "Alex" to auto-link to a richer profile, drop a file at `backend/data/demoers/alex.distilled.json` with the same DistilledProfile shape. The `/api/profile` endpoint will detect it (via `slugify(name)`) and attach it instead of synthesizing from onboarding answers. The `demoers/*.distilled.json` path is gitignored so your own profile stays local.

URL override: `?demoer=alex` forces the link regardless of the typed name.

---

## Optional: distill from real Xiaohongshu data with Claude

If you have a Rednote profile JSON and an `ANTHROPIC_API_KEY`, you can produce richer distilled profiles:

```bash
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env
export $(grep -v '^#' .env | xargs)   # load into your shell once
npm run distill -- --in path/to/rednote_profile.json --out backend/data/demoers/alex.distilled.json
npm run seed:ambient -- --in path/to/rednote_users.jsonl --out backend/data/ambient --count 5 --seed 7
```

Same for the Claude-judge pair-score (cached `backend/data/scores/<a>__<b>.json`):
```bash
curl -X POST http://localhost:3001/api/dev/warm-pair-score \
  -H 'content-type: application/json' \
  -d '{"aDemoerSlug":"alex","bDemoerSlug":"teammate","aLookingFor":"a cofounder","bLookingFor":"someone to climb with"}'
```

The demo runs without any of this. Match rationale falls back from the Claude-judge sentence to a templated "You both lean into X + Y" line.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Onboarding never finishes | DevTools → Application → localStorage → clear `orbit-user-*` → refresh with `?user=A&newuser` |
| ProximityPopup not firing | Eye toggle is on (visible)? Score ≥ 85? Distance ≤ 80m? Check `/monitor` in laptop browser to see all live users |
| Two browsers on localhost don't see each other | Browsers share GPS → both should appear at the same lat/lng. Check `/monitor` to confirm both are 🟢. If one is 🔴, the heartbeat is dead — refresh that tab |
| Tunnel returns 403 | `vite.config.ts` already allows `*.trycloudflare.com`. If you tunnel via a different host, add it to `server.allowedHosts` |
| `npm run dev` errors on `concurrently` | Run `npm install` at the repo root |
| Tests fail | `npm test` runs all 43 across the 3 packages — should be green on a fresh clone |

---

## Architecture

```
phone ──► cloudflared tunnel ──► Vite :5173 ──► /api proxy ──► Express :3001 ──► JSON files in backend/data/
```

**Frontend** (`frontend/`): Vite 5 + React 18 + TypeScript + Tailwind. Zustand for client state, TanStack Query (8s refetch) for server state. Voxel theme + procedural pixel avatars. Heartbeat every 5s + GPS refresh every 120s + sendBeacon-on-close.

**Backend** (`backend/`): Express + Zod + JSON file store. Haversine 100m radius, 30s active TTL, 10s closing grace. Routes: `/api/profile`, `/update-location`, `/mark-closing`, `/nearby`, `/send-interaction`, `/received-interactions/:id`, `/current-match/:id`, `/complete-meeting`, `/quests`, `/threads/:id`. Cleanup interval every 15s.

**Scripts** (`scripts/`): Optional Anthropic SDK (Claude Sonnet 4.6) distill + pair-score CLIs. Required only for richer-than-seeded data.

**Tests** (43): geo, visibility TTL, JSON store, score lib, demoer lookup, profile route, location route, nearby route, slot, matchTier, geo (frontend), Button, VoxelFace, VoxelSlider, BottomNav, MBTI compat, ScreenOnboarding, ScreenMap smoke, HaloAvatar, distill (mocked SDK), score-pair (mocked SDK), seed-ambient (mocked SDK).

---

## Source material

The repo is a clean reimplementation drawing from three earlier projects:
- **MBTAI-Mobile** — onboarding shape, slot-keyed personas (`?user=A/B/C`), Cloudflare-tunnel proximity backend, sendBeacon-on-close
- **Orbit prototype** — voxel design tokens, VoxelFace + MapVillager + ProximityPopup + VillagerSheet + the 6 villager personas (Mira/Kenji/Zoe/Nadia/Rio/Lex)
- **project-hail-mary** — Rednote scraper + 698-profile sample corpus + the DistilledProfile schema. The scraper is not vendored; only the schema and (optionally) sampled+distilled output.

License: MIT for code, third-party data referenced is owned by its respective scrapers.
