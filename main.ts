// TagDrop — hand-in program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The entry is the static site in app/ plus the maker's screenshots in
// screenshots/. This program copies both into the output directory and writes
// dossier.json there with buildDossier from the vendored make.fun library, so
// the judge reads exactly the site and pictures that were handed in.
// vendor/makefun-frontend.ts is the kit's file, byte for byte: the scorer
// rebuilds the dossier with its own copy and compares, so it must not change.
//
// Run locally the same way the grader does, with MAKEFUN_OUTPUT_DIR in place
// of /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));

// The gate's caps for this bounty: dossier text at 160 KiB, at most 4
// screenshots of at most 256 KiB each, app/ at most 993 entries and 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
