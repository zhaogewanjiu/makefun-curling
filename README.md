# Button & Brush — Curling (v3, Tournament Edition)

A full 8-end tournament curling match against the AI in one static HTML file — no network, no libraries, plays offline in desktop Chrome. Open `game/index.html` and throw.

## How to play

- **Aim** with the mouse; the dotted line previews the stone's curl and where it stops.
- **Power**: hold and release the mouse button to charge (or ↑/↓ to set weight, Enter to throw). The meter is marked at true weights — guard, draw, takeout.
- **Spin**: A/D sets handle rotation. Spin bends the stone sideways, hardest near the end of its slide as it slows, so aim off your target and let it curl in.
- **Sweep**: while your stone slides, wiggle the mouse fast, hold the mouse button, or hold Space. Your two sweepers run with the stone and scrub the ice: sweeping cuts friction and curl, carries the stone farther and straighter, and polishes a wide glossy brush trail into the surface. A ghost ring shows the projected stop, moving as you sweep.
- Closest stone to the button counts; every stone closer than the opponent's best adds a point. Stones that stop before the far hog line, through the house, or off the side are removed. Scoring hands the hammer (last stone) to the other side; a blank end keeps it.

## Features

- Real curl physics: lateral force from spin, growing as the stone slows — late break, like real ice
- Two animated sweepers per team (plus the thrower in the hack) who run with the stone, scrub with visible brushes and frost spray, and lay down a fading brush trail
- Arena ice: overhead light pools, reflection streaks, skate scratches, in-ice ad boards, centre-ice wordmark
- Bigger bevelled granite stones with specular highlight, contact shadow, and rotating team handles showing spin
- Elastic stone-on-stone collisions: guards, draws, takeouts and hit-and-roll emerge naturally
- **Shot calls**: every delivery is classified and announced — DRAW, GUARD, TAKEOUT, HIT & ROLL, HOGGED — from its contacts and where everything finished
- **Replay ghost**: the last shot's full path stays on the ice as a dashed line until the next delivery (T toggles it), so you can read the ice and adjust
- **End-by-end scoreboard table** in the HUD, with the current end highlighted, plus hammer indicator and stones-remaining icons
- **Tournament mode**: quarterfinal → semifinal → final; win to advance, the AI gets sharper each round
- **Live win-probability bar** from score, ends left, hammer and house control
- Pseudo-perspective arena: dot-matrix crowd stands with flags and banners on both edges, floodlight cones, 3D side boards
- Bigger house (labelled 12/8/4 ft rings) and bigger stones with team equator bands; upright larger sweepers with frost-spray brushes
- Glowing predicted curl trajectory with landing ring; house cam as a broadcast picture-in-picture that covers nothing important
- Confetti scoring celebration with counting stones ringed in gold
- AI opponent at 3 difficulties (Club / League / Skip): draws, guards, takeouts, sweeps its own stones, makes human-sized mistakes, with an "AI is reading the ice" thinking indicator
- 8 ends, 8 stones per side per end, hammer rule, hog-line and out-of-play removal
- End scoring with measure lines to the button and counting stones highlighted
- Zoomed house inset ("HOUSE CAM"), projected-stop ghost ring, power/spin meters, stone speed
- Procedural WebAudio: stone rumble, collision clicks, sweep swish (mutable, starts on first input)
- Tutorial/help overlay (H), pause (P), restart match (R)
- Demo scenes for screenshots: `game/index.html#aim`, `#sweep`, `#takeout`, `#scoring`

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
