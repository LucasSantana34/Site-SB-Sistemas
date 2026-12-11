/*
 * EXEMPLO: projetos e telas fictícias para mostrar o tipo de trabalho.
 * Trocar pelos cases reais da SB (docs/decisoes.md). Os números de cada projeto fecham entre si.
 */
import type { Fragmento } from '../components/ui/Fragmentos';
import type { Segmento } from './pagina';

export type Projeto = { nome: string; segmento: Segmento; descritor: string; telas: Fragmento[] };

export const projetos: Projeto[] = [
  {
    nome: 'Controle de almoxarifado em tempo real',
    segmento: 'Indústria',
    descritor: 'entradas, saídas e mínimos',
    telas: [
      { tipo: 'tabela', titulo: 'Saldo por item', colunas: ['Item', 'Saldo', 'Mínimo'], destaque: [0, 3],
        linhas: [['Parafuso M8 (cx)', 220, 250], ['Arruela 8 mm (cx)', 1140, 600], ['Porca M8 (cx)', 310, 300], ['Rebite 4 mm (cx)', 90, 150]] },
      { tipo: 'alerta', titulo: '2 itens abaixo do mínimo', texto: 'Parafuso M8 (220 de 250) e Rebite 4 mm (90 de 150). Reposição sugerida para hoje.' },
      { tipo: 'barras', titulo: 'Saídas da semana', unidade: 'caixas',
        dados: [{ rotulo: 'seg', valor: 42 }, { rotulo: 'ter', valor: 38 }, { rotulo: 'qua', valor: 55 }, { rotulo: 'qui', valor: 47 }, { rotulo: 'sex', valor: 61 }] },
    ],
  },
  {
    nome: 'Vendas e estoque integrados',
    segmento: 'Comércio',
    descritor: 'pedido baixa o estoque',
    telas: [
      { tipo: 'status', titulo: 'Pedido 2231', passos: [{ nome: 'Recebido', hora: '10:02' }, { nome: 'Estoque reservado', hora: '10:02' }, { nome: 'Nota emitida', hora: '10:03' }, { nome: 'Separado' }] },
      { tipo: 'tabela', titulo: 'Estoque da loja', colunas: ['Produto', 'Disponível', 'Reservado'],
        linhas: [['Filtro de óleo', 34, 2], ['Pastilha de freio', 12, 4], ['Lâmpada H4', 58, 0]] },
      { tipo: 'indicador', titulo: 'Pedidos de hoje', valor: '27', detalhe: '27 com estoque baixado na hora' },
    ],
  },
  {
    nome: 'Relatórios de produção automáticos',
    segmento: 'Indústria',
    descritor: 'dados das máquinas',
    telas: [
      { tipo: 'barras', titulo: 'Peças por turno', unidade: 'peças',
        dados: [{ rotulo: 'A', valor: 1240 }, { rotulo: 'B', valor: 1180 }, { rotulo: 'C', valor: 960 }] },
      { tipo: 'tabela', titulo: 'Disponibilidade', colunas: ['Máquina', 'Hoje'], destaque: [2],
        linhas: [['Prensa 02', '96%'], ['Torno 05', '88%'], ['Solda 01', '73%']] },
      { tipo: 'indicador', titulo: 'Refugo do dia', valor: '1,8%', detalhe: '61 de 3.380 peças' },
    ],
  },
  {
    nome: 'Rastreio de entregas',
    segmento: 'Logística',
    descritor: 'status para equipe e cliente',
    telas: [
      { tipo: 'status', titulo: 'Entrega NF 5513', passos: [{ nome: 'Saiu do CD', hora: '07:30' }, { nome: 'Em rota', hora: '08:05' }, { nome: 'Entregue' }] },
      { tipo: 'tabela', titulo: 'Entregas de hoje', colunas: ['NF', 'Cidade', 'Situação'],
        linhas: [[5512, 'Campinas', 'Entregue'], [5513, 'Jundiaí', 'Em rota'], [5514, 'Sorocaba', 'Amanhã']] },
      { tipo: 'alerta', titulo: 'NF 5514 reagendada', texto: 'Cliente pediu entrega amanhã, entre 8h e 12h. Rota ajustada.' },
    ],
  },
  {
    nome: 'Catálogo e inventário de peças',
    segmento: 'Comércio',
    descritor: 'busca por código ou nome',
    telas: [
      { tipo: 'busca', consulta: 'rolamento 6203', resultados: [
        { nome: '6203-2RS', detalhe: '48 un · prateleira A3-12' },
        { nome: '6203-ZZ', detalhe: '15 un · prateleira A3-13' },
        { nome: '6203 C3', detalhe: 'sem estoque · sob encomenda' },
      ] },
      { tipo: 'barras', titulo: 'Itens por categoria', unidade: 'itens',
        dados: [{ rotulo: 'rol', valor: 312 }, { rotulo: 'ret', valor: 187 }, { rotulo: 'cor', valor: 96 }, { rotulo: 'fix', valor: 689 }] },
    ],
  },
  {
    nome: 'Painel de prazos e volumes',
    segmento: 'Logística',
    descritor: 'uma tela para a operação',
    telas: [
      { tipo: 'indicador', titulo: 'Entregas no prazo', valor: '94%', detalhe: '141 de 150 nesta semana' },
      { tipo: 'barras', titulo: 'Volumes por dia', unidade: 'volumes',
        dados: [{ rotulo: 'seg', valor: 310 }, { rotulo: 'ter', valor: 284 }, { rotulo: 'qua', valor: 352 }, { rotulo: 'qui', valor: 298 }, { rotulo: 'sex', valor: 401 }] },
      { tipo: 'tabela', titulo: 'Atrasos por rota', colunas: ['Rota', 'Atrasos'], destaque: [0],
        linhas: [['Oeste', 5], ['Norte', 3], ['Litoral', 1]] },
    ],
  },
];
