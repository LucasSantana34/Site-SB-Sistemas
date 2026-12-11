/**
 * Lighthouse com metas mínimas, no perfil móvel (4G lento, CPU 4×) e desktop.
 * Uso: npm run test:lighthouse   (sobe o build de produção sozinho)
 * Navegador: CHROME_PATH ou o Edge padrão do Windows.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const PORT = 4176;
const URL = `http://localhost:${PORT}/`;
// Acessibilidade: o Lighthouse audita sem rolar, e as seções com content-visibility ainda não
// renderizadas geram falso positivo de contraste nas telas de exemplo. A barreira de acessibilidade
// de verdade é o axe em e2e/acessibilidade.spec.ts (rola a página antes, exige 0 violações).
const METAS = { performance: 90, accessibility: 95, 'best-practices': 95, seo: 100 };
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const chromePath = process.env.CHROME_PATH ?? (existsSync(EDGE) ? EDGE : undefined);

const servidor = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
const pronto = async () => { for (let i = 0; i < 60; i++) { try { if ((await fetch(URL)).ok) return; } catch {} await new Promise((r) => setTimeout(r, 500)); } throw new Error('preview não subiu'); };

let falhou = false;
try {
  await pronto();
  mkdirSync('.lighthouse', { recursive: true });
  for (const perfil of ['mobile', 'desktop']) {
    const chrome = await chromeLauncher.launch({ chromePath, chromeFlags: ['--headless=new'] });
    const config = perfil === 'desktop' ? (await import('lighthouse/core/config/desktop-config.js')).default : undefined;
    const r = await lighthouse(URL, { port: chrome.port, output: 'html', logLevel: 'error' }, config);
    await chrome.kill();
    writeFileSync(`.lighthouse/${perfil}.html`, r.report);
    const linhas = Object.entries(METAS).map(([id, meta]) => {
      const nota = Math.round(r.lhr.categories[id].score * 100);
      if (nota < meta) falhou = true;
      return `${id} ${nota} (meta ${meta})${nota < meta ? ' ✗' : ''}`;
    });
    const a = r.lhr.audits;
    console.log(`${perfil.padEnd(8)} ${linhas.join(' · ')} | LCP ${a['largest-contentful-paint'].displayValue} · TBT ${a['total-blocking-time'].displayValue} · CLS ${a['cumulative-layout-shift'].displayValue}`);
  }
} finally {
  servidor.kill();
}
if (falhou) { console.error('Lighthouse abaixo da meta.'); process.exit(1); }
