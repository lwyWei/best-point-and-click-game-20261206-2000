# best-point-and-click-game-20261206-2000

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/lwyWei/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/lwyWei/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

The Clockmaker's Attic — an original point and click adventure. Mira the apprentice must restart the Great Clock before dawn: explore three painted rooms, talk to Bramble the clockwork raven (who remembers what you did), combine items in the inventory, crack the chest code, and set the clock hands to 3:17.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step, no network requests: the game is plain static files under game/ with synthesized WebAudio sound.

## How to play

- Move the mouse to explore. Hotspots glow when you hover them; the cursor label says what answers back.
- Click a hotspot: Mira walks over and uses it.
- Click an inventory item to select it, then click another item to combine it, or a hotspot to use it.
- Read the torn note: it hides the chest code (raven 3, moon 1, clock 7) and the time the clock must show (3:17).
- Goal: open the chest, oil the rusty key, unlock the tower door, fit the brass gear, set the hands to 3:17, and wind the crank before dawn.

## Layout

- `main.ts` — the hand-in program: copies game/ and screenshots/ to /output and writes dossier.json.
- `game/index.html` + `game/src/` — the game, one clear job per file: point-click (mouse input), scenes (the three rooms and their hotspots), explore (walking and room changes), inventory (strip and combining), puzzles (chest code, clock hands, locks), dialogue (Bramble's memory), render (painting and HUD), art (painted backgrounds and characters), sound (synthesized WebAudio), config, main (state machine and loop).
- `screenshots/` — 4 screenshots of the game itself: gameplay with HUD and dialogue (cover), title, chest puzzle, win screen.

---

<sub>Entered on [make.fun](https://make.fun/?ref=08qhw512&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
