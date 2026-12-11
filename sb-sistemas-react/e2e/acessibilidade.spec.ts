import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

/** Rola a página para disparar todas as entradas e volta ao topo. */
async function revelarTudo(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

async function axe(page: Page, context?: string) {
  await page.addScriptTag({ content: axeSource });
  return page.evaluate(async (ctx) => {
    const r = await (window as unknown as { axe: { run: (c: unknown, o: unknown) => Promise<{ violations: { id: string; nodes: { target: string[] }[] }[] }> } })
      .axe.run(ctx ? { include: [[ctx]] } : document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
    return r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  }, context);
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`axe sem violações — modo ${colorScheme === 'light' ? 'claro' : 'escuro'}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    await revelarTudo(page);
    expect(await axe(page)).toEqual([]);
  });
}

test('axe sem violações na janela de contato e com a demonstração concluída', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lançar um pedido de exemplo' }).click();
  await expect(page.getByRole('button', { name: 'Lançar de novo' })).toBeVisible();
  expect(await axe(page, '#inicio')).toEqual([]);
  await page.getByRole('button', { name: 'Fale com um especialista' }).first().click();
  expect(await axe(page, '#dlg')).toEqual([]);
});

test('títulos começam no h1 e não pulam níveis', async ({ page }) => {
  await page.goto('/');
  const niveis = await page.$$eval('h1,h2,h3,h4,h5,h6', (hs) => hs.filter((h) => h.offsetParent !== null || h.closest('.sr-only')).map((h) => Number(h.tagName[1])));
  expect(niveis[0]).toBe(1);
  for (let i = 1; i < niveis.length; i++) expect(niveis[i] - niveis[i - 1]).toBeLessThanOrEqual(1);
});

test('marcos: banner, navegação, conteúdo principal e rodapé', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('banner')).toHaveCount(1);
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('contentinfo')).toHaveCount(1);
  expect(await page.getByRole('navigation').count()).toBeGreaterThanOrEqual(2);
});

test('teclado: pular para o conteúdo e anel de foco em todas as paradas', async ({ page, isMobile }) => {
  test.skip(isMobile, 'teclado no desktop');
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#conteudo')).toBeFocused();

  const semAnel: string[] = [];
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      return { nome: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 30), anel: cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 };
    });
    if (!r) break;
    if (!r.anel) semAnel.push(r.nome);
  }
  expect(semAnel).toEqual([]);
});

test('movimento reduzido: tudo visível sem deslocamento e faixa parada', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(400);
  const estado = await page.evaluate(() => ({
    visiveis: [...document.querySelectorAll('.reveal')].every((e) => getComputedStyle(e).transform === 'none'),
    faixa: [...document.querySelectorAll('[aria-hidden="true"]')].map((e) => getComputedStyle(e).animationName).filter((n) => n !== 'none'),
  }));
  expect(estado.visiveis).toBe(true);
  expect(estado.faixa).toEqual([]);
});

test('alto contraste do Windows: filtro ativo continua marcado', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  const ativo = page.getByRole('group', { name: 'Filtrar por segmento' }).getByRole('button', { name: 'Todos' });
  await expect(ativo).toHaveCSS('outline-style', 'solid');
});
