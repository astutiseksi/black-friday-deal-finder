// DealCompass — hand-in program for black-friday-deal-finder-01 (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS and ES modules with
// no build step and no network loads, its deals held as data in app/deals.js. This program hands
// the entry in the way the bounty asks: it copies app/ and screenshots/ into the output directory
// and writes dossier.json there with the vendored make.fun library, byte for byte the way the
// scorer builds it (vendor/makefun-frontend.ts stays exactly as the kit ships it).
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight: refuse to hand in what the gate would refuse. The screenshots must number 3 or 4
// and each fit the 256 KiB cap, and app/ must hold an index.html; catching that here, with the
// file named, beats a silent Valid 0 after submission.
const shotDir = join(here, 'screenshots');
const shotNames = existsSync(shotDir) ? readdirSync(shotDir).filter((n) => /\.(png|jpe?g)$/i.test(n)) : [];
if (shotNames.length < 3 || shotNames.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shotNames.length}`);
}
for (const name of shotNames) {
  const size = statSync(join(shotDir, name)).size;
  if (size > 262144) throw new Error(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
}
if (!existsSync(join(here, 'app', 'index.html'))) throw new Error('app/index.html is missing');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, as the kit documents them: at most 4 screenshots of at most 256 KiB each,
// at most 993 files and directories and 16 MiB under app/, and the dossier text capped at
// 163,840 bytes. Passing the same numbers here keeps this dossier identical to the scorer's.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

// A short hand-in summary on stdout, so a human running this sees what was handed in.
const shots = existsSync(join(out, 'screenshots')) ? readdirSync(join(out, 'screenshots')).length : 0;
const appFiles = readdirSync(join(out, 'app'), { recursive: true }).length;
console.log(`DealCompass handed in: ${appFiles} app entries, ${shots} screenshots, dossier ${statSync(join(out, 'dossier.json')).size} bytes -> ${out}`);
