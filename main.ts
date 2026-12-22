import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const sourceDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const screenshotCount = readdirSync(resolve(sourceDir, 'screenshots')).length;

mkdirSync(outputDir, { recursive: true });
for (const name of ['game', 'screenshots']) {
  cpSync(resolve(sourceDir, name), resolve(outputDir, name), { recursive: true });
}

writeFileSync(resolve(outputDir, 'dossier.json'), buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));

console.log(`Ready: The Cartographer's Vault hand-in at ${outputDir} (${screenshotCount} screenshots copied)`);
