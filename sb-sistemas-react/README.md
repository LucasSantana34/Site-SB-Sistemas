# SB Sistemas — SPA em React + TypeScript

Site institucional da SB Sistemas feito com Vite, React e TypeScript (a versão original em `index.html`, `style.css` e `script.js` continua na raiz do repositório, só como referência).

## Comandos

```bash
npm install
npm run dev              # servidor de desenvolvimento
npm run build            # checagem de tipos + build de produção em dist/
npm run preview          # serve o build localmente
npm run typecheck        # apenas checagem de tipos
npm run test:e2e         # testes Playwright sobre o build (desktop e celular); PW_CHANNEL=chrome fora do Windows
npm run test:lighthouse  # Lighthouse no celular (4G lento) e no desktop, com metas mínimas
npm run check:design     # lint de design (tasteskill) + detector (Impeccable), se as skills estiverem instaladas
```

## Estrutura

```
src/
  main.tsx                 ponto de entrada (CSS global antes dos módulos)
  App.tsx                  provedores + rotas (react-router)
  pages/Inicio.tsx         a página inicial: cabeçalho, seções e rodapé
  sections/                uma seção por arquivo, cada uma com o seu .module.css
  components/              Cabecalho, Rodape, Marca, ContactDialog, Icon, ui/Fragmentos (telas de sistema)
  data/pagina.ts           textos da página (edite o conteúdo aqui)
  data/projetos.ts         projetos de exemplo e as telas de cada um
  data/fotos.ts            fotos de uso livre, srcset e créditos
  styles/global.css        só fontes, tokens, base e utilitários
  hooks/                   destaque da seção visível, entrada ao rolar
  lib/                     preferências de movimento, carregamento sob demanda de páginas
public/fonts/              Inter e Plus Jakarta Sans (OFL), subconjunto latino
e2e/                       testes Playwright
scripts/                   Lighthouse com metas e checagem de design
```

**Antes de publicar:** os projetos, as telas e o contato são **exemplos**. O envio do formulário é simulado em `src/components/ContactDialog.tsx`. A lista do que trocar está em [docs/decisoes.md](docs/decisoes.md).

## Documentação de design

- [Resultado do plano](docs/auditoria/resultado.md) — medições antes e depois, crítica final, desvios e pendências
- [Auditoria de design](docs/auditoria/auditoria-design.md) — Impeccable, tasteskill e revisão de movimento, com capturas
- [Testes complementares](docs/auditoria/testes-complementares.md) — leitor de tela (árvore + axe), teclado, zoom/reflow, Lighthouse 4G, dispositivos emulados, alto contraste
- [Plano de implementação](docs/auditoria/plano-implementacao.md) — fases, tarefas, critérios de aceite e divisão de commits
- [Decisões e pendências](docs/decisoes.md) · [Roteiro de textos](docs/copy.md)
- Sistema visual: [`DESIGN.md`](../DESIGN.md) · contexto de produto: [`PRODUCT.md`](../PRODUCT.md)
