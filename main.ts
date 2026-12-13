// MATCHSTRIKE — Deterministic submission entrypoint (Node 22, standard library only).
// Copies game/ and screenshots/ into /output (or MAKEFUN_OUTPUT_DIR) and writes dossier.json.

import { chmodSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = resolve(import.meta.dirname);
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function sortByCodeUnit(items: string[]): string[] {
  return items.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

function copyTreeDeterministic(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true, mode: 0o755 });
  chmodSync(dstDir, 0o755);

  const entries = sortByCodeUnit(readdirSync(srcDir));
  for (const name of entries) {
    if (name.startsWith('.')) continue;
    const srcPath = join(srcDir, name);
    const dstPath = join(dstDir, name);
    const st = lstatSync(srcPath);
    if (st.isDirectory()) {
      copyTreeDeterministic(srcPath, dstPath);
    } else if (st.isFile()) {
      writeFileSync(dstPath, readFileSync(srcPath), { mode: 0o644 });
      chmodSync(dstPath, 0o644);
    }
  }
}

function main(): void {
  process.umask(0o022);
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  }

  const outGame = join(OUTPUT_DIR, 'game');
  const outShots = join(OUTPUT_DIR, 'screenshots');
  if (existsSync(outGame)) rmSync(outGame, { recursive: true, force: true });
  if (existsSync(outShots)) rmSync(outShots, { recursive: true, force: true });

  copyTreeDeterministic(join(REPO_ROOT, 'game'), outGame);
  copyTreeDeterministic(join(REPO_ROOT, 'screenshots'), outShots);

  const dossierBytes = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  const dossierPath = join(OUTPUT_DIR, 'dossier.json');
  writeFileSync(dossierPath, dossierBytes, { mode: 0o644 });
  chmodSync(dossierPath, 0o644);
}

main();
