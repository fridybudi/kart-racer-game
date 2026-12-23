# kart-racer-game

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/fridybudi/kart-racer-game/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/fridybudi/kart-racer-game/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Sunset Kart Grand Prix** — an original top-down kart racer in one self-contained HTML file. You start last on the grid and fight five AI rivals (Pippa, Bram, Yuki, Otto, Zola) over 3 laps of a seaside circuit with red-and-white curbs, a checker start/finish, trees and a live minimap. Drift through corners to charge a boost, hit chevron boost pads, grab star pickups for points, and dodge the oil slicks — or spin. HUD shows position, lap, race time, stars, speed and live standings; countdown, pause, finish results and restart are all in.

Controls: WASD / arrow keys drive, hold Shift or Space to drift and release for a boost, P pauses, R restarts, M mutes. Touch steering works too.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the game itself is plain static files under `game/` and plays offline with no build step and no network requests. Hand it in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
