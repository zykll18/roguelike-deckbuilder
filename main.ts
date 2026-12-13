// Ashen Spire — a roguelike deckbuilder (Node 22, standard library only).
//
// The game itself is the static site in game/: index.html plus ES modules and
// one stylesheet, no libraries and no network requests, so a desktop browser
// can play it offline straight from these files. This program hands the entry
// in. It copies game/ and screenshots/ from beside this file into the output
// directory (/output in the grader, or $MAKEFUN_OUTPUT_DIR for a local check)
// and writes dossier.json there with the vendored make.fun library, unchanged.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: serve game/ with any static file server and open index.html.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The scorer's caps. text_max_bytes shapes the dossier's bytes, so it must be
// the grader's value for the rebuilt dossier to match byte for byte; the rest
// mirror the limits an entry is refused for breaking (screenshot count and
// size, game/ file count, total size and path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Copy one sibling directory (game/ or screenshots/) into the output. */
function copyTree(name: string): void {
  const from = join(here, name);
  const to = join(out, name);
  mkdirSync(to, { recursive: true });
  // Clear stale contents left by an earlier local run so the dossier describes
  // exactly what ships — but only the contents, never the directory itself
  // (the grader may mount it), and never when it would touch the source tree.
  if (resolve(to) !== resolve(from)) {
    for (const entry of readdirSync(to)) {
      rmSync(join(to, entry), { recursive: true, force: true });
    }
  }
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'));
  console.log(
    `Ashen Spire handed in: game/ + ${shots.length} screenshots (${shots.join(', ')}), ` +
    `dossier.json ${Buffer.byteLength(dossier).toLocaleString('en-US')} bytes -> ${out}`,
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // The grader keeps a run's output, so this message is for the local check:
  // fix the named cap or rule and run again before submitting.
  console.error(`buildDossier refused this entry: ${err.message}`);
  process.exitCode = 1;
}
