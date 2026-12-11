/*
 * Conteúdo da página inicial (roteiro em docs/copy.md).
 * Tudo marcado como EXEMPLO precisa ser trocado pelo material real da SB antes de publicar.
 */

export const nav = [
  { label: 'O problema', href: '#problema' },
  { label: 'Como trabalhamos', href: '#processo' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const abertura = {
  frase: 'Ligamos estoque, produção, vendas e financeiro para que todos os setores trabalhem com o mesmo número.',
  fatos: [
    'Sistemas sob medida',
    'Integração com o que você já usa',
    'Entregas em etapas testáveis',
    'Suporte depois da entrega',
    'Indústria, comércio e logística',
  ],
};

/** EXEMPLO: um pedido fictício que atravessa os setores. Os números fecham entre si. */
export const pedido = {
  rotulo: 'Pedido de exemplo 1042 · 40 caixas de parafuso M8',
  quantidade: 40,
  precoUnitario: 87, // R$ por caixa → 40 × 87 = 3.480
  saldoAntes: 260,
  minimo: 250,
  reposicao: 200,
};

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const setores = [
  { nome: 'Vendas', antes: 'Aguardando pedido', depois: `Pedido 1042 registrado · ${pedido.quantidade} cx` },
  { nome: 'Estoque', antes: `Saldo ${pedido.saldoAntes} cx`, depois: `Saldo ${pedido.saldoAntes - pedido.quantidade} cx · abaixo do mínimo (${pedido.minimo})` },
  { nome: 'Produção', antes: 'Sem ordens abertas', depois: `Reposição de ${pedido.reposicao} cx agendada` },
  { nome: 'Financeiro', antes: 'Nada a cobrar', depois: `Cobrança de ${brl(pedido.quantidade * pedido.precoUnitario)} emitida` },
  { nome: 'Expedição', antes: 'Doca livre', depois: 'Separação liberada na doca 2' },
];

export const problema = {
  titulo: 'Onde a operação trava',
  numero: '1 vez',
  numeroLegenda: 'é quantas vezes um dado deveria ser digitado. Hoje ele é lançado em cada setor.',
  frases: [
    'A mesma informação é lançada em mais de um lugar.',
    'Estoque, vendas e produção usam números diferentes.',
    'Para saber como está a operação, alguém monta tudo à mão.',
    'O processo vive na cabeça de quem faz, não no sistema.',
  ],
  sinaisTitulo: 'Sinais de que é hora de integrar',
  sinais: [
    'Planilhas paralelas que ninguém mantém',
    'O sistema diz uma coisa, a prateleira outra',
    'Fechamento do mês feito à mão',
    'Mais pedidos, mais retrabalho',
  ],
};

export const faixa = 'Lançado uma vez, valendo em todos os setores';

export const processo = {
  titulo: 'Como trabalhamos',
  apoio: 'Quatro etapas, com entregas que a sua equipe testa antes de seguir para a próxima.',
  etapas: [
    { nome: 'Diagnóstico', texto: 'Entendemos como a operação funciona hoje: onde a informação nasce, por onde passa e onde se perde.' },
    { nome: 'Planejamento', texto: 'Definimos escopo, integrações necessárias e prazo na proposta. Aproveitamos o que já funciona.' },
    { nome: 'Desenvolvimento', texto: 'Entregamos por partes, com histórico de quem mexeu em quê. Usamos React, Node.js, Python, SQL Server, PostgreSQL e as APIs dos sistemas que você já tem.' },
    { nome: 'Suporte', texto: 'Treinamos a equipe e seguimos por perto depois da entrega, para ajustes e novas necessidades.' },
  ],
};

export const umDado = {
  titulo: 'Um dado, todos os setores',
  fatos: ['Lançado uma vez, no setor onde nasce.', 'Atualizado em todos os outros na hora.', 'Com registro de quem mexeu e quando.'],
  acao: 'Ver projetos',
  legenda: 'Na foto, um classificador de cartões perfurados dos anos 1920: a integração antes do software.',
};

export const segmentos = ['Indústria', 'Comércio', 'Logística'] as const;
export type Segmento = (typeof segmentos)[number];

export const faq = [
  { q: 'O que são sistemas integrados?', a: 'São sistemas que trocam informação entre si automaticamente, para que um dado registrado em um setor apareça em todos os outros que precisam dele.' },
  { q: 'Preciso trocar todos os meus sistemas?', a: 'Não. Sempre que possível aproveitamos o que já funciona e conectamos às novas partes.' },
  { q: 'Quanto tempo leva um projeto?', a: 'Depende do tamanho. Combinamos o prazo na proposta e entregamos em etapas para você ir testando.' },
  { q: 'Vocês dão suporte depois da entrega?', a: 'Sim. Treinamos a equipe e continuamos disponíveis para ajustes e melhorias.' },
];

export const chamada = {
  titulo: 'Vamos olhar a sua operação?',
  apoio: 'Conte onde a informação se perde hoje e marcamos uma conversa.',
  acao: 'Fale com um especialista',
};

/* EXEMPLO: substituir pelos dados reais da empresa */
export const contato = {
  endereco: 'Seu endereço, cidade e CEP',
  telefone: { label: '(11) 00000-0000', href: 'tel:+5511000000000' },
  email: 'contato@sbsistemas.com.br',
};
