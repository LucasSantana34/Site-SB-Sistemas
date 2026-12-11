import { defineConfig, devices } from '@playwright/test';

/**
 * Testes de ponta a ponta sobre o build de produção (vite preview).
 * Navegador: Edge instalado por padrão; use PW_CHANNEL=chrome ou PW_CHANNEL=chromium em outra máquina.
 */
const channel = process.env.PW_CHANNEL ?? 'msedge';
const PORT = 4175;

export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: `http://localhost:${PORT}`, channel, trace: 'retain-on-failure' },
  webServer: {
    command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'celular', use: { ...devices['Pixel 7'], channel } },
  ],
});
