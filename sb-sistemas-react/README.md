# SB Sistemas — SPA em React + TypeScript

Versão SPA do site institucional (originalmente `index.html`, `style.css` e `script.js` na raiz do repositório), feita com Vite, React e TypeScript.

## Comandos

```bash
npm install
npm run dev        # servidor de desenvolvimento
npm run build      # checagem de tipos + build de produção em dist/
npm run preview    # serve o build localmente
npm run typecheck  # apenas checagem de tipos
```

## Estrutura

```
src/
  main.tsx                 ponto de entrada
  App.tsx                  layout comum + rotas (react-router)
  pages/                   uma página por rota (Home = "/")
  data/content.ts          todos os textos e listas (edite o conteúdo aqui)
  styles/global.css        estilos do site original
  components/              Header, Footer, Icon, ContactDialog, ToTop…
  sections/                uma seção da página por arquivo
  context/                 contexto que abre a janela de contato
  hooks/                   rolagem, revelação ao rolar, efeitos de mouse
  lib/motion.ts            preferências de movimento/ponteiro
```

O envio do formulário de contato é simulado em `src/components/ContactDialog.tsx`; troque pelo envio real à sua API.

## Documentação de design

- [Auditoria de design](docs/auditoria/auditoria-design.md) — Impeccable, tasteskill e revisão de movimento, com capturas
- [Testes complementares](docs/auditoria/testes-complementares.md) — leitor de tela (árvore + axe), teclado, zoom/reflow, Lighthouse 4G, dispositivos emulados, alto contraste
- [Plano de implementação](docs/auditoria/plano-implementacao.md) — fases, tarefas, critérios de aceite e divisão de commits
