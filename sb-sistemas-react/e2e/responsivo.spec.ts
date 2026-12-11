import { expect, test, type Page } from '@playwright/test';

/** Elementos de texto que passam da borda da tela ou estão cortados por overflow. */
async function problemasDeLargura(page: Page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const fora: string[] = [];
    document.querySelectorAll('main *, header *, footer *').forEach((el) => {
      const h = el as HTMLElement;
      if (!h.offsetParent || h.closest('[data-ui], [aria-hidden="true"], .sr-only, [role="group"][tabindex]')) return;
      const temTexto = [...h.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
      if (!temTexto) return;
      const r = h.getBoundingClientRect();
      if (r.width && (r.right > vw + 1 || r.left < -1)) fora.push(`${h.tagName} "${h.textContent!.trim().slice(0, 30)}"`);
    });
    return { rolagemLateral: document.documentElement.scrollWidth - vw, fora: [...new Set(fora)] };
  });
}

for (const width of [320, 360, 390, 768, 1024, 1440]) {
  test(`sem texto cortado nem rolagem lateral em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); } });
    const r = await problemasDeLargura(page);
    expect(r.rolagemLateral).toBeLessThanOrEqual(0);
    expect(r.fora).toEqual([]);
  });
}

test('títulos em no máximo duas linhas em 390px e 1440px', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const longos = await page.$$eval('h1, h2', (hs) => hs.filter((h) => h.offsetParent).map((h) => {
      const cs = getComputedStyle(h);
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.1;
      const altura = h.getBoundingClientRect().height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      // blocos com altura fixa (quadrados) medem pelo texto, não pela caixa
      const r = document.createRange(); r.selectNodeContents(h);
      const texto = Math.min(altura, r.getBoundingClientRect().height);
      return { t: h.textContent!.trim(), linhas: Math.round(texto / lh) };
    }).filter((x) => x.linhas > 2));
    expect(longos, `largura ${width}`).toEqual([]);
  }
});

test('fonte do navegador a 200%: cabeçalho sem cortes e menu recolhido', async ({ page, context, isMobile }) => {
  test.skip(isMobile, 'configuração de fonte do navegador no desktop');
  const cdp = await context.newCDPSession(page);
  await cdp.send('Page.enable');
  await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
  const cortados = await page.$$eval('header *', (els) => els.filter((e) => (e as HTMLElement).offsetParent && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(getComputedStyle(e).overflowX)).length);
  expect(cortados).toBe(0);
});

test('alvos de toque com pelo menos 44px no celular', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular');
  await page.goto('/');
  const pequenos = await page.$$eval('a, button, [role=button]', (els) => els.filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && (r.height < 44 || r.width < 44) && !e.closest('.sr-only, [data-ui], .skip') && getComputedStyle(e).display !== 'inline';
  }).map((e) => `${e.textContent!.trim().slice(0, 24)} ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
  expect(pequenos).toEqual([]);
});

test('toque não deixa estado de hover grudado', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular');
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Lançar um pedido de exemplo' });
  await botao.tap();
  await page.waitForTimeout(300);
  await expect(botao).toHaveCSS('transform', 'none');
});
