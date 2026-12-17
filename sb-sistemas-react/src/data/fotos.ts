/*
 * Fotografias de uso livre (domínio público ou CC0) que mostram o mundo do assunto:
 * os primeiros computadores, de cartão perfurado, e os escritórios e armazéns de hoje.
 * Nenhuma delas mostra a SB Sistemas, seus clientes ou sua equipe.
 * Em tons de cinza e convertidas para WebP; créditos exibidos no rodapé.
 */
import perfuradora from '../assets/fotos/perfuradora-hollerith.webp';
import classificador from '../assets/fotos/classificador-de-cartoes.webp';
import cartao from '../assets/fotos/cartao-perfurado-1895.webp';
import escritorio from '../assets/fotos/escritorio-com-monitores.webp';
import armazem from '../assets/fotos/armazem-com-empilhadeira.webp';
import esteira from '../assets/fotos/esteira-de-caixas.webp';
import painel from '../assets/fotos/painel-de-indicadores.webp';
import codigo from '../assets/fotos/codigo-na-tela.webp';
import perfuradora640 from '../assets/fotos/perfuradora-hollerith-640.webp';
import perfuradora1000 from '../assets/fotos/perfuradora-hollerith-1000.webp';
import classificador640 from '../assets/fotos/classificador-de-cartoes-640.webp';
import classificador1000 from '../assets/fotos/classificador-de-cartoes-1000.webp';
import cartao640 from '../assets/fotos/cartao-perfurado-1895-640.webp';
import cartao1000 from '../assets/fotos/cartao-perfurado-1895-1000.webp';
import escritorio640 from '../assets/fotos/escritorio-com-monitores-640.webp';
import armazem640 from '../assets/fotos/armazem-com-empilhadeira-640.webp';
import esteira640 from '../assets/fotos/esteira-de-caixas-640.webp';
import painel640 from '../assets/fotos/painel-de-indicadores-640.webp';
import codigo640 from '../assets/fotos/codigo-na-tela-640.webp';

export type Foto = { src: string; srcSet: string; width: number; height: number; alt: string; credito: string; fonte: string };

/** Monta o srcset com as versões menores geradas (640 e, nas fotos maiores, 1000 px) e a original. */
const set = (versoes: [string, number][]) => versoes.map(([u, w]) => `${u} ${w}w`).join(', ');

export const fotos = {
  perfuradora: {
    src: perfuradora, srcSet: set([[perfuradora640, 640], [perfuradora1000, 1000], [perfuradora, 1600]]), width: 1600, height: 1260,
    alt: 'Operadora digita dados num perfurador de cartões Hollerith, por volta de 1940',
    credito: 'Perfurador Hollerith, c. 1940 · autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Card_puncher_-_NARA_-_513295.jpg',
  },
  classificador: {
    src: classificador, srcSet: set([[classificador640, 640], [classificador1000, 1000], [classificador, 1600]]), width: 1600, height: 1287,
    alt: 'Homem opera um classificador que separa cartões perfurados em escaninhos numerados',
    credito: 'Classificador de cartões · Harris & Ewing, Biblioteca do Congresso dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Card_sorter_for_tabulating_machine_LCCN2016877177.jpg',
  },
  cartao: {
    src: cartao, srcSet: set([[cartao640, 640], [cartao1000, 1000], [cartao, 1200]]), width: 1200, height: 538,
    alt: 'Cartão perfurado de 1895: a posição de cada furo guarda um dado',
    credito: 'Cartão perfurado Hollerith, 1895 · autor desconhecido, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Hollerith_Punched_Card.jpg',
  },
  escritorio: {
    src: escritorio, srcSet: set([[escritorio640, 640], [escritorio, 960]]), width: 960, height: 686,
    alt: 'Pessoa analisa um sistema em dois monitores, na mesa de um escritório atual',
    credito: 'Escritório com monitores · Startup Stock Photos, StockSnap, CC0',
    fonte: 'https://stocksnap.io/photo/coding-programming-SCC00WCQ3I',
  },
  armazem: {
    src: armazem, srcSet: set([[armazem640, 640], [armazem, 1024]]), width: 1024, height: 683,
    alt: 'Empilhadeira ergue um palete entre as estantes altas de um armazém moderno',
    credito: 'Armazém com empilhadeira, 2021 · Departamento de Agricultura dos EUA, domínio público',
    fonte: 'https://www.flickr.com/photos/usdagov/51722991674/',
  },
  esteira: {
    src: esteira, srcSet: set([[esteira640, 640], [esteira, 1024]]), width: 1024, height: 768,
    alt: 'Caixas etiquetadas seguem em esteiras automatizadas de um centro de distribuição',
    credito: 'Esteiras de um centro de distribuição · rawpixel, CC0',
    fonte: 'https://www.rawpixel.com/image/5924919/photo-image-public-domain-free-box',
  },
  painel: {
    src: painel, srcSet: set([[painel640, 640], [painel, 960]]), width: 960, height: 640,
    alt: 'Painel de um sistema atual com indicadores e gráfico, num monitor de escritório',
    credito: 'Painel de indicadores · Serpstat, StockSnap, CC0',
    fonte: 'https://stocksnap.io/photo/seo-computer-959IURDRGJ',
  },
  codigo: {
    src: codigo, srcSet: set([[codigo640, 640], [codigo, 960]]), width: 960, height: 640,
    alt: 'Código de um sistema na tela de um notebook',
    credito: 'Código na tela · Luca Bravo, StockSnap, CC0',
    fonte: 'https://stocksnap.io/photo/computer-keyboard-A28WZDTYEY',
  },
} satisfies Record<string, Foto>;
