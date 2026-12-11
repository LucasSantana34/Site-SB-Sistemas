# Testes complementares — acessibilidade, zoom, desempenho e dispositivos

**Data:** 11/12/2026 · **Alvo:** build de produção (`vite preview`) · Complementa a [auditoria de design](auditoria-design.md), cobrindo o que ela listou como "não testado".

| Teste pedido | Como foi feito | Status |
| --- | --- | --- |
| Leitor de tela | Árvore de acessibilidade do Chromium (a mesma que NVDA, JAWS e Narrador leem) + axe-core 4.14 + percurso completo por teclado | ✅ feito — **sem leitor de tela real** (NVDA não está instalado). Ver limites no fim |
| Zoom de texto a 200% | Zoom da página a 200% (640×400 CSS px), reflow a 400% (320×256), fonte padrão do navegador a 200%, espaçamento de texto WCAG 1.4.12 | ✅ feito |
| Lighthouse em 4G | Lighthouse 13.8 no Edge, perfil móvel (Slow 4G: RTT 150 ms, 1,6 Mbps, CPU 4×) e desktop | ✅ feito |
| Celular | Emulação de dispositivos do DevTools (a do F12): 6 celulares, 1 tablet e 2 celulares na horizontal, com toque, DPR e user agent | ✅ feito — motor Chromium; o Safari/WebKit do iPhone não é emulado |
| Extra | Modo de alto contraste do Windows (`forced-colors`) e `prefers-reduced-motion` | ✅ feito |

---

## 1. Resumo

| Área | Resultado |
| --- | --- |
| axe-core (WCAG 2.2 AA + boas práticas) | **3–4 violações** por estado: contraste (10 a 25 elementos), ordem de títulos, conteúdo fora de marcos e região rolável sem foco (celular) |
| Lighthouse móvel (4G) | Performance **75** · Acessibilidade **95** · Boas práticas **100** · SEO **91** |
| Lighthouse desktop | Performance **97** · Acessibilidade **95** · Boas práticas **100** · SEO **91** |
| Teclado | 39 paradas de Tab; todas com anel de foco visível; nenhuma fora da tela. **Esc não fecha o submenu nem o menu móvel** |
| Zoom/reflow | Sem rolagem lateral da página, mas **texto cortado** no hero a 320 px e no cabeçalho com fonte a 200% |
| Dispositivos (9) | Tudo funciona por toque e sem erros de JavaScript. **Hero cortado em 6 de 6 celulares em pé** |
| Movimento reduzido | ✅ título e seções aparecem de imediato; letreiro parado |
| Alto contraste | Estados selecionados (aba, filtro) **somem**; cartões flutuantes sobrepõem o texto do painel |

**Agravamento do P0 da auditoria:** o problema dos botões cortados era maior do que parecia. Em celulares de até ~400 px de largura (iPhone SE, Galaxy S8 e S9+, e a 320 px), **toda a coluna de texto do hero** passa da borda direita e é cortada: o título ("sem par…"), o parágrafo e os botões ([dev-sheet.png](capturas/testes/dev-sheet.png)). A página não rola de lado porque `.hero` tem `overflow:hidden`, então o texto simplesmente some.

- **Causa confirmada por teste:** `.hero .wrap` usa `grid-template-columns: 1fr`, e `1fr` não encolhe abaixo do conteúdo mínimo da coluna. Resultado: coluna de 354 px numa tela de 336 px. Os botões, além disso, têm `flex:1` com `white-space:nowrap`.
- **Correção validada no navegador:** `grid-template-columns: minmax(0,1fr)` mais `.btns .btn{flex:1 1 auto}`. Com as duas mudanças, a coluna fica com 296 px e nenhum botão é cortado. Só a primeira não basta.

---

## 2. Leitor de tela e teclado

### 2.1 Como o leitor de tela anuncia a página

- **Idioma:** `pt-BR` ✅ (a voz certa é escolhida).
- **Título principal:** anunciado como *"Integre seus sistemas sem parar a operação, título nível 1"* ✅. A divisão em palavras animadas não atrapalha, porque o `aria-label` cobre.
- **Ilustração do hero:** *"Ilustração de um painel de gestão integrado, imagem"* ✅. O conteúdo interno não é lido.
- **Abas:** *"Diferenciais, lista de abas; 01 Sob medida, aba, selecionada"* ✅ estrutura correta. ⚠ O número "01" é lido antes de cada nome.
- **Filtros:** *"Filtrar por segmento, grupo; Todos, botão alternância, pressionado"* ✅. ✗ **A troca de filtro não é anunciada**: a grade muda e o leitor fica em silêncio (não há região `aria-live`).
- **FAQ:** ✗ cada pergunta é lida com um **"mais"** no fim (*"Preciso trocar todos os meus sistemas? mais"*), porque o "+" vem do `content` do `summary::after`.
- **Letreiro de segmentos:** ✗ está com `aria-hidden`, então quem usa leitor de tela ouve *"Atendemos empresas de diferentes setores"* e mais nada. A lista de setores não é lida.
- **Marcos:** `banner`, `main`, `contentinfo` ✅. ✗ **Não existe `<nav>`**: o menu principal e os links do rodapé não aparecem na lista de navegação do leitor. ✗ O bloco "Vamos conversar…" fica fora de qualquer marco (axe `region`).
- **Pular conteúdo:** ✗ não há link "Pular para o conteúdo". São 12 paradas de Tab no cabeçalho antes do hero, porque as 6 opções do submenu entram na ordem quando "Soluções" recebe foco (`:focus-within` abre o submenu).

Árvore completa: [arvore-acessibilidade.yml](capturas/testes/arvore-acessibilidade.yml).

### 2.2 Teclado

| Verificação | Resultado |
| --- | --- |
| Anel de foco visível em todas as 39 paradas | ✅ |
| Ordem segue a leitura | ✅ (4 "voltas" esperadas: submenu, coluna esquerda × direita do FAQ, colunas do rodapé) |
| Submenu abre com Enter/Espaço e marca `aria-expanded` | ✅ |
| **Esc fecha o submenu** | ✗ continua aberto e `aria-expanded="true"` ([kbd-submenu.png](capturas/testes/kbd-submenu.png)) |
| **Esc fecha o menu móvel** | ✗ |
| Abas por setas | ✅ |
| Janela de contato: foco entra, fica preso, Esc fecha, foco volta ao botão de origem | ✅ |
| Erro de envio vazio | ⚠ foca o campo e mostra o balão nativo ("Preencha este campo"), mas sem `aria-invalid`, sem mensagem própria e **sem indicação visual de campos obrigatórios** nos rótulos |
| Sucesso do envio anunciado (`role="status"`) | ✅ |

### 2.3 axe-core

| Estado | Violações |
| --- | --- |
| Desktop, escuro | `color-contrast` (10) · `heading-order` (1) · `region` (1) |
| Desktop, claro | `color-contrast` (25) · `heading-order` · `region` |
| Celular 390 px (com e sem menu) | `color-contrast` (9) · `heading-order` · `region` · **`scrollable-region-focusable`** (tabela `.wide`) |
| Janela de contato | `color-contrast` (2): rótulo "Contato" 4,41:1 e botão "Enviar" 3:1 |

**Contraste — o que o axe achou além da auditoria:**
- **Etapas do processo ainda não alcançadas:** com `opacity:.45`, título 4,14:1 e texto **2,5:1**. Quem não rolou até o fim da seção lê as etapas 2–4 apagadas.
- **Letreiro no modo claro:** 2,29:1 (`opacity:.55`).

---

## 3. Zoom, reflow e espaçamento de texto

| Cenário (critério WCAG) | Rolagem lateral | Problemas | Captura |
| --- | --- | --- | --- |
| Zoom 200% · 640×400 (1.4.4) | 0 | Seção "Diferenciais" começa **8 px além da borda esquerda** (mesmo problema de grade com `1fr`); cabeçalho ocupa 18% da altura | [zoom200-fold.png](capturas/testes/zoom200-fold.png) |
| Reflow 400% · 320×256 (1.4.10) | 0 | **Título, parágrafo e botões do hero cortados à direita**; cabeçalho fixo ocupa **29% da altura**; a janela de contato rola e o botão "Enviar" é alcançável ✅ | [reflow320-fold.png](capturas/testes/reflow320-fold.png), [reflow320-dialog.png](capturas/testes/reflow320-dialog.png) |
| Fonte do navegador a 200% (1.4.4) | 0 | **Botão "Entre em contato" vira "em co"**; "SB Sistemas" quebra em duas linhas e vaza do cabeçalho; 3 textos com tamanho fixo em px não crescem (número das etapas, células da tabela) | [text200-fold.png](capturas/testes/text200-fold.png) |
| Espaçamento de texto, 1440 px (1.4.12) | 0 | Nenhum texto cortado ✅ | — |
| Espaçamento de texto, 390 px (1.4.12) | 0 | Mesmos cortes do hero (causa já identificada) | [spacing-390.png](capturas/testes/spacing-390.png) |

Os cortes medidos em `.hero`, `.strip` e `.cta-box` por elementos decorativos (brilho, letreiro) são intencionais e foram descartados.

---

## 4. Lighthouse (rede 4G simulada)

Relatórios completos: [lighthouse/mobile.html](lighthouse/mobile.html) · [lighthouse/desktop.html](lighthouse/desktop.html)

| Métrica | Móvel (Slow 4G, CPU 4×) | Desktop |
| --- | --- | --- |
| Performance | **75** | 97 |
| First Contentful Paint | 1,5 s | 0,5 s |
| Largest Contentful Paint | 1,5 s (o parágrafo do hero) | 0,5 s |
| **Total Blocking Time** | **1.280 ms** ✗ | 140 ms |
| Cumulative Layout Shift | 0 ✅ | 0,008 ✅ |
| Speed Index | 2,6 s | 0,9 s |
| Peso total | 173 KiB ✅ | 173 KiB |

**O que pesa, em ordem:**

1. **Fonte do Google bloqueando a renderização: ~910 ms no móvel.** É uma folha de estilo externa com 2 famílias e 7 pesos. Hospedar as fontes no próprio site, com `preload` dos 2 arquivos do primeiro screen e menos pesos, elimina essa espera.
2. **Tempo de bloqueio de 1,28 s.** A thread principal gasta 4,1 s, dos quais 2,2 s em estilo e layout. **Testei e descartei as animações como causa:** removendo-as, o layout continua em ~2 s. O custo vem de calcular de uma vez o layout da página inteira (~1.100 nós). Com `content-visibility:auto` nas seções abaixo da dobra, o layout cai **~45%** no mesmo teste. As medições locais variam ±1 s entre execuções; confirmar num aparelho real.
3. **44 KiB de JavaScript não usado (49% do pacote).** Principalmente o react-router, ainda com uma rota só. Carregar as rotas futuras com `lazy()` mantém o custo fora da página inicial.
4. **SEO 91: `robots.txt` inválido.** Não existe o arquivo, então o servidor devolve o `index.html` no lugar (comportamento normal de SPA). Basta um `public/robots.txt` (e um `sitemap.xml`).
5. A categoria nova "Agentic Browsing" (50) pede `llms.txt` e manifesto ARD. É opcional e fica fora do escopo de design.

---

## 5. Dispositivos (emulação do DevTools)

| Dispositivo | Tela (CSS px) | Título | Ação no 1º screen | **Texto cortado** | Fonte dos campos |
| --- | --- | --- | --- | --- | --- |
| Galaxy S8 | 376×773 | 3 linhas | ✅ | **hero + botão do CTA** | 15,2 px |
| iPhone SE | 336×597 | 3 linhas | ✅ | **hero + botão do CTA** | 15,2 px |
| iPhone 13 | 406×692 | 3 linhas | ✅ | **botões do hero** | 15,2 px |
| Pixel 7 | 428×872 | 3 linhas | ✅ | **botões do hero** | 15,2 px |
| iPhone 14 Pro Max | 446×768 | 2 linhas | ✅ | **botões do hero** | 15,2 px |
| Galaxy S9+ | 336×691 | 3 linhas | ✅ | **hero + botão do CTA** | 15,2 px |
| iPad Mini | 776×1035 | 2 linhas | ✅ | — | 15,2 px |
| iPhone 13 (horizontal) | 758×346 | 2 linhas | ✗ fora da tela | — | 15,2 px |
| Pixel 7 (horizontal) | 871×364 | 2 linhas | ✗ fora da tela | — | 15,2 px |

**Por toque (todos os 9):** menu, submenu, abas, filtros, FAQ e janela de contato funcionam. A janela cabe na tela e rola quando precisa. Nenhum erro de JavaScript.

**Problemas encontrados:**
- **Hover "grudado" em 9 de 9:** depois de tocar num cartão, ele fica levantado (`transform` do `:hover`) até tocar em outro lugar. Confirma o item #9 da auditoria.
- **Campos com 15,2 px:** no Safari do iPhone, campos com fonte abaixo de 16 px fazem a página dar zoom ao focar. A emulação do Chromium não reproduz isso; o comportamento é conhecido do iOS. Correção: `font-size:16px` nos campos.
- **Botão "voltar ao topo" cobre texto** dos cartões em 4 dos 9 aparelhos (canto inferior direito).
- **Horizontal:** o cabeçalho fixo de 73 px ocupa ~21% da altura, e a ação principal fica fora do primeiro screen ([dev-sheet2.png](capturas/testes/dev-sheet2.png)).

---

## 6. Alto contraste do Windows e movimento reduzido

**Alto contraste (`forced-colors: active`)** — capturas: [forced-colors.png](capturas/testes/forced-colors.png), [forced-colors-cases.png](capturas/testes/forced-colors-cases.png), [forced-tabs.png](capturas/testes/forced-tabs.png), [forced-steps.png](capturas/testes/forced-steps.png)

- ✗ **Aba selecionada indistinguível** das outras: a seleção era feita só com fundo e `box-shadow`, que o modo remove.
- ✗ **Filtro ativo ("Todos") indistinguível** pelo mesmo motivo.
- ✗ Ponto laranja do logo some (o logo vira um quadrado vazio).
- ✗ Os cartões flutuantes "Integrado" e "Sob medida" perdem o fundo e ficam por cima do texto do painel.
- ⚠ A descendente do "g" em "Integre" é cortada pela placa de fundo da linha seguinte (entrelinha 1,05).
- ⚠ Na linha do processo, a etapa alcançada perde o destaque de cor; só o texto apagado da última etapa diferencia.
- ✅ Textos, links, botões e campos legíveis; bordas dos cartões e botões aparecem.

**Movimento reduzido (`prefers-reduced-motion: reduce`):** ✅ título visível de imediato, todas as seções visíveis sem rolar, letreiro parado. (A crítica da auditoria continua: o corte também remove o feedback útil.)

---

## 7. Novos itens para o plano

Numeração continua a da tabela consolidada da auditoria (§5). Todos foram incorporados ao [plano de implementação](plano-implementacao.md).

| # | Mudança | Prioridade | Critério WCAG |
| --- | --- | --- | --- |
| 1 (ampliado) | Hero cortado em celulares ≤ 400 px e a 320 px: `minmax(0,1fr)` na grade + `flex:1 1 auto` nos botões; mesma correção na grade da seção Diferenciais | **P0** | 1.4.10 |
| 20 | Esc fecha submenu e menu móvel e devolve `aria-expanded="false"`; submenu só abre por clique/Enter, não por `:focus-within` | P1 | 2.1.1, 1.4.13 |
| 21 | Etapas não alcançadas do processo com contraste ≥ 4,5:1 (diferenciar por cor do número, não por opacidade do texto) | P1 | 1.4.3 |
| 22 | Cabeçalho resistente a fonte 200%: sem `white-space:nowrap`/`overflow:hidden` cortando o botão; logo sem quebra | P1 | 1.4.4 |
| 23 | `<nav aria-label>` no menu e no rodapé; link "Pular para o conteúdo" | P2 | 2.4.1, 1.3.1 |
| 24 | "+" do FAQ fora da leitura (`content: "+" / ""` ou ícone SVG `aria-hidden`) | P2 | 1.3.1 |
| 25 | Resultado do filtro anunciado ("2 projetos de Indústria") em `role="status"` | P2 | 4.1.3 |
| 26 | Formulário: indicar obrigatórios no rótulo, `aria-invalid` e mensagens próprias ligadas por `aria-describedby`; campos com 16 px | P2 | 3.3.1, 3.3.2 |
| 27 | Estados selecionados visíveis em alto contraste (`@media (forced-colors: active)`: borda/sublinhado em aba e filtro ativos, `forced-color-adjust` no logo e cartões) | P2 | 1.4.11 |
| 28 | Letreiro acessível: lista de setores lida uma vez (texto `sr-only` ou lista real), contraste ≥ 4,5:1 no modo claro | P2 | 1.3.1, 1.4.3 |
| 29 | Fontes hospedadas no site, com `preload` e menos pesos | P2 | — (perf) |
| 30 | `content-visibility:auto` nas seções abaixo da dobra; rotas futuras com `lazy()` | P2 | — (perf) |
| 31 | `public/robots.txt` + `sitemap.xml` | P3 | — (SEO) |
| 32 | CTA dentro do `<main>`; números "01–04" das abas fora do nome acessível; botão "voltar ao topo" sem cobrir texto; cabeçalho menor na horizontal | P3 | 1.3.1 |

---

## 8. Limites e como reproduzir

- **Leitor de tela real não usado.** O NVDA não está instalado nesta máquina. A árvore de acessibilidade mostra *o que* é exposto ao leitor, mas não como cada leitor fala, a ordem real de navegação por títulos/marcos, nem o comportamento do modo de navegação. Antes do lançamento, fazer um passe manual com NVDA + Edge/Firefox no Windows e VoiceOver no iPhone.
- **Celular físico não usado** (por pedido). A emulação usa o motor Chromium: Safari/iOS (zoom ao focar campos, `100vh`, barra de endereço que muda de altura, áreas seguras) não é reproduzido.
- **Lighthouse é medição de laboratório** com rede e CPU simuladas; números de campo (Core Web Vitals reais) só com o site publicado.
- **Medições de layout variam** ±1 s entre execuções neste ambiente; as conclusões de desempenho usam tendências repetidas, não um número isolado.

Scripts usados (em `scratchpad`, fora do repositório): `a11y.mjs` (axe, árvore, teclado, alto contraste), `zoom.mjs` (zoom, reflow, espaçamento), `devices.mjs` (9 dispositivos), `perf*.mjs` (isolamento do custo de layout), Lighthouse via CLI. A Fase 5.1 do plano prevê trazê-los para `sb-sistemas-react/e2e/`.
