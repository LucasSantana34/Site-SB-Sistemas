# Auditoria de design — site SB Sistemas

**Data:** 11/12/2026 · **Alvo:** `sb-sistemas-react/` (build de produção, `vite preview`) · **Escopo:** página inicial completa, cabeçalho, submenu, janela de contato, modos claro e escuro, larguras de 1440, 768 e 390 px.

Este documento reúne três leituras independentes do mesmo site, cada uma com o método de uma skill:

| Skill | O que mede | Seção |
| --- | --- | --- |
| **Impeccable** (`audit`) | Qualidade técnica: acessibilidade, performance, tokens/tema, responsivo e integridade da implementação. Nota 0–20. | [§2](#2-auditoria-técnica-impeccable) |
| **tasteskill v2** (`design-taste-frontend`, revisão) | Direção visual medida no navegador real: hierarquia, enquadramento, imagens e os padrões que fazem uma página parecer "gerada". Nota estilo Awwwards. | [§3](#3-crítica-visual-tasteskill) |
| **Emil Kowalski** (`emil-design-eng`) | Movimento e interação: se cada animação deve existir, com que curva, duração e reversibilidade. | [§4](#4-revisão-de-movimento-e-interação-emil-kowalski) |

A [§5](#5-o-que-deve-mudar--consolidado) consolida tudo numa lista única e priorizada. O plano de execução está em [plano-implementacao.md](plano-implementacao.md).

---

## 1. Resumo executivo

O site é **tecnicamente sólido e visualmente genérico**. A base React está limpa, os componentes funcionam (62/62 verificações de interação passaram) e a acessibilidade tem bom esforço. O problema é outro: a página é montada quase toda com os recursos que hoje identificam um site como "feito por template" — selo em pílula acima do título, palavra do título em gradiente laranja, grade de linhas no fundo, painel falso de barras cinzas, seis cartões com ícone no topo (três vezes), numeração 01/02/03, sombras e contornos de 1px em tudo. Nenhuma foto, nenhum projeto real, nenhum dado próprio da empresa.

| Leitura | Resultado |
| --- | --- |
| Impeccable — saúde técnica | **11/20 · Aceitável** (revisada após os [testes complementares](testes-complementares.md); era 13/20) |
| Lighthouse móvel (4G) / desktop | Performance **75** / 97 · Acessibilidade 95 · Boas práticas 100 · SEO 91 |
| tasteskill — inspetor | **17 FAIL, 5 WARN** · nota geral **5,4/10** (com tetos aplicados) |
| tasteskill — lint do código | **49 FAIL, 28 WARN** |
| Detector Impeccable | 3 achados (texto em gradiente, faixa lateral de destaque, fundo de grade) |
| Emil — movimento | 14 ajustes (tabela na §4) |

**Os cinco problemas mais importantes:**

1. **Bug no celular:** o botão principal do hero corta o próprio texto em 390 px ("~~Fal~~e com um especialista"), e em telas de até ~400 px a coluna inteira do hero (título, texto e botões) é cortada à direita. É a primeira tela da página. → P0.
2. **Contraste do botão laranja:** texto branco sobre `#F26B4A` tem **3,01:1**; o mínimo WCAG AA para esse tamanho é 4,5:1. Afeta todos os botões de ação. → P1.
3. **Nada é da SB Sistemas.** Zero imagens reais; o "painel" do hero é feito de barras cinzas; os cases são marcados no código como "conteúdo de exemplo"; endereço e telefone são placeholders. Trocando o nome no logo, a página serve para qualquer software house. → bloqueia qualquer nota de design acima de 6,5.
4. **Vocabulário de template:** 9 rótulos ("eyebrows") acima dos títulos, 23 rótulos minúsculos em caixa alta espaçada, 3 grades idênticas de cartões com ícone, gradientes, sombras em repouso e 28 caixas com contorno de 1px.
5. **Sem hierarquia no primeiro screen:** o maior texto tem 64 px (4,4vw) e quebra em **3 linhas** no desktop e no celular; não há um elemento dominante. Treze tamanhos de fonte diferentes na página.

---

## 2. Auditoria técnica (Impeccable)

### 2.1 Nota de saúde

| # | Dimensão | Nota | Achado principal |
|---|---|---|---|
| 1 | Acessibilidade | **2** | Botões laranja com contraste 3,01:1; hierarquia de títulos pula níveis (`h4` antes do `h1`); alvos de toque de 33–35 px |
| 2 | Performance | **2** | Leve em bytes (173 KiB), mas no Lighthouse móvel em 4G: Performance 75, **bloqueio de 1.280 ms**, fonte do Google bloqueando ~910 ms ([testes](testes-complementares.md#4-lighthouse-rede-4g-simulada)) |
| 3 | Tema | **3** | Tokens e modo escuro existem e funcionam; 129 cores fixas fora do `:root`, concentradas nas seções escuras |
| 4 | Responsivo | **1** | Hero cortado em todos os celulares ≤ 400 px e a 320 px; cabeçalho cortado com fonte a 200%; tabela rolando de lado; hover que gruda no toque ([testes](testes-complementares.md#5-dispositivos-emulação-do-devtools)) |
| 5 | Integridade da implementação | **3** | Código coeso e bem componentizado; CSS de "camada de animação" colado no fim do arquivo redefine regras anteriores; detector aponta 3 padrões de template |
| **Total** | | **11/20** | **Aceitável — trabalho significativo necessário** (era 13/20 antes dos testes complementares) |

### 2.2 Veredito de integridade

**Aprovado com ressalvas.** A implementação expressa um sistema coerente *dentro de si*: um só arquivo de tokens, componentes pequenos, dados separados da apresentação (`src/data/content.ts`), estados acessíveis em abas, filtros e janela. O que falha é a especificidade de produto: o detector confirmou texto em gradiente (`global.css:107`), faixa de destaque lateral nos cases (`global.css:209`) e fundo de grade decorativo (`global.css:95`). Estrutura, cópia e elementos visuais são intercambiáveis com qualquer empresa do segmento.

### 2.3 Achados por severidade

Contagem: **P0: 1 · P1: 5 · P2: 7 · P3: 3**

#### P0 — bloqueante

**[P0] Hero cortado no celular (texto e botões)** — *escopo ampliado pelos [testes complementares](testes-complementares.md#1-resumo)*
- **Local:** `src/styles/global.css:102` (`.hero .wrap` com `grid-template-columns` em `fr`, que vira `1fr` no celular) + `global.css:439` (`.btns .btn{flex:1}`) + `.btn` com `white-space:nowrap; overflow:hidden` (`global.css:52`)
- **Categoria:** Responsivo · **WCAG 1.4.10** (Reflow)
- **Evidência:** em 390 px, `.btn.p.lg` tem `scrollWidth 221` × `clientWidth 169`; `.btn.g.lg` 182 × 169 ([mobile-hero-buttons.png](capturas/mobile-hero-buttons.png)). Em telas de até ~400 px (iPhone SE, Galaxy S8/S9+, 320 px), a **coluna inteira** do hero tem 354 px numa tela de 336 px e título, parágrafo e botões são cortados à direita ([dev-sheet.png](capturas/testes/dev-sheet.png)). Botões cortados em 6 de 6 celulares emulados.
- **Impacto:** a chamada principal aparece como "e com um especialista" e o título como "sem par…". A primeira tela fica quebrada exatamente onde o visitante chega.
- **Correção (validada no navegador):** `grid-template-columns: minmax(0,1fr)` na grade do hero **e** `.btns .btn{flex:1 1 auto}`. Só uma das duas não basta.
- **Comando sugerido:** `$impeccable adapt`

#### P1 — maior (violação WCAG AA ou dificuldade significativa)

**[P1] Contraste insuficiente nos botões de ação**
- **Local:** `.btn.p` (`global.css:55`), cor `--orange: #F26B4A`
- **Categoria:** Acessibilidade · **WCAG 1.4.3** (Contraste mínimo)
- **Evidência:** branco sobre `#F26B4A` = **3,01:1** (precisa 4,5:1 para 14–16 px). Afeta "Entre em contato", "Fale com um especialista" (×2) e "Enviar mensagem".
- **Correção:** fundo `#C8401A` com texto branco (**5,0:1**), mantendo `#F26B4A` como cor de destaque sobre o azul-marinho (5,92:1); ou texto azul-marinho sobre o laranja atual (**5,92:1**).
- **Comando sugerido:** `$impeccable colorize`

**[P1] Rótulos laranja ilegíveis no modo claro**
- **Local:** `.tag` (`global.css:42`), `--orange2: #E0532F` a 12,5 px
- **Categoria:** Acessibilidade · **WCAG 1.4.3**
- **Evidência:** 3,85:1 sobre branco e 3,59:1 sobre `--bg-alt`. Texto pequeno (12,5 px) e em caixa alta espaçada, o que reduz ainda mais a legibilidade.
- **Correção:** remover os rótulos (ver §3, eles também são o achado "eyebrow"); se ficarem, usar cor com ≥ 4,5:1 e ≥ 14 px.
- **Comando sugerido:** `$impeccable typeset`

**[P1] Hierarquia de títulos quebrada**
- **Local:** `Header.tsx` (submenu com `h4` "Desenvolvimento"/"Segmentos" antes do `h1`), `Footer.tsx` (`h4` depois de `h2`, pulando `h3`), `ContactDialog.tsx` (`h3` sem `h2` acima no diálogo)
- **Categoria:** Acessibilidade · **WCAG 1.3.1** (Informações e relações)
- **Impacto:** leitores de tela listam "Desenvolvimento" e "Segmentos" como os primeiros títulos da página, antes do título principal.
- **Correção:** os grupos do submenu e do rodapé não são títulos de documento: trocar por `<p>`/`<span>` com `id` e `aria-labelledby` no grupo de links; o título do diálogo vira `h2`.
- **Comando sugerido:** `$impeccable harden`

**[P1] Áreas de toque abaixo de 44 px**
- **Local:** filtros de cases (35 px de altura), links do rodapé (33 px), telefone e e-mail no rodapé (25 px), "Voltar ao topo" (30 px)
- **Categoria:** Responsivo / Acessibilidade · **WCAG 2.5.8** passa (≥ 24 px), **2.5.5 AAA / recomendação de 44 px** não
- **Correção:** `min-height:44px` nos filtros; `padding-block` nos links do rodapé.
- **Comando sugerido:** `$impeccable adapt`

**[P1] Redução de movimento apaga também o feedback útil**
- **Local:** `global.css:442-448` — `*{animation:none!important;transition:none!important}`
- **Categoria:** Acessibilidade · **WCAG 2.3.3**
- **Impacto:** quem pede menos movimento perde o indicador de progresso das abas, a troca suave de estado das abas/filtros e o retorno visual de foco/hover. Redução de movimento significa menos deslocamento, não zero feedback.
- **Correção:** remover só deslocamentos, escalas, paralaxe e loops; manter transições de opacidade/cor de até 200 ms.
- **Comando sugerido:** `$impeccable animate`

#### P2 — menor

**[P2] Abas avançam sozinhas a cada 6 s**
- **Local:** `Differentials.tsx`, `global.css:343`
- **Categoria:** Acessibilidade · **WCAG 2.2.2** (Pausar, parar, ocultar)
- **Impacto:** o conteúdo troca enquanto a pessoa lê. Pausa no hover existe, mas não há controle explícito de pausa, e pelo teclado só se para trocando de aba.
- **Correção:** remover o avanço automático (o padrão de abas já é interativo), ou adicionar botão de pausa visível.
- **Comando sugerido:** `$impeccable distill`

**[P2] Tabela de resultados rola de lado no celular**
- **Local:** `.wide` (`global.css:185`), `Results.tsx`
- **Categoria:** Responsivo
- **Evidência:** 640 px de conteúdo em 348 px visíveis; a coluna "Como chegamos lá" aparece cortada no meio da palavra ([mobile-page-01.jpg](capturas/mobile-page-01.jpg)).
- **Correção:** abaixo de 600 px, transformar cada linha num bloco empilhado (resultado → como → o que você percebe).
- **Comando sugerido:** `$impeccable adapt`

**[P2] Texto de corpo pequeno e fonte com tamanhos demais**
- **Local:** `.card p` 15,2 px, `.chip p` 14,7 px, `.kpis small` 11,2 px; 13 tamanhos na página (11–64 px)
- **Categoria:** Integridade / Tipografia
- **Correção:** escala de 5 passos (exibição, título, destaque, corpo ≥ 16 px, nota ≥ 13 px).
- **Comando sugerido:** `$impeccable typeset`

**[P2] Cores fixas fora dos tokens**
- **Local:** 129 valores `#hex`/`rgba()` fora do `:root`; os mais repetidos são `#B9C4DB`, `#AEB9D1`, `#8191B3`, `#5BD6A0`, `#FF9C7F`
- **Categoria:** Tema
- **Impacto:** as seções `.dark` têm sua própria paleta paralela, então mudar a marca exige caçar valores no arquivo.
- **Correção:** tokens de superfície escura (`--on-dark`, `--on-dark-muted`, `--success`) e um único lugar de definição.
- **Comando sugerido:** `$impeccable extract`

**[P2] Variáveis CSS escritas no elemento-pai a cada movimento do mouse**
- **Local:** `Hero.tsx` (`--gx/--gy` em `.hero`, que contém a página inteira do primeiro screen; `--rx/--ry` em `.mock`), `Cta.tsx` (`--cx/--cy`)
- **Categoria:** Performance
- **Impacto:** cada `pointermove` invalida estilos de toda a subárvore. Hoje é barato porque a árvore é pequena; cresce com o conteúdo.
- **Correção:** escrever `transform` diretamente no elemento que se move.
- **Comando sugerido:** `$impeccable optimize`

**[P2] `filter: blur()` animado por palavra no título**
- **Local:** `global.css:290`
- **Categoria:** Performance
- **Impacto:** 7 camadas com blur animado no momento do LCP; o título só fica legível depois de ~1,2 s.
- **Correção:** ver §4 (linha "Entrada do título").
- **Comando sugerido:** `$impeccable animate`

**[P2] CSS em camadas sobrepostas**
- **Local:** `global.css:277-392` redefine `.stat`, `[role=tab]`, `.case`, `.to-top` já declarados antes; `transition:all` em 3 regras
- **Categoria:** Integridade
- **Impacto:** a mesma classe tem regras em dois lugares; mudanças em uma parte são silenciosamente sobrescritas pela outra.
- **Correção:** dividir o CSS por componente (CSS Modules ou um arquivo por seção) e consolidar as regras.
- **Comando sugerido:** `$impeccable extract`

#### P3 — acabamento

- **[P3] Cabeçalho translúcido deixa títulos visíveis por trás** (`.top`, `backdrop-filter`, `global.css:64`): ao rolar, o título da seção aparece "fantasma" sob o menu ([mobile-page-01.jpg](capturas/mobile-page-01.jpg)). Fundo sólido resolve e economiza o `backdrop-filter`. → `$impeccable polish`
- **[P3] Rótulo "Atendemos empresas…" encosta na borda** em 390 px (11 px da margem; o mínimo é 16). → `$impeccable adapt`
- **[P3] Números das abas com 4,39:1** (`[role=tab] span`, `#6E7EA3` sobre azul-marinho), por pouco abaixo de 4,5:1. → `$impeccable colorize`

### 2.4 Padrões sistêmicos

- **A cor de destaque é usada em dezenas de lugares** (rótulos, ícones, números, linhas, barras, bolinhas, gradientes, botões). Com tudo laranja, o botão deixa de ser "o lugar para clicar".
- **Cada bloco de conteúdo é uma caixa** com contorno de 1px + raio de 14–16 px + sombra: 28 caixas contornadas medidas.
- **Toda seção abre do mesmo jeito:** rótulo laranja em caixa alta → título → parágrafo cinza → grade. Nove vezes.
- **Valores de cor das seções escuras vivem fora dos tokens** (ver P2 acima).

### 2.5 O que está bom (manter)

- Separação conteúdo × componentes (`src/data/content.ts`) — facilita trocar textos e reutilizar dados no redesenho.
- Abas com `role=tablist`, `aria-selected`, `aria-controls` e *roving tabindex* corretos; navegação por setas funciona.
- Filtro com `aria-pressed`; diálogo nativo `<dialog>` com foco preso, `Esc` e retorno do foco.
- `:focus-visible` global e consistente; `prefers-reduced-motion` respeitado (só exagerado).
- Barra de progresso e anel animados por `transform`/`stroke-dashoffset`, não por largura.
- Rolagem com `requestAnimationFrame` e listeners passivos; `setState` só muda ao cruzar limites (Header, Process, ToTop).
- Modo claro e escuro funcionam de verdade; nenhum texto falhou contraste no modo escuro além dos botões.
- Zero erros no console; nenhuma rolagem horizontal da página inteira em 390 px.

> **Falsos positivos descartados:** o script de contraste marcou "SB Sistemas", "Soluções" e o parágrafo do CTA no modo claro com 1:1 e 1,75:1. Conferido nas capturas: esses textos ficam sobre o cabeçalho e o bloco do CTA em azul-marinho, não sobre branco — o script não enxerga fundos em gradiente nem irmãos posicionados. Os numerais vazados "01–04" (contorno sem preenchimento) também foram marcados com 1:1 pelo mesmo motivo; continuam sendo um problema, mas de estilo (§3), não de contraste.

---

## 3. Crítica visual (tasteskill)

### 3.1 Medições do inspetor (build de produção)

| Medida | 1440 px | 768 px | 390 px | Referência |
| --- | --- | --- | --- | --- |
| Linhas do título principal | **3** | 2 | **3** | ≤ 2 em todas as larguras |
| Tamanho do título | 64 px (4,4vw) | 39,9 px | 38,4 px | mediana dos sites mais bem avaliados: 8,4vw |
| Tamanhos de fonte em uso | **13** | | | ≤ 5 |
| Corpo de texto | 15,2 px | | | 16–20 px |
| Imagens reais na página | **0** | | | ≥ 4 (normalmente 6–12) |
| Elementos que se movem ao carregar/rolar (medição) | 0* | | | ≥ 8 |
| Margens esquerdas distintas do texto | **12** | | | 2–3 |
| Tela | 8,4 telas · 747 palavras · 15 títulos | | | |

\* A medição "0" do inspetor acontece porque ele observa a página depois das animações de entrada terem terminado. A página tem, na verdade, **movimento demais**, não de menos — ver §4.

**FAILs do inspetor (17):** título com 3 linhas (1440 e 390), título "Do diagnóstico ao suporte…" com 3 linhas em 390, 9 rótulos acima dos títulos, numeração decorativa, 23 micro-rótulos em caixa alta, 4 gradientes, texto em gradiente, 8 sombras em repouso, botões com brilho/sombra, 5 linhas divisórias, 28 caixas contornadas, 3 grades de cartões com ícone, 0 imagens, 13 textos abaixo de 13 px, sem ponto focal no primeiro screen, página "parada" (ver nota acima), texto colado na borda no celular.

**WARNs (5):** 13 tamanhos de fonte, corpo a 15,2 px, nenhum vídeo, bordas esquerdas irregulares, uma linha rolando de lado no celular.

**Lint do código-fonte:** 49 FAIL (eyebrow ×2, sombra ×20, linha fina ×6, gradiente ×20, texto em gradiente ×1) e 28 WARN (`padStart` gerando 01/02 ×2, `ease-in` ×2, caixa contornada ×18, `backdrop-filter` ×2, `transition:all` ×3, `scale(0)` ×1).

### 3.2 Crítica da rodada (formato da skill)

```
ROUND 1 (estado atual, build de produção)
Seen in one second: um título branco e laranja ao lado de um painel azul de "dashboard" — "um site de software".
Idea (one sentence): nenhuma além da fórmula; "integração" é ilustrada por um painel genérico com barras cinzas.
Live thing: nenhum. As abas e o filtro são navegação, não algo que o visitante faz com o assunto.
Layout words by section: hero=split / faixa=marquee / desafios=grid / processo=timeline / diferenciais=split /
  resultados=table / sinais=grid / cases=grid / tecnologias=grid / faq=split / cta=banner / rodapé=sitemap
Scores: design 5 · usability 7 · creativity 4 · content 5 → overall 5,4
Caps applied: título com 3 linhas, eyebrows, 01/02/03, gradiente, sombras em repouso e linhas finas → overall ≤ 6,5;
  < 4 imagens reais → design ≤ 6,5; passe 3 falhou (página serve a qualquer concorrente) → creativity ≤ 6;
  sem "live thing" → creativity ≤ 7,5; FAIL no inspetor → overall ≤ 6,0.
Top three problems (most visible first):
1. Primeiro screen sem foco nem identidade (desktop-fold.jpg): título de 64 px em 3 linhas divide atenção com um
   painel falso do mesmo peso. → Cortar o título para 2 linhas e dobrar o tamanho; trocar o painel de barras por
   um fragmento real de sistema da SB (tela de um projeto entregue, com dados plausíveis) ou removê-lo.
2. "grid" quatro vezes e três delas com cartões idênticos com ícone (desktop-page-01/02.jpg): desafios, cases e
   tecnologias são a mesma composição. → Cada seção com composição própria: desafios como lista em tipo grande,
   cases como faixas por projeto com imagem, tecnologias como uma linha de texto.
3. Nenhuma prova real (todas as capturas): cases marcados como exemplo, contato placeholder, zero fotos.
   → Inventário de material real da SB antes de qualquer redesenho (ver plano, Fase 0).
```

### 3.3 Os 14 passes, resumidos

| Passe | Resultado |
| --- | --- |
| 1. Um segundo, depois cinco | Em 5 s dá para entender "software house que integra sistemas"; a ação é clara. Mas nada no primeiro screen é memorável. |
| 2. Desfocar | A página vira dezenas de retângulos médios parecidos; nenhuma massa domina. |
| 3. Cobrir o logo | **Falha.** Trocando "SB" por qualquer nome, a página vale para qualquer concorrente. A ideia não chega a nenhuma seção. |
| 4. Bordas | 12 margens esquerdas distintas (148, 177, 208, 233, 565, 674, 953 px…). |
| 5. Espaço e enquadramento | Margens iguais ✔; intervalos entre seções corretos ✔. Os cabeçalhos de seção (Desafios, Processo, Resultados, Tecnologias) ocupam só a metade esquerda e deixam a direita vazia em 1440 px. |
| 6. Tipo | Salto corpo → título de 4× ✔, mas 13 tamanhos e título com palavra órfã ("a operação" na 3ª linha). |
| 7. Cor | Fundo azul-marinho + tinta branca + laranja. O laranja aparece em dezenas de lugares e perde a função de "clique aqui". |
| 8. Imagens | 0 fotos; um painel falso de barras cinzas; ícones de traço em quadrados coloridos. |
| 9. Repetição | grid ×4, split ×2 em sequência de padrões. |
| 10. Celular | É a versão desktop empilhada; os dois cartões brancos "Sob medida/Integrado" viram blocos soltos sem função; botões cortados. |
| 11. Preenchimento | Cartões com texto cinza pequeno (15 px) em fundo escuro; a página parece "esboço bem acabado". |
| 12. Substância | Cases sem cliente, sem resultado, sem imagem; tecnologias sem relação com projetos; FAQ com 4 perguntas curtas. |
| 13. Colisões | O cabeçalho translúcido deixa títulos aparecendo por trás; nada sobrepõe o título principal. |
| 14. Concorrente e "live thing" | Ideia falha no teste do concorrente; não há nenhuma interação feita a partir do assunto. |

### 3.4 Regras da casa violadas

| Regra | Onde |
| --- | --- |
| Título em ≤ 2 linhas | Hero (1440 e 390), "Do diagnóstico ao suporte…" (390) |
| Sem eyebrows | `.eyebrow` do hero e os 9 `.tag` acima dos `h2` |
| Sem numeração decorativa | "01–04" das abas e de "Sinais"; os números 1–4 do processo (num `<ol>` real — aceitável se mantidos como numeração da lista, mas sem círculos decorativos) |
| Sem linhas finas | Borda inferior do cabeçalho, `.strip`, barra/lateral do painel falso, rodapé |
| Sem gradientes | Fundo do hero (2 radiais + grade), brilho que segue o mouse, `.mock`, `.logo`, `.cta-box`, barra de progresso, linha do processo, faixa dos cases |
| Sem sombras em repouso | Botões, `.mock`, cartões `.stat`, `.wide`, filtros ativos, botão topo |
| Sem micro-rótulos em caixa alta | `.tag`, `.strip p`, `th`, `.kpis small`, `.case small`, `footer h4`, `.drop h4` |
| Sem cartões com ícone no topo | Desafios, cases, tecnologias |
| Sem vidro | `.top` com `backdrop-filter` |
| Sem painel falso de barras | `.mock` com `.rows` e gráfico decorativo |
| Sem palavra destacada no título | "sem parar a operação" em laranja com gradiente |

### 3.5 As três mudanças que mais movem a página

1. **Dar à página material próprio.** Telas reais (ou fiéis) de sistemas entregues, fotos da operação de clientes (estoque, chão de fábrica, expedição — com autorização), números reais de projetos. Sem isso, nenhum ajuste de estilo passa de 6,5.
2. **Um primeiro screen com uma coisa dominante.** Título de 2 linhas a 8–10vw, uma frase de apoio e uma ação; no lugar do painel de barras, um fragmento real de interface ou uma demonstração da ideia (ver plano: "o mesmo pedido em todos os setores").
3. **Trocar o vocabulário de template por composição.** Tirar eyebrows, gradientes, sombras, contornos e 01/02/03; cada seção com composição diferente da vizinha; um laranja só para a ação.

---

## 4. Revisão de movimento e interação (Emil Kowalski)

O site anima quase tudo: entrada de cada bloco, palavra a palavra no título, cartões flutuando sem parar, pulso "ao vivo", spinner permanente, letreiro infinito, painel 3D seguindo o mouse, botões magnéticos, holofote nos cartões, ondulação no clique, abas automáticas. Para um site institucional visto **uma vez por visitante**, entrada e algum encanto são legítimos — mas muita coisa aqui é movimento contínuo sem propósito, que compete com a leitura.

| Antes | Depois | Por quê |
| --- | --- | --- |
| Título: cada palavra com `blur(6px)` + `rotate(2deg)`, 700 ms, atraso de 60 ms por palavra (~1,2 s até ler) | Título visível imediatamente; no máximo um `opacity` + `translateY(8px)` de 300 ms no bloco inteiro | O título é o conteúdo principal; bloquear a leitura por 1,2 s e animar 7 camadas com `filter` atrasa o LCP |
| `.reveal` com 800 ms e deslocamento de 24–36 px (inclusive lateral ±36 px) | 400–500 ms, `translateY(12–16px)`, sempre vertical, `--ease-out: cubic-bezier(.23,1,.32,1)` | Entradas laterais em colunas opostas "puxam" o olho para fora; 800 ms faz a página parecer lenta |
| Escalonamento de 90 ms entre irmãos | 50–60 ms | Escalonamento longo deixa a última peça esperando |
| `.stat` flutuando com `float 6s infinite` + `.live` pulsando + `.sync i` girando + `shimmer` | Nenhum loop contínuo; no máximo um único indicador "ao vivo" | Movimento perpétuo sem informação nova vira ruído periférico e cansa |
| `.ripple` partindo de `scale(0)`, 600 ms | Remover a ondulação; usar `transform: scale(.97)` no `:active` (120–160 ms) | Nada nasce do zero; ondulação é idioma do Material Design e destoa da marca. O `:active` dá a mesma resposta tátil |
| Nenhum estado `:active` nos botões | `.btn:active{transform:scale(.97)}` com `transition: transform 160ms ease-out` | Botões precisam "ouvir" o toque |
| `.case.out` com `ease-in` 220 ms | `ease-out` 150 ms, só opacidade | `ease-in` atrasa o início exatamente quando o usuário está olhando |
| FAQ: fecha com `ease-in` 260 ms animando `height` via WAAPI | `grid-template-rows: 0fr → 1fr` (ou `::details-content` + `interpolate-size`) com `ease-out` 200 ms | Animar `height` dispara layout a cada quadro; `ease-in` faz o fechamento parecer travado |
| `transition: all` em abas, filtros e `.step-n` | Propriedades explícitas: `color, background-color, transform` | `all` anima o que não deveria (incluindo `box-shadow` e `border`) e é imprevisível |
| `.card:hover`/`.btn.p:hover` com `translateY` sem `@media (hover:hover)` | Envolver todos os hovers com deslocamento em `@media (hover: hover) and (pointer: fine)` | No toque, o hover "gruda" depois do tap |
| Painel 3D e botões magnéticos atualizados direto pela posição do mouse | Remover os botões magnéticos; se o painel 3D ficar, interpolar com mola (Motion `useSpring`, `stiffness 100, damping 15`) ou retirar | Movimento atrelado 1:1 ao mouse parece artificial; botão que foge do cursor atrapalha a mira (inclusive no "Enviar" do formulário) |
| Abas avançando sozinhas a cada 6 s com barra de progresso | Abas estáticas; a troca de painel com `opacity` 150 ms | Trocar conteúdo enquanto a pessoa lê é hostil; a animação de progresso cria urgência falsa |
| Brilho do CTA e do hero seguindo o cursor (gradientes radiais) | Remover | Decoração de alta frequência sobre conteúdo; também é gradiente (§3) |
| Redução de movimento: `animation:none!important; transition:none!important` em tudo | Remover só deslocamento/escala/loops; manter `opacity`/`color` ≤ 200 ms | "Menos movimento" ≠ "nenhum feedback" |

**O que já está certo e deve ficar:** submenu entra com `translateY(-6px)` + `opacity` em 180 ms `ease-out` (duração e curva corretas); a janela de contato aparece centralizada (modal mantém `transform-origin: center`, como deve); a barra de progresso e o anel usam `transform`/`stroke-dashoffset`; o letreiro de segmentos pausa no hover e respeita a redução de movimento.

**Proposta de tokens de movimento** (para o plano):

```css
:root{
  --ease-out: cubic-bezier(.23,1,.32,1);     /* entradas, respostas */
  --ease-in-out: cubic-bezier(.77,0,.175,1); /* movimento na tela */
  --dur-press: 140ms;   /* :active */
  --dur-ui: 200ms;      /* hover, troca de aba, dropdown */
  --dur-enter: 450ms;   /* entrada de seção */
  --stagger: 55ms;
}
```

---

## 5. O que deve mudar — consolidado

Ordem: o que quebra primeiro, depois o que trava a nota, depois acabamento. A coluna "Fonte" indica quais leituras apontaram o problema.

| # | Mudança | Prioridade | Fonte | Fase do plano |
| --- | --- | --- | --- | --- |
| 1 | Corrigir corte do texto dos botões do hero no celular | P0 | Impeccable, taste (passe 13) | 1 |
| 2 | Contraste AA nos botões de ação (fundo `#C8401A` ou tinta azul-marinho) | P1 | Impeccable | 1 |
| 3 | Hierarquia de títulos (submenu, rodapé, diálogo) | P1 | Impeccable | 1 |
| 4 | Áreas de toque ≥ 44 px (filtros, rodapé) | P1 | Impeccable | 1 |
| 5 | Redução de movimento que preserva feedback | P1 | Impeccable, Emil | 2 |
| 6 | Remover avanço automático das abas | P2 | Impeccable, Emil | 2 |
| 7 | Título do hero legível de imediato; entradas mais curtas; fim dos loops contínuos | P2 | Emil, Impeccable (perf) | 2 |
| 8 | `:active` nos botões; remover ondulação, botões magnéticos e brilhos que seguem o mouse | P2 | Emil, taste | 2 |
| 9 | Hovers só com ponteiro fino; `transition` com propriedades explícitas; `ease-out` | P2 | Emil, lint | 2 |
| 10 | Tabela de resultados empilhada no celular | P2 | Impeccable, taste | 1 |
| 11 | Escala tipográfica de 5 passos; corpo ≥ 16 px; nada < 13 px | P2 | taste, Impeccable | 3 |
| 12 | Tokens para as cores das seções escuras; CSS dividido por componente | P2 | Impeccable | 3 |
| 13 | Cabeçalho com fundo sólido (sem vidro) | P3 | taste, Impeccable | 3 |
| 14 | Remover eyebrows, micro-rótulos, 01/02/03, gradientes, sombras em repouso, contornos e linhas | — (trava nota ≤ 6,5) | taste, detector | 4 |
| 15 | Título de 2 linhas, ≥ 8vw, sem palavra destacada | — (trava nota) | taste | 4 |
| 16 | Substituir painel de barras por interface real/demonstração | — (trava nota) | taste | 4 |
| 17 | Cada seção com composição própria (fim das 3 grades de cartões com ícone) | — | taste, detector | 4 |
| 18 | Material real: cases, fotos, números, contato | — (trava design ≤ 6,5 e conteúdo ≤ 6) | taste | 0 |
| 19 | Uma interação feita do assunto ("live thing") | — (trava criatividade ≤ 7,5) | taste | 4 |

Os itens **#20 a #32** (Esc nos menus, contraste das etapas, cabeçalho com fonte a 200%, `<nav>` e link de pular, "+" do FAQ, anúncio do filtro, formulário, alto contraste, letreiro, fontes, `content-visibility`, `robots.txt` e ajustes menores) vieram dos testes complementares e estão em [testes-complementares.md §7](testes-complementares.md#7-novos-itens-para-o-plano).

---

## 6. Método e reprodutibilidade

- **Build inspecionado:** `npm run build` + `vite preview` (porta 4173). Interações testadas antes, no `npm run dev` (62/62).
- **Navegador:** Microsoft Edge (Chromium) sem interface, via `playwright-core`.
- **Larguras:** 1440 × 900, 768 × 1024, 390 × 844 (com toque emulado para as medições de alvo).
- **Ferramentas:** `impeccable detect` (v4.8.0), `tasteskill lint.mjs` e `inspect.mjs`, script próprio de contraste/alvos/títulos (ratio WCAG 2.x calculado sobre a cor efetiva do fundo opaco mais próximo).
- **Testes complementares:** leitor de tela (pela árvore de acessibilidade + axe-core), teclado, zoom 200%, reflow 320 px, espaçamento de texto, Lighthouse em 4G, 9 dispositivos emulados, alto contraste e movimento reduzido estão em [testes-complementares.md](testes-complementares.md). Ainda não testado: celular físico e leitor de tela real (NVDA/VoiceOver).
- **Capturas:** [capturas/](capturas/) — `desktop-*`, `tablet-*`, `mobile-*` (inspetor, modo escuro), `light-sheet.png` (página inteira no modo claro), `mobile-hero-buttons.png`, `dialog-light.png`, `dropdown.png`.

Para repetir a inspeção depois das mudanças:

```bash
cd sb-sistemas-react
npm run build && npx vite preview --port 4173
node <tasteskill>/scripts/inspect.mjs http://localhost:4173/ --out .taste-skill/after
node <tasteskill>/scripts/lint.mjs src
<impeccable>/scripts/impeccable detect --json src
```
