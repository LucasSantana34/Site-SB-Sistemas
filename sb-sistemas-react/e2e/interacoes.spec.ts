import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('primeira tela diz o que é a empresa e tem a ação principal', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toContainText('SB Sistemas');
  await expect(page.getByText('Ligamos estoque, produção, vendas e financeiro')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Fale com um especialista' }).first()).toBeVisible();
});

test('pedido de exemplo atravessa os cinco setores com números que fecham', async ({ page }) => {
  await page.getByRole('button', { name: 'Lançar um pedido de exemplo' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'atualizado nos 5 setores' })).toHaveText(/lançado uma vez/);
  const setores = page.getByRole('list', { name: 'Setores da empresa' });
  await expect(setores).toContainText('Pedido 1042 registrado · 40 cx');
  await expect(setores).toContainText('Saldo 220 cx · abaixo do mínimo (250)');
  await expect(setores).toContainText('Reposição de 200 cx agendada');
  await expect(setores).toContainText('Cobrança de R$ 3.480,00 emitida');
  await expect(setores).toContainText('Separação liberada na doca 2');
  await expect(page.getByRole('button', { name: 'Lançar de novo' })).toBeEnabled();
});

test('etapas de Como trabalhamos abrem uma de cada vez', async ({ page }) => {
  const etapa = (nome: string) => page.locator('#processo').getByRole('button', { name: nome });
  await expect(etapa('Diagnóstico')).toHaveAttribute('aria-expanded', 'true');
  await etapa('Desenvolvimento').click();
  await expect(etapa('Desenvolvimento')).toHaveAttribute('aria-expanded', 'true');
  await expect(etapa('Diagnóstico')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#processo')).toContainText('React, Node.js, Python');
});

test('filtro de projetos mostra só o segmento escolhido e anuncia a contagem', async ({ page }) => {
  const filtros = page.getByRole('group', { name: 'Filtrar por segmento' });
  await filtros.getByRole('button', { name: 'Logística' }).click();
  await expect(filtros.getByRole('button', { name: 'Logística' })).toHaveAttribute('aria-pressed', 'true');
  const faixas = page.getByRole('group', { name: /^Telas do projeto/ });
  await expect(faixas).toHaveCount(2);
  await expect(page.locator('#projetos [role=status]')).toHaveText('2 projetos de Logística');
  await filtros.getByRole('button', { name: 'Todos' }).click();
  await expect(faixas).toHaveCount(6);
});

test('dúvidas ficam todas abertas', async ({ page }) => {
  const respostas = page.locator('#duvidas dd');
  await expect(respostas).toHaveCount(4);
  for (const r of await respostas.all()) await expect(r).toBeVisible();
});

test('janela de contato: validação própria, envio e fechamento', async ({ page }) => {
  await page.getByRole('button', { name: 'Fale com um especialista' }).first().click();
  const dialogo = page.getByRole('dialog', { name: 'Como podemos ajudar você?' });
  await expect(dialogo).toBeVisible();

  await dialogo.getByRole('button', { name: 'Enviar mensagem' }).click();
  await expect(dialogo.getByLabel(/Nome/)).toBeFocused();
  await expect(dialogo.getByLabel(/Nome/)).toHaveAttribute('aria-invalid', 'true');
  await expect(dialogo.getByText('Informe seu nome.')).toBeVisible();

  await dialogo.getByLabel(/Nome/).fill('Ana');
  await dialogo.getByLabel(/E-mail/).fill('ana');
  await dialogo.getByLabel(/O que você quer resolver/).fill('Estoque não bate');
  await dialogo.getByRole('button', { name: 'Enviar mensagem' }).click();
  await expect(dialogo.getByText(/formato nome@empresa/)).toBeVisible();

  await dialogo.getByLabel(/E-mail/).fill('ana@empresa.com.br');
  await dialogo.getByRole('button', { name: 'Enviar mensagem' }).click();
  await expect(dialogo.getByRole('status')).toHaveText(/Mensagem recebida/);
  await expect(dialogo.getByLabel(/Nome/)).toHaveValue('');

  await page.keyboard.press('Escape');
  await expect(dialogo).toBeHidden();
});

test('links do menu levam à seção certa', async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Projetos' }).click();
  await expect(page).toHaveURL(/#projetos$/);
  await expect.poll(async () => page.locator('#projetos').evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBeLessThan(120);
});

test('menu do celular abre, fecha com Esc e devolve o foco', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só no celular');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(page.locator('#menu-principal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu-principal')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
});

test('rota desconhecida volta para a página inicial', async ({ page }) => {
  await page.goto('/pagina-que-nao-existe');
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('sem erros no console', async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await page.goto('/');
  await page.mouse.wheel(0, 8000);
  await page.waitForTimeout(800);
  expect(erros).toEqual([]);
});
