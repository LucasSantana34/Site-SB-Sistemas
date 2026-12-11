/**
 * Checagens de design antes de cada PR:
 *  - lint da tasteskill (padrões banidos no código: gradientes, sombras, rótulos acima de títulos…)
 *  - detector da Impeccable (padrões de interface genérica)
 * As skills ficam fora do repositório; ajuste os caminhos com TASTE_SKILL_DIR e IMPECCABLE_DIR.
 * Uso: npm run check:design
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const skills = join(homedir(), '.claude', 'skills');
const taste = join(process.env.TASTE_SKILL_DIR ?? join(skills, 'design-taste-frontend'), 'scripts', 'lint.mjs');
const impeccableDir = join(process.env.IMPECCABLE_DIR ?? join(skills, 'impeccable'), 'scripts');
const impeccable = join(impeccableDir, process.platform === 'win32' ? 'impeccable.cmd' : 'impeccable');

let falhou = false;

if (existsSync(taste)) {
  const r = spawnSync(process.execPath, [taste, 'src'], { encoding: 'utf8' });
  process.stdout.write(r.stdout);
  if (/RESULT: [1-9]\d* FAIL/.test(r.stdout)) falhou = true;
} else {
  console.warn(`tasteskill não encontrada em ${taste}; pulei o lint.`);
}

if (existsSync(impeccable)) {
  const r = spawnSync(impeccable, ['detect', '--json', 'src'], { encoding: 'utf8', shell: process.platform === 'win32' });
  const achados = JSON.parse(r.stdout || '[]');
  // Fontes da marca (Inter e Plus Jakarta Sans) foram mantidas por decisão (docs/decisoes.md).
  const relevantes = achados.filter((a) => a.antipattern !== 'overused-font');
  console.log(`\nIMPECCABLE · ${achados.length} achado(s), ${relevantes.length} fora das exceções documentadas`);
  relevantes.forEach((a) => console.log(`  [${a.antipattern}] ${a.file}:${a.line} ${a.snippet ?? ''}`));
  if (relevantes.length) falhou = true;
} else {
  console.warn(`Impeccable não encontrada em ${impeccable}; pulei o detector.`);
}

process.exit(falhou ? 1 : 0);
