# Resultado da execução do plano — antes e depois

**Data:** 11/12/2026 · Fecha o [plano de implementação](plano-implementacao.md) (Fases 0 a 5). Base: [auditoria](auditoria-design.md) e [testes complementares](testes-complementares.md).

## 1. Medições lado a lado

| Medida | Antes | Depois |
| --- | --- | --- |
| **Impeccable — saúde técnica** | 11/20 (Aceitável) | **18/20 (Excelente)** |
| **tasteskill — inspetor** (1440/768/390, build de produção) | 17 FAIL · 5 WARN | **0 FAIL** · 3 WARN justificados |
| **tasteskill — lint do código** | 49 FAIL · 28 WARN | **0 FAIL** · 5 WARN justificados |
| **Detector Impeccable** | 3 achados | **0** fora da exceção documentada (fontes da marca) |
| **Lighthouse celular (4G lento, CPU 4×)** | Desempenho 75 · Acess. 95 · BP 100 · SEO 91 | **Desempenho 95** · Acess. 97* · BP 100 · **SEO 100** |
| Lighthouse desktop | 97 · 95 · 100 · 91 | **100** · 97* · 100 · **100** |
| LCP / TBT (celular) | 1,5 s / 1.280 ms | 2,4 s / **200 ms** |
| axe-core (claro, escuro, celular, janela) | 3–4 violações por estado | **0** |
| Hero no celular ≤ 400 px | texto e botões cortados | **sem cortes de 320 a 1440 px** |
| Fonte do navegador a 200% | botão do cabeçalho cortado | **menu recolhe, nada cortado** |
| Alto contraste do Windows | aba e filtro ativos invisíveis | **estados marcados** |
| Testes automatizados no projeto | nenhum | **51 testes Playwright** (desktop e celular) + Lighthouse com metas + checagem de design |
| Tamanhos de fonte na página | 13 | **5** de texto (+ o nome em exibição) |
| Imagens reais | 0 | **6 fotos de arquivo** (domínio público) + 17 telas de sistema em HTML |

\* O 97 do Lighthouse é falso positivo: ele audita sem rolar, e as seções com `content-visibility` ainda não renderizadas fazem o axe ler a cor de fundo errada nas telas de exemplo. O axe rodando no Playwright, que rola a página antes, dá **0 violações**. Detalhe em `scripts/lighthouse.mjs`.

O LCP no celular subiu de 1,5 s para 2,4 s porque a primeira tela agora tem uma fotografia grande (antes era só texto); continua na faixa "bom" do Google (≤ 2,5 s). O bloqueio caiu de 1.280 ms para 200 ms.

Capturas: [antes](capturas/) · [depois](capturas/depois/) · Lighthouse: [celular](lighthouse/depois-mobile.html), [desktop](lighthouse/depois-desktop.html).

## 2. Auditoria técnica (Impeccable) — depois

| # | Dimensão | Antes | Depois | Evidência |
|---|---|---|---|---|
| 1 | Acessibilidade | 2 | **4** | axe 0 violações nos dois temas, no celular e na janela; títulos sem saltos; `<nav>`, link de pular, Esc nos menus, foco visível em todas as paradas; reflow a 320 px; fonte a 200%; alto contraste; movimento reduzido |
| 2 | Desempenho | 2 | **4** | Lighthouse 95/100; fontes locais com preload; `srcset` em todas as fotos; `content-visibility` abaixo da dobra; CLS 0 |
| 3 | Tema | 3 | **3** | Tokens únicos em `global.css`; modo escuro completo. As telas de sistema mantêm paleta própria e clara nos dois temas (são "capturas" de um produto) |
| 4 | Responsivo | 1 | **4** | Sem rolagem lateral nem texto cortado de 320 a 1440 px; alvos ≥ 44 px; sem hover grudado; celular na horizontal |
| 5 | Integridade | 3 | **4** | CSS Modules por componente; nenhum padrão do detector além das fontes da marca, mantidas por decisão |
| **Total** | | **11/20** | **18/20 — Excelente** | |

Nenhum P0 ou P1 restante. P2/P3 em aberto: ver §6.

## 3. Crítica visual (tasteskill) — rodada final

```
ROUND 3 (build de produção, depois das correções do inspetor)
Seen in one second: o nome "SB Sistemas" enorme sobre a operadora de cartões perfurados.
Idea (one sentence): a ficha perfurada — o primeiro jeito de fazer um dado só valer em todos os setores —
  vira o quadro de blocos; cada bloco é um setor lendo o mesmo pedido.
Live thing: "Lançar um pedido de exemplo" faz o pedido 1042 atravessar Vendas, Estoque, Produção,
  Financeiro e Expedição, com números que fecham (40 × R$ 87 = R$ 3.480; 260 − 40 = 220 < 250).
Layout words by section: abertura=faixa+trilhos / problema=mosaico / faixa=letreiro /
  processo=acordeão / um dado=imagem recortada / projetos=faixas / dúvidas=bandas /
  chamada=bloco de ação / rodapé=marca em blocos
Scores: design 7,5 · usability 8 · creativity 7 · content 5 → overall 7,2
Caps applied: conteúdo ≤ 5 (contato com placeholders "Seu endereço, cidade e CEP");
  criatividade ≤ 7 (a ideia ainda serve a um concorrente direto, porque não há um case real da SB);
  nenhum teto de design (6 fotos reais, 0 FAIL, nada de eyebrow, gradiente ou sombra em repouso).
Top three problems (most visible first):
1. Conteúdo de exemplo (todas as capturas): cases, telas e contato são fictícios. Fix: material real
   da SB (docs/decisoes.md). É o que trava conteúdo e criatividade.
2. Painéis de Como trabalhamos (desktop-page-01): o texto da etapa aberta é pequeno (17 px) num campo
   de 520 px; fica a sensação de vazio na metade esquerda. Fix: subir o texto para o tamanho de frase
   quando houver o conteúdo real de cada etapa.
3. Faixa de projetos no celular (mobile-page-01): as telas rolam de lado e a última aparece cortada; é o
   blueprint, mas visitantes leem como recorte. Fix: avaliar empilhar as telas abaixo de 37,5em.
```

**Nota geral 7,2, abaixo da meta de 7,5 do plano.** O que falta não é de código: o teto de conteúdo (5) e o de criatividade (7) só sobem com material real — um case da SB no lugar do pedido de exemplo, o endereço e o telefone verdadeiros. Com isso, a estimativa é conteúdo 7 e criatividade 8, levando a nota a ~7,6.

**Avisos do inspetor mantidos, com justificativa:**
- *no-footage* — não há filmagem honesta do trabalho da SB; um vídeo genérico seria enfeite e pesaria no celular.
- *side-scroll* (768/390) — as faixas de telas dos projetos rolam de lado de propósito, com encaixe por tela (blueprint "uma faixa por projeto"); são focáveis pelo teclado.
- *card-rows* (768/390) — os blocos iguais são os cinco setores da demonstração: a igualdade é o ponto.
- *palette-terracotta* (liberado com `--allow`) — o laranja escuro `#C8401A` é a decisão da Fase 0 para os botões passarem no contraste AA com texto branco.

## 4. Movimento (Emil Kowalski) — o que ficou

| Antes | Depois |
| --- | --- |
| Título surgindo palavra a palavra com desfoque (~1,2 s) | Nome visível de imediato |
| Cartões flutuando, pulso, spinner, brilho em loop | Nenhum loop, exceto a faixa da frase (assinatura, pausa no hover, parada com movimento reduzido) |
| Ondulação, botões magnéticos, painel 3D seguindo o mouse | Removidos; `:active` com `scale(.97)` em 140 ms |
| Abas avançando sozinhas a cada 6 s | Acordeão que só muda por ação de quem lê |
| Entradas de 800 ms, laterais | Peças de cada seção sobem 20 px em 450 ms, em passos de 70 ms, uma vez |
| `ease-in`, `transition: all` | `--ease-out` e propriedades explícitas |
| Movimento reduzido apagava tudo | Sem deslocamento; esmaecimentos curtos continuam |

## 5. Desvios do plano (e por quê)

| Tarefa | O que mudou |
| --- | --- |
| 3.4 CSS por componente · 3.5 `DESIGN.md` | Feitos durante e depois da Fase 4, não antes: migrar e documentar as seções antigas que o redesenho apagaria seria trabalho jogado fora. Critérios atendidos no fim: `global.css` só com fontes, tokens, base e utilitários; cada componente com seu CSS Module; `DESIGN.md` na raiz. |
| Fase 0 — insumos ★ | Seguiu-se com **conteúdo de exemplo**, por decisão registrada em [decisoes.md](../decisoes.md); nenhuma prova inventada. |
| 4.3 — seção "proof" (logos) | Não existe: não há logos autorizados. Volta quando houver. |
| 4.4 — imagens | Fotos de **arquivo** em domínio público (Arquivo Nacional e Biblioteca do Congresso dos EUA), não fotos de clientes. Créditos no rodapé. |
| 4.5.7 — celular | Feito junto com cada seção (mesmo commit), não em commits separados. |
| Hero — faixa de links | O blueprint pedia quatro blocos de link sob o nome; o cabeçalho já tem os links, então o espaço virou a coluna dos setores da demonstração. |
| Faixa em movimento | Em telas abaixo de 56,25em a frase fica parada dentro das margens (o letreiro encostando na borda lia como texto cortado). |
| Lighthouse — meta de acessibilidade | 95 em vez de 100, pelo falso positivo explicado acima; a barreira real é o axe do Playwright (0 violações). |
| 5.5 — testes manuais | Não feitos aqui: celular físico (fora do pedido) e leitor de tela real (NVDA não instalado). |

## 6. Pendências

**Antes de publicar (dependem da SB):** cases reais, telas reais, contato real, destino do formulário, URL de produção — lista completa em [decisoes.md](../decisoes.md).

**Em aberto, menores:**
- P2 · Telas de exemplo continuam claras no modo escuro (intencional, mas vale validar).
- P3 · Texto da etapa aberta em Como trabalhamos pode crescer com o conteúdo real.
- P3 · Avaliar empilhar as telas dos projetos no celular.
- Teste manual com NVDA + Edge e VoiceOver no iPhone; teste em aparelhos físicos.

## 7. Imagens usadas (domínio público ou CC0)

| Foto | Fonte |
| --- | --- |
| Perfurador Hollerith, c. 1940 · Arquivo Nacional dos EUA | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Card_puncher_-_NARA_-_513295.jpg) |
| Classificador de cartões · Harris & Ewing, Biblioteca do Congresso | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Card_sorter_for_tabulating_machine_LCCN2016877177.jpg) |
| Cartão perfurado Hollerith, 1895 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hollerith_Punched_Card.jpg) |
| Escritório com monitores · Startup Stock Photos (CC0) | [StockSnap](https://stocksnap.io/photo/coding-programming-SCC00WCQ3I) |
| Armazém com empilhadeira, 2021 · Departamento de Agricultura dos EUA | [Flickr](https://www.flickr.com/photos/usdagov/51722991674/) |
| Esteiras de um centro de distribuição · rawpixel (CC0) | [rawpixel](https://www.rawpixel.com/image/5924919/photo-image-public-domain-free-box) |
| Painel de indicadores · Serpstat (CC0) | [StockSnap](https://stocksnap.io/photo/seo-computer-959IURDRGJ) |
| Código na tela · Luca Bravo (CC0) | [StockSnap](https://stocksnap.io/photo/computer-keyboard-A28WZDTYEY) |

Em 17/12/2026 as cinco últimas entraram no site: três substituíram o escritório de tabulação e as salas de expedição e embalagem de 1918, e duas ocuparam as etapas Planejamento e Desenvolvimento, que repetiam o cartão e o perfurador da abertura; as capturas e medições deste documento são anteriores à troca.

As históricas foram recortadas (bordas e carimbos de arquivo). Todas foram convertidas para tons de cinza e WebP em 640 px e tamanho original, com 1000 px nas históricas.

## 8. Como repetir as verificações

```bash
cd sb-sistemas-react
npm run test:e2e          # 51 testes: interações, acessibilidade (axe), reflow, fonte 200%, toque
npm run test:lighthouse   # metas: desempenho ≥ 90, acessibilidade ≥ 95, boas práticas ≥ 95, SEO 100
npm run check:design      # lint da tasteskill + detector da Impeccable
```
