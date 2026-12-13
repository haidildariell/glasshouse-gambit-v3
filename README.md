# 🌿 Glasshouse Gambit

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/haidildariell/glasshouse-gambit-v3/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/haidildariell/glasshouse-gambit-v3/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

Bounty: https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600

A botanical roguelike deckbuilder for make.fun. Climb a 15-floor branching
glasshouse, draft from 48 named cards, collect 12 relics, and face
The First Winter in a two-phase boss fight. Plays fully offline in a
desktop browser — open `game/index.html`, no network needed.

## Signature mechanic: BLOOM

- 🌱 **Seed cards** are planted, not played: they BLOOM at the start of
  your next turn for big damage, Block, draw or healing.
- ☀️ **Sun cards** bloom every planted Seed right now — the combo turn.
- ❄️ **Chill** intents freeze your planted Seeds for extra turns, so
  reading enemy intent decides when to plant and when to wait.
- ✂️ **Prune cards** exhaust themselves for Energy to fuel the big turn.

## Contents

- 48 cards (starter / common / uncommon / rare, cost 0–3), upgrades at rest sites
- 12 enemies + 2 elites + 2-phase boss, all with big readable numbered intents
- 15-floor branching map: battle / elite / rest / shop / event / treasure / boss
- 12 relics, 3-card reward drafts, Pollen shop, events, seeded runs (`?seed=`)
- Status effects: Block, Vulnerable, Weak, Thorns, Growth; floating damage
  numbers, BLOOM banner, tiny WebAudio sounds with a mute button
- Mouse or keyboard (1–9 play a card, Space ends the turn)

## Source layout

- `game/index.html` — page shell and all styling (1280×720 stage)
- `game/src/cards.js` — the 48-card catalogue and upgrade rules
- `game/src/enemies.js` — enemy roster, elites, two-phase boss, intent cycles
- `game/src/relics.js` — the 12 relics
- `game/src/combat.js` — seeded RNG, BLOOM timing, damage and status resolution
- `game/src/map.js` — 15-floor branching map generation
- `game/src/render.js` — glasshouse scene, SVG characters, cards, HUD, screens
- `game/src/audio.js` — tiny WebAudio synth, no assets
- `game/src/main.js` — run orchestration: map, combat, rewards, shop, rest, events
- `main.ts` — copies `game/` + `screenshots/` to the output, writes `dossier.json`
- `vendor/makefun-game.ts` — make.fun library, copied unchanged from the kit

Run the entry program with `MAKEFUN_OUTPUT_DIR=out node main.ts`.
