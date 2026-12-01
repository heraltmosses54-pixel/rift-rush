[![Make.fun](https://make.fun/badge/best-arcade-game-20261201-2000.svg)](https://make.fun/c/best-arcade-game-20261201-2000)
[![Rank](https://make.fun/badge/best-arcade-game-20261201-2000/heraltmosses54-pixel/rift-rush/rank.svg)](https://make.fun/c/best-arcade-game-20261201-2000)
[![Reward](https://make.fun/badge/best-arcade-game-20261201-2000/heraltmosses54-pixel/rift-rush/reward.svg)](https://make.fun/c/best-arcade-game-20261201-2000)

# RIFT RUSH — gravity slingshot arcade

Pilot a skiff through collapsing rings and slingshot around gravity
wells. One rule, learned in ten seconds: **steer, slingshot, don't
crash.** The closer you fly to a well, the harder it pulls — and the
higher your risk multiplier climbs, up to ×5. The dotted arc on screen
is the path the wells will throw you along next, with the multiplier
that skim will earn marked on it.

## How to play

Open `game/index.html` in a desktop browser, or serve the folder
(`node serve.ts`, then http://localhost:8080). No network, no build
step — the game is plain static files under `game/`.

- **WASD / arrows** — thrust (answers the same frame)
- **Hold mouse / touch & hold** — steer toward the pointer
- **P** pause · **R** instant restart · **M** mute · **Space** start

## The game

- **Real inverse-square gravity** — every well pulls with
  `a = strength / d²`, softened and capped. Skim a well's danger zone
  and escape alive for a **near-miss combo** (+50 × combo).
- **Risk multiplier ×1–×5** — the closer to a well's rim, the more
  every ring pays. Rings pay 100 × multiplier.
- **Collapsing rings** — fly through them before they shrink away. A
  collapsed ring costs your combo and reforms elsewhere. Clear all
  rings for a wave bonus.
- **Shield pickups** — absorb one fatal hit.
- **Waves** — each wave adds wells, rings and debris. Wave 1: 1 well ·
  3 rings · 0 debris; up to 5 wells · 8 rings · 12 debris.
- **3 skiffs (lives)** — every death names its cause on screen
  ("SWALLOWED BY THE WELL", "SHATTERED BY DEBRIS") with the
  multiplier it cost.
- **Vertical phone mode** — hold a phone upright and the arena runs
  tall (640×960); desktop and landscape phones play 960×720.
- **Original chiptune** — a 4-bar D-minor loop composed in code
  (WebAudio, no audio files), plus synthesised sound effects.

No combat: steering and slingshots are the whole game.

## Structure

One clear job per file, in folders named for the domain — no
catch-all renderer or world blob:

- `rings/` — ring gates, the ring field, ring drawing
- `wells/` — wells, inverse-square gravity, the predicted slingshot arc
- `debris/` — drifting rocks and their drawing
- `pickups/` — shield pickups
- `combo/` — risk multiplier and near-miss combos
- `hud/` — score/lives/wave HUD and centre banners
- `screens/` — title, pause, game-over
- `audio/` — the chiptune loop and the sound effects
- `core/` — starfield, trail, particles, wave director, deaths, the
  per-step update and the draw order

## Screenshots

Four real renders of the game's own code in a browser (see
`shots.json` for the staged scenes): the cover is mid-play with the
slingshot arc and a ×4 multiplier, then the title screen with the
honest counts, a late wave with dense wells, and game over with the
final score, the best score and the death that ended the run.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with the kit's `buildDossier`.

## License

MIT — see `LICENSE`.
