# The Cartographer's Vault: Turn the Compass, Crank the Counterweight — 8 Bearings, 1,000 Codes

[![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/chaidir63/escape-room-game/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/chaidir63/escape-room-game/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

A one-room, no-network escape game built with Sybil (Qwen) and repaired for cover-content sync. A poem names one of 8 compass bearings; the map numerals give a 3-digit code (1,000 codes); matching both opens the drawer with the brass crank; attach it and balance the counterweight gauge needle inside its green zone to open the vault door.

## Play

Open `game/index.html` in desktop Chrome, or run `node serve.ts` and open `http://localhost:8080`.

1. Click the map to take the lens and read the three numerals.
2. Enter them on the code lock and press ENTER.
3. Read the poem, turn the compass needle to that bearing — the drawer opens.
4. Take the brass crank, select it to attach, then use the gauge − / + buttons to put the needle in the green zone. The door opens; moves, time and grade are shown.

Seed via `?seed=N`; deterministic scenes via `?shot=cover|keypad|drawer|escape&seed=7` (see `shots.json`), replaying real game states.

## Hand-in

Run `MAKEFUN_OUTPUT_DIR=/tmp/vault-out node main.ts` to copy `game/` and `screenshots/` and write the make.fun `dossier.json`.
