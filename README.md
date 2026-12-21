# TIDELOCK: Flood the Room, Float the Key — 1,296 Rising-Tide Escapes

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/chaidir63/escape-room-game/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/chaidir63/escape-room-game/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

A one-room, no-network canvas escape game. The same tide floats the iron crate and brass key, reveals the next move, and determines whether the final sluice crank turns or pressure jams the door.

## Play

Open `game/index.html` in desktop Chrome, or run `node serve.ts` from this repository and open `http://localhost:8080`.

1. Click the tall gauge to collect its note. The four brass digits are read from top to bottom.
2. Click the chained keypad and enter those digits with the on-screen keys or number row. Press Enter.
3. Turn the wheel up with its upper half, drag it, or use ↑ / ↓. Float the crate to the shelf and click it for the crank. Bring the water to mid tide and click the floating brass key, then click the door to use it.
4. Click the door again to fit the crank. Move the tide into the green balance band and click the door or press Space. A high tide visibly jams it; you can always adjust the wheel again.

`H` gives a step-specific hint, also shown after 25 seconds without progress. `N` starts the next seed, `R` restarts the current one, and `M` reduces motion. Timer, move count, checklist and inventory stay visible.

Each seed maps bijectively over 12 four-digit codes, 9 gauge clue positions and 12 reachable balance bands: 1,296 solvable variants. The current seed and exact combination strip are always shown. Query scenes for the deterministic contact sheet are listed in `shots.json`.

## Files

`game/src/world.js` owns gameplay actions and room state; `variants.js`, `clues.js`, `tide.js`, `locks.js` and `inventory.js` hold their separate rules. `render-room.js` draws the chamber, `render-hud.js` draws checklist and overlays, `audio.js` synthesizes action sounds, `shots.js` replays real game actions for the four scenes, and `game-main.js` handles browser input and animation.

## Hand-in

Run `MAKEFUN_OUTPUT_DIR=/tmp/tidelock-out node main.ts` to copy `game/` and `screenshots/` and write the make.fun `dossier.json`.
