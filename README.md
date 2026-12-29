# Button & Brush — Curling

A full 8-end curling match against the AI in one static HTML file — no network, no libraries, plays offline in desktop Chrome. Open `game/index.html` and throw.

## How to play

- **Aim** with the mouse; the dotted line previews the stone's curl and where it stops.
- **Power**: hold and release the mouse button to charge (or ↑/↓ to set weight, Enter to throw). The meter is marked at true weights — guard, draw, takeout.
- **Spin**: A/D sets handle rotation. Spin bends the stone sideways, hardest near the end of its slide as it slows, so aim off your target and let it curl in.
- **Sweep**: while your stone slides, wiggle the mouse fast, hold the mouse button, or hold Space. Sweeping cuts friction and curl, carries the stone farther and straighter, and polishes a fading brush trail into the ice. A ghost ring shows the projected stop, moving as you sweep.
- Closest stone to the button counts; every stone closer than the opponent's best adds a point. Stones that stop before the far hog line, through the house, or off the side are removed. Scoring hands the hammer (last stone) to the other side; a blank end keeps it.

## Features

- Real curl physics: lateral force from spin, growing as the stone slows — late break, like real ice
- Sweeping with visible brushes, friction/curl reduction, and a persistent fading trail
- Elastic stone-on-stone collisions: guards, draws, takeouts and hit-and-roll emerge naturally
- 8 ends, 8 stones per side per end, hammer rule, hog-line and out-of-play removal
- AI opponent at 3 difficulties (Club / League / Skip): draws, guards, takeouts, sweeps its own stones, makes human-sized mistakes
- End scoring with measure lines to the button and counting stones highlighted
- HUD: end, hammer, per-end scoreboard, stones remaining, power/spin meters, stone speed
- Zoomed house inset ("HOUSE CAM"), pebbled ice, rotating handle markers showing spin
- Procedural WebAudio: stone rumble, collision clicks, sweep swish (mutable, starts on first input)
- Tutorial/help overlay (H), pause (P), restart match (R)

## Run

Open `game/index.html` in a browser. To produce the make.fun dossier locally:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Submitted to the make.fun bounty [best-curling-game-20261228-2125](https://make.fun/bounty/best-curling-game-20261228-2125).

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/zhaogewanjiu/makefun-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/zhaogewanjiu/makefun-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Bounty page: https://make.fun/bounty/best-curling-game-20261228-2125
