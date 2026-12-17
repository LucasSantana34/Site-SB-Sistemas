---
name: SB Sistemas
description: Site institucional de uma software house que integra estoque, produção, vendas e financeiro.
colors:
  ground-cool-paper: "#EEF1F6"
  tile-white: "#FFFFFF"
  tile-step-down: "#E2E7F0"
  ink-navy: "#0B1730"
  ink-muted: "#45526B"
  brand-orange: "#F26B4A"
  action-ember: "#C8401A"
  action-ember-deep: "#B93A15"
  orange-text: "#B23A16"
  navy-1-night: "#0B1730"
  navy-2-ink-blue: "#14254A"
  navy-3-ledger-blue: "#22396B"
  navy-4-punch-blue: "#3B5690"
  navy-5-card-blue: "#C9D4EA"
  on-navy-muted: "#D5DDEC"
  danger: "#B3261E"
  success-ink: "#137A4B"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 14.4vw, 13.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Plus Jakarta Sans, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  tile: "4px"
spacing:
  gap: "8px"
  gap-phone: "6px"
  edge: "12px"
  tile-padding: "24px"
  section: "clamp(48px, 7vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.action-ember}"
    textColor: "{colors.tile-white}"
    rounded: "{rounded.tile}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.action-ember-deep}"
  button-light:
    backgroundColor: "{colors.tile-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.tile}"
    padding: "12px 20px"
  button-light-hover:
    backgroundColor: "{colors.navy-5-card-blue}"
  tile:
    backgroundColor: "{colors.tile-white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.tile}"
    padding: "24px"
  tile-navy:
    backgroundColor: "{colors.navy-1-night}"
    textColor: "{colors.tile-white}"
    rounded: "{rounded.tile}"
    padding: "24px"
  input:
    backgroundColor: "{colors.ground-cool-paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.tile}"
    padding: "12px 14px"
---

<!-- Gerado pelo método `document` da Impeccable em 11/12/2026 a partir do código em sb-sistemas-react/.
     Os nomes descritivos (norte criativo, cores, regras) foram escolhidos sem uma rodada de perguntas; revise à vontade. -->

# Design System: SB Sistemas

## Overview

**Creative North Star: "O Classificador de Cartões"**

A página é um quadro de blocos encaixados, como o classificador de cartões perfurados que levava a mesma ficha a cada setor de uma empresa nos anos 1920. Cada bloco guarda uma coisa só (o nome, uma frase, um número, uma foto, uma tela de sistema), e os blocos se encaixam numa grade de 12 colunas com vãos estreitos. O ritmo vem do encaixe e das trocas de tom, não de linhas, sombras ou enfeites.

A paleta é azul-marinho com o laranja da marca. A rampa de cinco azuis, do escuro ao claro, dá ordem às coisas (setores, etapas). O laranja aparece raramente: na ação, no ponto do logo e num título por vez. As imagens são fotografias em preto e branco do mundo do assunto (os primeiros computadores de cartão perfurado e os escritórios e armazéns de hoje), sempre em blocos inteiros, nunca como fundo decorativo. As telas de sistema são fragmentos reais em HTML, não ilustrações.

Recusas confirmadas pela auditoria: rótulos acima de títulos, gradientes, texto em gradiente, sombras em repouso, contornos de 1 px, numeração 01/02/03, grades de cartões com ícone, vidro e painéis falsos de barras cinzas.

**Key Characteristics:**
- Grade de 12 colunas, vão de 8 px, bordas de 12 px, um único raio de 4 px.
- Blocos preenchidos: o tom separa as superfícies.
- Rampa de azul-marinho para ordem; laranja só para ação.
- Fotos de acervo livre em preto e branco; telas de sistema reais com dados que fecham.
- Movimento com propósito: uma faixa que corre, entradas em sequência, resposta ao toque.

## Colors

Azul-marinho profundo com um laranja quente usado com parcimônia; a rampa de azuis faz o trabalho de hierarquia.

### Primary
- **Ember de Ação** (action-ember): fundo de todo botão de ação e do bloco de ação; com texto branco dá 5,0:1.
- **Laranja da Marca** (brand-orange): o ponto do logo, marcas de lista, a marca dos setores concluídos. Nunca como fundo de texto branco (3,0:1).

### Secondary
- **Rampa de azul-marinho** (navy-1-night → navy-5-card-blue): blocos de setor, etapas do processo e campos de cor; do escuro ao claro indica sequência.

### Neutral
- **Papel Frio** (ground-cool-paper): fundo da página no modo claro.
- **Bloco Branco** (tile-white) e **Bloco um Passo Abaixo** (tile-step-down): as duas superfícies de bloco; a troca entre elas substitui bordas.
- **Tinta Azul-Marinho** (ink-navy) e **Tinta Suave** (ink-muted): texto principal e secundário (≥ 6,3:1 em todos os fundos claros).

### Named Rules
**A Regra da Ação Única.** O laranja escuro aparece no botão de ação e em no máximo um título por tela. Se três coisas estão laranja, nenhuma é a ação.

**A Regra do Tom, não da Linha.** Superfícies se separam por um passo de tom (tile ↔ tile-step-down ↔ azul), nunca por contorno ou sombra.

## Typography

**Display Font:** Plus Jakarta Sans (com Inter e system-ui)
**Body Font:** Inter (com system-ui)

**Character:** Um grotesco geométrico pesado para o nome e os títulos, apertado em -0,03 a -0,04em, e um texto neutro e legível para o corpo. As duas são fontes da marca, hospedadas no site.

### Hierarchy
- **Display** (800, clamp 72–220px, 1): o nome da empresa na faixa de abertura, uma linha só.
- **Headline** (800, clamp 36–60px, 1): títulos de seção, no máximo duas linhas.
- **Title** (700, clamp 24–32px, 1,2): frases de bloco, perguntas, fatos.
- **Body** (400, 17px, 1,55): texto corrido, respostas, até ~60ch.
- **Label** (600, 14px): nomes de setor, legendas, notas. Nunca em caixa alta espaçada.

### Named Rules
**A Regra das Cinco Medidas.** A página usa só esses cinco tamanhos; um sexto tamanho é sinal de bloco mal resolvido.

**A Regra das Duas Linhas.** Todo título cabe em duas linhas em qualquer largura; se não cabe, corte palavras antes de diminuir a fonte.

## Layout

Quadro de 12 colunas com vão de 8 px (6 px no celular) e bordas de 12 px (8 px no celular). Blocos usam poucos tamanhos (6×3, 3×3, 6×5, 3×2 em linhas de 96 px) e enchem a grade sem células vazias. Entre seções, um respiro maior que qualquer vão interno (48–112 px). Abaixo de 64em o quadro passa a 2 colunas visuais nas seções que dependem de quadrados; abaixo de 37,5em a grade inteira vira 2 colunas. Os pontos de quebra são em em, para acompanhar a fonte do navegador.

## Elevation & Depth

Plano por padrão. A profundidade vem do tom: fundo, bloco branco, bloco um passo abaixo e a rampa de azuis. A única sombra do sistema é a da janela de contato, que realmente flutua sobre a página.

### Shadow Vocabulary
- **Janela** (`box-shadow: 0 30px 60px -20px rgba(11,23,48,.45)`): só no diálogo de contato.

### Named Rules
**A Regra do Plano em Repouso.** Nada em repouso tem sombra; só o que está aberto por cima da página.

## Shapes

Um único raio de 4 px em blocos, botões, campos e telas. O logo é um quadrado com um círculo; o círculo laranja reaparece como marca de conclusão. Fotos e blocos ficam com cantos retos de 4 px; nada é pílula.

## Components

### Buttons
- **Shape:** quase reto (4px).
- **Primary:** fundo Ember de Ação, texto branco, 12×20 px, altura mínima de 48 px.
- **Hover / Active:** escurece para Ember Profundo; ao pressionar, encolhe para 97% em 140 ms.
- **Light:** fundo branco com tinta azul-marinho, usado sobre blocos de cor (ação da abertura, chamada final).

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** branco, um passo abaixo ou um tom da rampa.
- **Shadow Strategy:** nenhuma (ver Elevation).
- **Border:** nenhuma; no alto contraste do Windows ganham contorno do sistema.
- **Internal Padding:** 24 px (20 px no celular).

### Inputs / Fields
- **Style:** contorno de 1 px em tinta suave (3:1), fundo da página, 4 px.
- **Focus:** contorno de 2 px em Ember de Ação.
- **Error:** contorno e mensagem em vermelho de erro, ligada por aria-describedby.

### Navigation
- Barra azul-marinho fixa: marca à esquerda, quatro links em tinta clara com sublinhado laranja na seção atual, uma ação. Abaixo de 56,25em os links vão para um menu que abre e fecha com Esc.

### Telas de sistema (data-ui)
Fragmentos reais de interface em HTML (tabela, alerta, barras, linha do tempo, busca, indicador), com altura fixa de 190 px e as próprias bordas e linhas. Os dados de cada projeto fecham entre si.

## Do's and Don'ts

### Do:
- **Do** separar superfícies por tom (tile-white ↔ tile-step-down ↔ rampa de azuis).
- **Do** usar o laranja escuro só na ação e em no máximo um título por tela.
- **Do** manter títulos em até duas linhas e o corpo em 17 px.
- **Do** usar fotos de acervo livre em preto e branco, com crédito no rodapé, e telas de sistema reais com dados coerentes.
- **Do** marcar estados com forma e cor juntos (ponto laranja + texto), nunca só com cor.

### Don't:
- **Don't** pôr rótulo pequeno em caixa alta acima de títulos.
- **Don't** usar gradientes, texto em gradiente, sombras em repouso ou contornos de 1 px fora de campos e telas de sistema.
- **Don't** numerar seções ou itens com 01/02/03.
- **Don't** usar o laranja da marca (#F26B4A) como fundo de texto branco.
- **Don't** apresentar foto de acervo como se fosse cliente, equipe ou produto da SB.
