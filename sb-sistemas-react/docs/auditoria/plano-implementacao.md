# Plano de implementação — design do site SB Sistemas

Base: [auditoria-design.md](auditoria-design.md) e [testes-complementares.md](testes-complementares.md) (11/12/2026). Cada tarefa cita os achados que resolve pelo número da tabela consolidada da auditoria (§5), ex.: **[#1]**.

> **Status: executado em 11/12/2026.** Medições antes e depois, crítica final, desvios e pendências em [resultado.md](resultado.md).
>
> | Fase | Situação | Verificação |
> | --- | --- | --- |
> | 0 | ✅ Decisões registradas em [decisoes.md](../decisoes.md); `PRODUCT.md` na raiz. Material real: **pendente**, seguiu-se com exemplos marcados | — |
> | 1 | ✅ Tarefas 1.1–1.16 | 31/31 critérios de aceite |
> | 2 | ✅ Tarefas 2.1–2.10 | 15/15 critérios de aceite |
> | 3 | ✅ 3.1–3.3 e 3.6–3.8 antes da Fase 4; 3.4 e 3.5 concluídas junto e depois do redesenho (ver desvios) | Lighthouse celular 75 → 96 já na Fase 3 |
> | 4 | ✅ Direção "quadro de blocos" implementada; página antiga removida | Inspetor 0 FAIL; crítica 7,2 (meta 7,5 depende de material real) |
> | 5 | ✅ 5.1–5.4 (`test:e2e`, `test:lighthouse`, `check:design`); 5.5 manual pendente | 51 testes verdes; Lighthouse dentro das metas |

## Visão geral

O trabalho se divide em dois trilhos:

- **Trilho A — Refinamento (Fases 1–3).** Corrige bugs, acessibilidade, movimento e organização do CSS **sem mudar a cara do site**. Não depende de nenhum insumo novo e pode começar já. Leva a nota técnica de 11/20 para ~17/20 e o Lighthouse móvel de 75 para ≥ 90.
- **Trilho B — Redesenho (Fase 4).** Troca o vocabulário de template por uma direção própria. É o único caminho para a página sair da faixa 5–6,5 na crítica visual, mas **depende da Fase 0** (material real da SB). Sem fotos, telas e cases reais, o redesenho só troca um template por outro.

| Fase | Objetivo | Depende de | Esforço estimado | Nota esperada ao fim |
| --- | --- | --- | --- | --- |
| 0 | Decisões e insumos | Equipe SB | 1–2 semanas (calendário) | — |
| 1 | Correções bloqueantes e AA | — | 2–3 dias | Impeccable ~14/20 |
| 2 | Movimento com propósito | Fase 1 | 1 dia | Impeccable ~15/20 |
| 3 | Sistema: tokens, tipo, CSS, desempenho | Fase 2 | 2–3 dias | Impeccable ~17/20 · Lighthouse móvel ≥ 90 |
| 4 | Redesenho (direção "quadro de blocos") | Fases 0 e 3 | 6–9 dias | taste ≥ 7,5 · 0 FAIL |
| 5 | Verificação contínua | todas | 0,5 dia + por fase | — |

**Recomendação:** executar as Fases 1–3 agora, em paralelo com a coleta da Fase 0, e só iniciar a Fase 4 quando o inventário mínimo da Fase 0 estiver completo.

**Commits:** seguindo a regra do projeto, cada tarefa abaixo vira **um ou mais commits atômicos**, um por mudança lógica (a coluna "Commits" sugere a divisão). Nunca agrupar tarefas diferentes no mesmo commit.

---

## Fase 0 — Decisões e insumos

Nada aqui é código. É o que destrava a Fase 4 e o que nenhuma ferramenta consegue inventar.

### 0.1 Decisões a tomar

| Decisão | Opções | Recomendação |
| --- | --- | --- |
| Refinar ou redesenhar? | (a) só Trilho A · (b) A agora + B depois | **(b)**. A sozinho corrige os problemas, mas a página continua genérica |
| Cor dos botões de ação | (a) fundo `#C8401A` + texto branco (5,0:1) · (b) fundo `#F26B4A` + texto azul-marinho (5,92:1) | **(a)**: preserva o laranja como "cor da marca" e o branco no botão |
| Modo claro/escuro | (a) seguir o sistema (hoje) · (b) escuro fixo · (c) seletor manual | **(a)**: já funciona; reavaliar na Fase 4 |
| Paleta e fontes | manter azul-marinho + laranja, Inter + Plus Jakarta Sans | **Manter** (a direção da Fase 4 foi sorteada com `--keep palette,type`) |

### 0.2 Inventário de material real (a SB precisa fornecer)

Mínimo para começar a Fase 4 (marcado ★):

- ★ **3 a 6 cases reais**: cliente (ou segmento, se confidencial), problema, o que foi feito, um resultado em número (ex.: "fechamento do mês caiu de 4 dias para 4 horas"), ano.
- ★ **Telas reais** de sistemas entregues (com dados anonimizados) — 1 a 2 por case. Serão reconstruídas em HTML como fragmentos de interface, então capturas simples bastam.
- ★ **Contato real**: endereço, telefone, e-mail (hoje são placeholders em `src/data/content.ts`).
- ★ **Destino do formulário**: e-mail, API ou serviço (hoje o envio é simulado).
- Fotos da operação de clientes (estoque, fábrica, expedição) **com autorização**; 4 a 8 do mesmo "tipo" de luz.
- Fotos da equipe/escritório, se quiserem rosto humano na página.
- Números da empresa que sejam verdadeiros (anos de atuação, projetos entregues, cidades atendidas).
- Logos de clientes que autorizem uso.
- Perguntas reais que os clientes fazem (para o FAQ).

### 0.3 Contexto de produto (Impeccable)

Rodar `$impeccable init` com a equipe para gerar o `PRODUCT.md` (público, tom de voz, objetivos da página, restrições). É pré-requisito da Impeccable para qualquer redesenho e evita decisões de design sem base.

**Critério de saída da Fase 0:** decisões da tabela 0.1 registradas; itens ★ entregues; `PRODUCT.md` no repositório.

---

## Fase 1 — Correções bloqueantes e acessibilidade (Trilho A)

Preserva o visual atual. Cada tarefa é pequena e isolada.

| Tarefa | Resolve | Arquivos | Mudança | Critério de aceite | Commits |
| --- | --- | --- | --- | --- | --- |
| **1.1** Hero cortado no celular | [#1] P0 | `src/styles/global.css` (`.hero .wrap`, `.split`, bloco `@media (max-width:600px)`) | `grid-template-columns: minmax(0,1fr)` nas grades do hero e da seção Diferenciais; `.btns .btn{flex:1 1 auto}` | Em 320, 336, 376 e 390 px nenhum texto do hero passa da borda; `scrollWidth ≤ clientWidth` em todos os `.btn`; em 640 px (zoom 200%) a seção Diferenciais começa dentro da margem | 2 (grade; botões) |
| **1.2** Contraste dos botões de ação | [#2] P1 | `global.css` (`:root`, `.btn.p`, `.btn.p:hover`) | Novo token `--accent-fill:#C8401A` (hover `#B93A15`); `.btn.p` usa `--accent-fill`; `--orange` continua para destaques sobre fundo escuro | Contraste ≥ 4,5:1 em todos os `.btn.p` nos dois modos | 1 (token + uso) |
| **1.3** Títulos fora da hierarquia | [#3] P1 | `Header.tsx`, `Footer.tsx`, `ContactDialog.tsx`, `global.css` | Grupos do submenu e rodapé: `h4` → `<p class="group-title" id=…>` + `aria-labelledby` no contêiner dos links; título do diálogo `h3` → `h2` (estilo mantido via classe) | Esboço de títulos começa no `h1`; nenhum nível pulado; visual idêntico | 3 (um por componente) |
| **1.4** Áreas de toque | [#4] P1 | `global.css` (`.filters button`, `footer a`, `.contact a`, `.bottom a`) | `min-height:44px` / `padding-block` | Nenhum alvo interativo < 44 px fora do texto corrido, medido em 390 px | 1 |
| **1.5** Tabela de resultados no celular | [#10] P2 | `Results.tsx`, `global.css` | Abaixo de 600 px, cada `tr` vira bloco empilhado com rótulos (`data-label` + `::before`) | Sem rolagem lateral em `.wide` a 390 px; leitor de tela ainda lê como tabela | 1 |
| **1.6** Rótulo da faixa colado na borda | P3 | `global.css` (`.strip p`) | `padding-inline: 20px` | ≥ 16 px da borda em 390 px | 1 |
| **1.7** Esc nos menus | [#20] P1 | `Header.tsx`, `global.css` | `keydown` Esc fecha submenu e menu móvel, devolve o foco ao botão e põe `aria-expanded="false"`; remover a abertura por `:focus-within` (o submenu só abre por clique/Enter) | Esc fecha os dois; Tab a partir de "Soluções" fechado vai direto para "Processo" | 2 (Esc; foco do submenu) |
| **1.8** Contraste das etapas do processo | [#21] P1 | `global.css` (`.step:not(.on)`) | Trocar `opacity:.45` do texto por destaque só no número/círculo | Título e texto de todas as etapas ≥ 4,5:1 em qualquer posição de rolagem | 1 |
| **1.9** Cabeçalho com fonte a 200% | [#22] P1 | `global.css` (`.bar`, `.brand`, `.btn.sm`) | Botão sem corte (`white-space:normal` ou largura mínima pelo conteúdo); logo com `white-space:nowrap` e menu recolhendo antes de faltar espaço | Com `html{font-size:200%}` em 1280 px, nenhum texto do cabeçalho cortado ou vazando | 1 |
| **1.10** Navegação acessível | [#23] P2 | `Header.tsx`, `Footer.tsx`, `App.tsx`, `global.css` | `<nav aria-label="Principal">` e `<nav aria-label="Rodapé">`; link "Pular para o conteúdo" visível no foco, apontando para `<main id="conteudo">` | Leitor lista 2 marcos de navegação; 1º Tab mostra o link de pular | 2 (nav; link de pular) |
| **1.11** "+" do FAQ fora da leitura | [#24] P2 | `global.css` (`summary::after`) | `content: "+" / ""` (texto alternativo vazio) ou ícone SVG `aria-hidden` | Árvore de acessibilidade das perguntas sem "+" | 1 |
| **1.12** Anúncio do filtro | [#25] P2 | `Cases.tsx` | Região `role="status"` com "N projetos de <segmento>" atualizada após filtrar | Leitor anuncia a contagem a cada troca | 1 |
| **1.13** Formulário | [#26] P2 | `ContactDialog.tsx`, `global.css` | Marcar obrigatórios no rótulo; `noValidate` + validação própria com `aria-invalid` e mensagem por `aria-describedby`; campos com `font-size:16px` | Envio vazio mostra mensagens no próprio formulário, lidas pelo leitor; nenhum campo < 16 px | 2 (validação; fonte) |
| **1.14** Alto contraste | [#27] P2 | `global.css` (`@media (forced-colors: active)`) | Aba selecionada e filtro ativo com borda/sublinhado em `Highlight`; `forced-color-adjust:none` no ponto do logo; cartões flutuantes com fundo `Canvas` | Em `forced-colors: active`, aba e filtro ativos distinguíveis; nenhum texto sobreposto | 1 |
| **1.15** Letreiro acessível | [#28] P2 | `SegmentsStrip.tsx`, `global.css` | Lista de setores lida uma vez (cópia `sr-only` sem duplicata); cor do texto com ≥ 4,5:1 no modo claro, sem `opacity` | Leitor lê os 6 setores; axe sem `color-contrast` no letreiro | 1 |
| **1.16** Ajustes menores | [#32] P3 | `App.tsx`/`Home.tsx`, `Differentials.tsx`, `global.css` | CTA dentro do `<main>`; números das abas com `aria-hidden`; botão "voltar ao topo" sem cobrir texto no celular; cabeçalho mais baixo com `@media (orientation: landscape) and (max-height: 500px)` | axe sem `region`; abas lidas sem "01"; ação principal visível no 1º screen na horizontal | 1 por ajuste (4) |

**Verificação da fase:** rodar a suíte de interações (Fase 5.1) + medição de contraste/alvos; nenhuma regressão visual além das intencionais (comparar capturas).

---

## Fase 2 — Movimento com propósito (Trilho A)

Aplica a tabela da §4 da auditoria. Ainda sem mudar a composição.

| Tarefa | Resolve | Arquivos | Mudança | Critério de aceite | Commits |
| --- | --- | --- | --- | --- | --- |
| **2.1** Tokens de movimento | base | `global.css` (`:root`) | `--ease-out`, `--ease-in-out`, `--dur-press`, `--dur-ui`, `--dur-enter`, `--stagger` (valores na auditoria §4) | Tokens definidos e usados pelas tarefas seguintes | 1 |
| **2.2** Título do hero legível de imediato | [#7] | `Hero.tsx`, `global.css` | Remover a divisão por palavra (`words()`) e o `blur`; bloco do título com `opacity` + `translateY(8px)` 300 ms | Título legível em < 300 ms; nenhum `filter` animado no carregamento | 2 (CSS; remoção do split no componente) |
| **2.3** Entradas de seção mais curtas | [#7] | `global.css` (`.reveal`), `useRevealOnScroll.ts` | 450 ms, sempre vertical 16 px, `--ease-out`; escalonamento 55 ms | Sem `data-reveal=left/right`; nenhuma entrada > 500 ms | 2 |
| **2.4** Fim dos loops contínuos | [#7] | `global.css` (`.stat`, `.live`, `.sync i`, `shimmer`) | Remover `float`, `shimmer` e o spinner permanente; manter no máximo o ponto "ao vivo" | Em repouso, só o letreiro de segmentos se move | 1 |
| **2.5** Resposta ao toque | [#8] | `global.css`, `usePointerEffects.ts` | `.btn:active{transform:scale(.97)}`; remover a ondulação (código e CSS) | Sem `.ripple`; botões encolhem ao pressionar | 2 (adicionar `:active`; remover ondulação) |
| **2.6** Efeitos que seguem o mouse | [#8] | `useMagnetic.ts`, `Hero.tsx`, `Cta.tsx`, `ContactDialog.tsx`, `global.css` | Remover botões magnéticos e os brilhos do hero/CTA; painel 3D: remover ou interpolar com mola | Nenhuma variável CSS escrita em contêiner-pai por `pointermove` | 3 (magnético; brilhos; painel) |
| **2.7** Abas sem avanço automático | [#6] | `Differentials.tsx`, `global.css` | Remover `auto`, `paused`, `onAnimationEnd`, IntersectionObserver e `tabprog`; troca de painel com `opacity` 150 ms | Painel só troca por ação do usuário; setas continuam funcionando | 1 |
| **2.8** Curvas, durações e `transition` explícitas | [#9] | `global.css` (`.case.out`, `[role=tab]`, `.filters button`, `.step-n`), `Faq.tsx` | `ease-in` → `--ease-out`; `transition:all` → propriedades nomeadas; FAQ com `grid-template-rows` em vez de `height` | Lint sem `ease-in`, `transition-all`, `scale-zero` | 3 (filtro; transições; FAQ) |
| **2.9** Hover só com ponteiro fino | [#9] | `global.css` | Envolver hovers com `transform` em `@media (hover:hover) and (pointer:fine)` | Em toque emulado, nenhum cartão fica "levantado" depois do tap | 1 |
| **2.10** Redução de movimento útil | [#5] P1 | `global.css` (`@media (prefers-reduced-motion)`) | Trocar o corte global por regras: sem deslocamento/escala/loops, mantendo `opacity`/`color` ≤ 200 ms | Com `reduce`, troca de aba e filtro ainda tem transição de opacidade; nada se desloca | 1 |

---

## Fase 3 — Sistema: tokens, tipografia e CSS (Trilho A)

Prepara o terreno para a Fase 4 — é aqui que o CSS deixa de ser um arquivo único de 448 linhas.

| Tarefa | Resolve | Arquivos | Mudança | Critério de aceite | Commits |
| --- | --- | --- | --- | --- | --- |
| **3.1** Tokens das seções escuras | [#12] | `global.css` | `--on-dark`, `--on-dark-muted`, `--on-dark-subtle`, `--success`, `--accent-soft`; substituir os 129 valores fixos | ≤ 10 cores fora do `:root` (só as de conteúdo, ex. gráfico) | 2 (criar tokens; substituir usos) |
| **3.2** Escala tipográfica de 5 passos | [#11] | `global.css` | `--step-display`, `--step-h2`, `--step-lead`, `--step-body` (≥ 16 px), `--step-small` (≥ 13 px), fluidos com `clamp()` | Inspetor: ≤ 6 tamanhos; corpo ≥ 16 px; nenhum texto < 13 px | 2 (tokens; aplicação) |
| **3.3** Cabeçalho sólido | [#13] | `global.css` (`.top`) | Fundo opaco `var(--navy)`, sem `backdrop-filter`, sem borda inferior | Títulos não aparecem por trás do cabeçalho | 1 |
| **3.4** CSS por componente | [#12] | `src/styles/*`, `src/components/*`, `src/sections/*` | Migrar para CSS Modules (suporte nativo do Vite): `global.css` fica com reset, tokens e utilitários; cada componente importa o seu `.module.css`; consolidar as regras duplicadas (`.stat`, `[role=tab]`, `.case`, `.to-top`) | Nenhuma classe definida em dois arquivos; visual idêntico (diferença de captura ≈ 0) | 1 por componente/seção (~14) |
| **3.5** Documentar o sistema | — | `DESIGN.md` (raiz do app) | `$impeccable document` gera o `DESIGN.md` a partir do código já limpo | `DESIGN.md` no repositório, coerente com os tokens | 1 |
| **3.6** Fontes no próprio site | [#29] | `index.html`, `src/styles/`, `package.json` | Trocar o CSS do Google Fonts por `@fontsource-variable/inter` e `@fontsource/plus-jakarta-sans` (só os pesos usados), com `preload` dos 2 arquivos do primeiro screen | Lighthouse móvel sem "render-blocking" de fonte; FCP ≤ 1,0 s no perfil 4G | 2 (dependências; troca no HTML/CSS) |
| **3.7** Renderização sob demanda | [#30] | `global.css`, `App.tsx` | `content-visibility:auto` + `contain-intrinsic-size` nas seções abaixo da dobra; rotas futuras com `React.lazy()` | Lighthouse móvel: TBT < 300 ms e Performance ≥ 90; âncoras do menu continuam rolando até o lugar certo | 2 |
| **3.8** robots e sitemap | [#31] | `public/robots.txt`, `public/sitemap.xml` | Arquivos estáticos com a URL de produção | Lighthouse SEO 100 | 1 |

**Verificação do Trilho A:** reexecutar inspetor, lint e detector; a auditoria técnica deve chegar a ~17/20. A crítica visual **não** deve mudar muito — isso é esperado e é o motivo do Trilho B.

---

## Fase 4 — Redesenho (Trilho B)

Só começa com os itens ★ da Fase 0. Segue o método da tasteskill (passos 2–10) com a direção já sorteada.

### 4.1 Direção sorteada

`draw.mjs --sector agency --tone technical --keep palette,type --sections features,how-it-works,showcase,proof,work,faq,cta,footer`

Três direções oferecidas: *Type and nothing else*, *The contact sheet* e *The well-kept board*. **Escolhida: "The well-kept board" (`dense-tiles`, semente 1853342616).** *Contact sheet* exige dezenas de imagens que a SB não tem; *Type only* não tem onde mostrar o produto. O quadro de blocos combina com o assunto: um sistema integrado **é** um painel onde cada setor é um bloco ligado aos outros.

Resumo da folha de direção (reimprimir com `node <tasteskill>/scripts/draw.mjs --show`):

- Grade de 12 colunas, espaçamento de 8 px, margens de 8–12 px, **sem células vazias**; blocos em 4 tamanhos; cantos com um único raio; blocos preenchidos, nunca contornados, nunca com sombra.
- **Hero "Name band and rails":** faixa com o nome em tamanho enorme cortado nas bordas; linha de 4 links; coluna central com uma imagem grande e a frase sobre ela; trilho direito de 5 blocos de cor do escuro ao claro, o último em laranja com a ação.
- **Movimento-assinatura:** um único letreiro de texto enorme de ponta a ponta (substitui a faixa de segmentos atual).

### 4.2 A ideia (preencher na Fase 0, validar aqui)

> Nesta página, **um mesmo pedido de um cliente real** vira **o quadro de blocos: cada bloco é um setor (vendas, estoque, produção, financeiro, expedição) mostrando o mesmo dado ao mesmo tempo**.

**Teste do concorrente:** "um pedido atravessando setores" ainda serve a outro integrador. Para passar, o pedido precisa ser **de um case real da SB** (o produto, o número do pedido, os prazos e os setores daquele cliente), e o restante da página precisa continuar com os casos dela. Se a Fase 0 não trouxer um case utilizável, rever a ideia antes de construir.

**A coisa viva ("live thing"):** um botão "Registrar venda" no hero. Ao clicar, o mesmo pedido percorre os blocos em sequência: estoque baixa, produção agenda, financeiro emite a cobrança, cada um com o horário. É a promessa da empresa demonstrada em 3 segundos.
- Funciona com o polegar; acessível por teclado (`button` + região `aria-live="polite"`).
- Sem JavaScript, os blocos aparecem já no estado final.
- Respeita a redução de movimento: sem deslocamento, só troca de valor.

### 4.3 O argumento da página (seções = afirmações com prova)

| # | Afirmação | Prova | Seção (blueprint) | Substitui |
| --- | --- | --- | --- | --- |
| 1 | Integramos os setores da sua empresa sem parar a operação | O pedido percorrendo os blocos (live thing) | Hero — *Name band and rails* | Hero atual + painel falso |
| 2 | Sabemos onde dói | Os 6 desafios como blocos de conteúdos diferentes (frase, número, lista, foto) | features — *Mosaic of unlike tiles* | Grade de 6 cartões com ícone |
| 3 | Entregamos em etapas que você testa | As 4 etapas, a aberta com o que o cliente recebe | how-it-works — *Accordion of tinted panels* | Linha do tempo + abas de diferenciais (fundidas) |
| 4 | Já fizemos isso | Um case real em destaque, tela do sistema cortada em blocos | showcase — *One image across tiles* | — (novo) |
| 5 | Outros confiam | Logos ou nomes de clientes autorizados | proof — *Large marks on tiles* | Faixa "Atendemos empresas…" (se houver logos; senão a seção cai) |
| 6 | Cada projeto resolveu algo mensurável | Cases reais, uma faixa por projeto com telas e o resultado em número | work — *One strip per project* | Grade de cases com filtro (filtro mantido no trilho lateral) |
| 7 | Respondemos o que você vai perguntar | Perguntas reais, todas abertas | faq — *A band per question* | Acordeão atual |
| 8 | Falar conosco é simples | Formulário real | cta — *The action tile* | Bloco CTA com gradiente |
| — | (fechamento) | Marca em blocos, contato real | footer — *The mark, built large* | Rodapé em colunas |

**Seções que saem por não terem afirmação própria:** "Resultados" (tabela) e "Sinais de que é hora de integrar" repetem a seção 2 — seu conteúdo vira blocos dentro dela. "Tecnologias" vira uma lista curta dentro do bloco de processo ou do rodapé, não uma grade de 6 cartões.

### 4.4 Imagens

Ordem de preferência (folha de direção §5): (1) telas e fotos da SB e dos clientes → (2) fragmentos de interface reconstruídos em HTML a partir das telas reais, marcados com `data-ui` → (3) fotos de acervos abertos do mundo do cliente (indústria, armazém, logística; `assets.mjs`, com crédito) → (4) desenhos em código do próprio assunto. As fotos genéricas de cidade da folha **não** servem a este assunto e não serão usadas.

Piso do inspetor: ≥ 4 imagens reais (fragmentos de interface contam); idealmente 6–12; um vídeo em loop se existir filmagem da operação.

### 4.5 Ordem de construção

| Etapa | Entrega | Commits |
| --- | --- | --- |
| 4.5.1 | Texto completo (copy deck) em `docs/copy.md`, títulos ≤ 2 linhas (~32 caracteres), aprovado pela SB | 1 |
| 4.5.2 | Grade de blocos e tokens da direção (espaçamento, raio, tons de bloco) | 1–2 |
| 4.5.3 | Hero estático em 1440 e 390 px (ainda sem a coisa viva) | 1–2 |
| 4.5.4 | Uma seção por vez, na ordem do argumento, cada uma em seu componente | 1 por seção |
| 4.5.5 | Fragmentos de interface `data-ui` a partir das telas reais | 1 por fragmento |
| 4.5.6 | A coisa viva (pedido percorrendo os setores) + alternativa sem script | 2 |
| 4.5.7 | Celular como composição própria (2 colunas, 6 px) | 1 por seção alterada |
| 4.5.8 | Camada de movimento: letreiro-assinatura, entradas por seção, respostas em todos os controles | 2–3 |
| 4.5.9 | Remoção dos componentes e estilos que ficaram sem uso | 1 por componente |

O que **preservar** do código atual: `ContactDialog` (com o envio real ligado), `useScrollSpy`, `useScrollFrame`, `useRevealOnScroll` (ajustado), o roteamento, `src/data/content.ts` como fonte de conteúdo (reestruturado para os novos blocos).

### 4.6 Critérios de saída da Fase 4

- `inspect.mjs`: **0 FAIL** em 1440, 768 e 390 no build de produção; cada WARN justificado por escrito.
- `lint.mjs` sem FAIL; `impeccable detect` sem achados.
- Crítica escrita no formato da tasteskill (§4 de `critique.md`), no máximo 3 rodadas, **nota geral ≥ 7,5**; se não chegar, registrar o que falta.
- Auditoria Impeccable ≥ 17/20, sem P0/P1.
- Suíte de interações verde (incluindo a coisa viva).
- Todas as imagens de acervo listadas com título, autor, licença e fonte, com crédito na página.

---

## Fase 5 — Verificação contínua

| Tarefa | Detalhe | Commits |
| --- | --- | --- |
| **5.1** Trazer os testes de interação para o projeto | Mover o script usado na auditoria para `sb-sistemas-react/e2e/` com `@playwright/test` (dependência de dev), script `npm run test:e2e` | 2 (dependência; testes) |
| **5.2** Checagens de design | Scripts `npm run check:design` → lint da tasteskill + `impeccable detect`; executar antes de cada PR | 1 |
| **5.3** Antes/depois | Ao fim de cada fase, `inspect.mjs --out .taste-skill/after-faseN`; anexar a tabela de medições ao PR | — |
| **5.4** Testes complementares automatizados | Levar para `e2e/` os testes de [testes-complementares.md](testes-complementares.md): axe-core por estado, percurso de teclado, zoom/reflow/espaçamento, 9 dispositivos emulados, alto contraste; Lighthouse CI com orçamento (Performance ≥ 90 no móvel) | 3 (axe+teclado; zoom+dispositivos; Lighthouse CI) |
| **5.5** O que nenhuma ferramenta cobre | Teste manual em iPhone (Safari) e Android (Chrome) físicos (zoom ao focar campos, barra de endereço, áreas seguras); NVDA + Edge no Windows e VoiceOver no iPhone | — |

---

## Riscos e dependências

| Risco | Efeito | Mitigação |
| --- | --- | --- |
| Material real não chega (Fase 0) | Fase 4 vira troca de template, nota não passa de 6,5 | Não iniciar a Fase 4 sem os itens ★; Trilho A entrega valor sozinho |
| Cases confidenciais | Sem provas específicas | Usar segmento + números anonimizados + telas com dados fictícios plausíveis, e dizer isso na página |
| Regras da tasteskill contra identidade atual (laranja em gradiente, sombras) | Choque com quem gosta do visual atual | Decisão explícita na Fase 0 (Trilho B); o Trilho A preserva o visual |
| Migração para CSS Modules quebra estilos | Regressão visual | Um componente por commit + comparação de capturas a cada passo |
| Envio do formulário sem backend | Leads perdidos no lançamento | Item ★ da Fase 0; até lá, `mailto:` com assunto e corpo preenchidos |
