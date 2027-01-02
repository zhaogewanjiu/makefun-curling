// Button & Brush — Curling (v3, tournament edition): a full 8-end tournament curling match against a 3-difficulty AI in
// one static file (game/index.html, no library, no network, plays offline in desktop
// Chrome). Late-break curl physics, two animated sweepers scrubbing a glossy brush trail
// into arena ice (light pools, skate scratches, in-ice ad boards), elastic collisions for
// guards/draws/takeouts, shot-type calls after every delivery (DRAW / GUARD / TAKEOUT /
// HIT & ROLL), a replay ghost of the last shot's path, an end-by-end scoreboard table,
// hammer rule, hog-line removal, measured scoring, broadcast house-cam inset, live win-probability bar, tournament ladder (QF/SF/final), confetti scoring celebration, crowd-stand arena, procedural WebAudio.
// This program hands the entry in: it copies game/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json with the vendored make.fun library.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// To play, open game/index.html in a browser (or serve game/ with any static server).
// Demo scenes for screenshots: game/index.html#aim | #sweep | #takeout | #scoring

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): text_max_bytes shapes the dossier bytes;
// the others refuse an entry the scorer would refuse (more than 4 screenshots or one over
// 256 KiB; more than 993 files in game/ or 48 MiB of game files, or a path under game/
// over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
