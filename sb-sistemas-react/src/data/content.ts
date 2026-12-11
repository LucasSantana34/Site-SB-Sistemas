import type { IconName } from '../components/Icon';

/* Conteúdo do site separado dos componentes: edite aqui os textos. */

export type MenuLink = { icon: IconName; title: string; desc: string; href: string };

export const solutionsMenu: { title: string; links: MenuLink[] }[] = [
  {
    title: 'Desenvolvimento',
    links: [
      { icon: 'code', title: 'Sistemas sob medida', desc: 'Software feito para o seu processo', href: '#desafios' },
      { icon: 'plug', title: 'Integração de sistemas', desc: 'ERPs, planilhas e APIs conectados', href: '#desafios' },
      { icon: 'cpu', title: 'Automação de processos', desc: 'Menos tarefas manuais', href: '#desafios' },
    ],
  },
  {
    title: 'Segmentos',
    links: [
      { icon: 'box', title: 'Indústria', desc: 'Produção e almoxarifado', href: '#cases' },
      { icon: 'cart', title: 'Comércio', desc: 'Vendas e estoque', href: '#cases' },
      { icon: 'truck', title: 'Logística', desc: 'Entregas e indicadores', href: '#cases' },
    ],
  },
];

export const navLinks = [
  { label: 'Processo', href: '#processo' },
  { label: 'Cases', href: '#cases' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Dúvidas', href: '#faq' },
];

export const heroPoints = ['Projetos sob medida', 'Entregas em etapas', 'Suporte contínuo'];

/* Troque pelos logos/segmentos dos seus clientes */
export const segments = ['Metalúrgicas', 'Indústrias', 'Comércio', 'Logística', 'Oficinas', 'Distribuidoras'];

type IconCard = { icon: IconName; title: string; text: string };

export const challenges: IconCard[] = [
  { icon: 'copy', title: 'Digitação repetida', text: 'A mesma informação é lançada em mais de um lugar, com risco de erro.' },
  { icon: 'unlink', title: 'Setores desconectados', text: 'Estoque, vendas e produção usam números diferentes.' },
  { icon: 'clock', title: 'Relatórios demorados', text: 'Para saber como está a operação, alguém precisa montar tudo à mão.' },
  { icon: 'search', title: 'Pouca rastreabilidade', text: 'Fica difícil saber quem mexeu em quê e quando.' },
  { icon: 'user', title: 'Dependência de pessoas', text: 'O processo vive na cabeça de quem faz, e não no sistema.' },
  { icon: 'trend', title: 'Crescer fica caro', text: 'Cada novo cliente ou produto exige mais trabalho manual.' },
];

export const steps = [
  { title: 'Diagnóstico', text: 'Entendemos como sua operação funciona hoje e onde estão os gargalos.' },
  { title: 'Planejamento', text: 'Definimos escopo, integrações necessárias e prazo na proposta.' },
  { title: 'Desenvolvimento em etapas', text: 'Entregamos por partes para sua equipe testar e validar.' },
  { title: 'Treinamento e suporte', text: 'Capacitamos os usuários e seguimos por perto após a entrega.' },
];

export const differentials: (IconCard & { tab: string })[] = [
  { tab: 'Sob medida', icon: 'code', title: 'Feito para o seu processo', text: 'Em vez de adaptar a empresa a um sistema pronto, construímos o sistema a partir da forma como sua equipe trabalha.' },
  { tab: 'Integração', icon: 'plug', title: 'Tudo conectado', text: 'Ligamos planilhas, bancos de dados, ERPs e equipamentos para que a informação circule sozinha entre os setores.' },
  { tab: 'Rastreabilidade', icon: 'search', title: 'Cada ação registrada', text: 'Histórico de alterações e relatórios para você saber o que aconteceu, quem fez e quando.' },
  { tab: 'Suporte', icon: 'user', title: 'Acompanhamento depois da entrega', text: 'Treinamos sua equipe e seguimos por perto para ajustes e novas necessidades.' },
];

export const results = [
  { result: 'Menos retrabalho', how: 'Dados lançados uma vez e usados por todos os setores.', perceived: 'Equipe livre para tarefas que importam.' },
  { result: 'Decisão mais rápida', how: 'Painéis e relatórios atualizados em tempo real.', perceived: 'Informação certa na hora da decisão.' },
  { result: 'Mais controle', how: 'Permissões, histórico e rastreio de cada movimentação.', perceived: 'Menos perdas e mais segurança.' },
];

export const signals = [
  { title: 'Planilhas demais', text: 'Controles paralelos que ninguém consegue manter atualizados.' },
  { title: 'Erros de estoque', text: 'O sistema diz uma coisa e a prateleira mostra outra.' },
  { title: 'Relatório manual', text: 'Todo fim de mês alguém passa dias consolidando números.' },
  { title: 'Crescimento travado', text: 'Mais pedidos significam mais gente fazendo trabalho repetitivo.' },
];

export const caseSegments = ['Indústria', 'Comércio', 'Logística'] as const;
export type CaseSegment = (typeof caseSegments)[number];

/* Conteúdo de exemplo: substitua pelos seus projetos reais */
export const cases: (IconCard & { segment: CaseSegment })[] = [
  { segment: 'Indústria', icon: 'box', title: 'Controle de almoxarifado em tempo real', text: 'Monitoração de entradas e saídas com alertas de estoque mínimo.' },
  { segment: 'Comércio', icon: 'cart', title: 'Vendas e estoque integrados', text: 'Pedido feito, estoque atualizado, sem digitar duas vezes.' },
  { segment: 'Indústria', icon: 'chart', title: 'Relatórios de produção automáticos', text: 'Dados das máquinas viram painéis prontos todo dia.' },
  { segment: 'Logística', icon: 'truck', title: 'Rastreio de entregas', text: 'Status de cada pedido visível para equipe e cliente.' },
  { segment: 'Comércio', icon: 'tag', title: 'Catálogo e inventário de peças', text: 'Cadastro digital com busca rápida por código ou nome.' },
  { segment: 'Logística', icon: 'gauge', title: 'Painel de indicadores', text: 'Prazos, volumes e atrasos reunidos em uma única tela.' },
];

export const technologies: IconCard[] = [
  { icon: 'code', title: 'Web', text: 'HTML, CSS, JavaScript, React' },
  { icon: 'server', title: 'Back end', text: 'Python, Node.js, APIs REST' },
  { icon: 'db', title: 'Bancos de dados', text: 'SQL Server, PostgreSQL, MySQL' },
  { icon: 'cpu', title: 'Automação', text: 'Python, Arduino, sensores e CLPs' },
  { icon: 'plug', title: 'Integrações', text: 'APIs, planilhas, ERPs, arquivos' },
  { icon: 'git', title: 'Versionamento', text: 'Git e GitHub' },
];

export const faq = [
  { q: 'O que são sistemas integrados?', a: 'São sistemas que trocam informação entre si automaticamente, para que um dado registrado em um setor apareça em todos os outros que precisam dele.' },
  { q: 'Preciso trocar todos os meus sistemas?', a: 'Não. Sempre que possível aproveitamos o que já funciona e conectamos às novas partes.' },
  { q: 'Quanto tempo leva um projeto?', a: 'Depende do tamanho. Combinamos o prazo na proposta e entregamos em etapas para você ir testando.' },
  { q: 'Vocês dão suporte depois da entrega?', a: 'Sim. Treinamos a equipe e continuamos disponíveis para ajustes e melhorias.' },
];

/* Substitua pelos dados reais da empresa */
export const contact = {
  address: 'Seu endereço, cidade e CEP',
  phone: { label: '(11) 00000-0000', href: 'tel:+5511000000000' },
  email: 'contato@sbsistemas.com.br',
};
