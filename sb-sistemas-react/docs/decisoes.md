# Decisões e pendências (Fase 0)

Registro da Fase 0 do [plano de implementação](auditoria/plano-implementacao.md).

## Decisões — 11/12/2026

| Decisão | Escolha | Observação |
| --- | --- | --- |
| Refinar ou redesenhar? | **Refinamento (Fases 1–3) e redesenho (Fase 4)** | Pedido de execução do plano completo |
| Material para o redesenho | **Seguir com conteúdo de exemplo, marcado como tal** | Confirmado pelo responsável. Nenhuma prova inventada (clientes, logos, números de negócio, depoimentos) |
| Cor dos botões de ação | **Fundo `#C8401A` + texto branco (5,0:1)**; `#F26B4A` continua como destaque | Confirmado |
| Público principal | **Donos e gestores de PMEs** (indústria, comércio, logística) | Confirmado |
| Modo claro/escuro | Segue o sistema operacional | Recomendação do plano, mantida |
| Paleta e fontes | Mantidas (azul-marinho + laranja; Plus Jakarta Sans + Inter) | Recomendação do plano, mantida |
| Contexto de produto | `PRODUCT.md` na raiz do repositório | Fatos não confirmados estão marcados como inferidos |

## Pendências da SB — trocar antes de publicar

Tudo abaixo aparece hoje no site como **exemplo**. O conteúdo fica em `src/data/content.ts`.

| ★ | Item | Status |
| --- | --- | --- |
| ★ | 3 a 6 cases reais: cliente ou segmento, problema, solução, resultado em número, ano | ⏳ pendente — exemplos no site |
| ★ | Telas reais dos sistemas entregues (anonimizadas), 1–2 por case | ⏳ pendente — telas de exemplo desenhadas em HTML |
| ★ | Endereço, telefone e e-mail reais | ⏳ pendente — placeholders |
| ★ | Destino do formulário (e-mail, API ou serviço) | ⏳ pendente — envio simulado; ver `src/components/ContactDialog.tsx` |
| | Fotos da operação de clientes, com autorização | ⏳ pendente — fotos de acervo aberto, com crédito |
| | Fotos da equipe/escritório | ⏳ pendente |
| | Números verdadeiros da empresa (anos, projetos, cidades) | ⏳ pendente — nenhum número exibido |
| | Logos de clientes autorizados | ⏳ pendente — seção de logos não existe |
| | Perguntas reais de clientes para o FAQ | ⏳ pendente — perguntas atuais mantidas |
| | URL de produção (para `robots.txt` e `sitemap.xml`) | ⏳ pendente — `https://www.sbsistemas.com.br` usado como suposição |
