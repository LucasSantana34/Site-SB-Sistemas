/*
 * Fotografias de arquivo (domínio público) que mostram o mundo do assunto:
 * como empresas faziam "um dado valer em todos os setores" antes do software.
 * Nenhuma delas mostra a SB Sistemas, seus clientes ou sua equipe.
 * Recortadas, em tons de cinza e convertidas para WebP; créditos exibidos no rodapé.
 */
import perfuradora from '../assets/fotos/perfuradora-hollerith.webp';
import classificador from '../assets/fotos/classificador-de-cartoes.webp';
import cartao from '../assets/fotos/cartao-perfurado-1895.webp';
import escritorio from '../assets/fotos/escritorio-de-tabulacao.webp';
import expedicao from '../assets/fotos/sala-de-expedicao-1918.webp';
import embalagem from '../assets/fotos/expedicao-embalagem-1918.webp';
import perfuradora640 from '../assets/fotos/perfuradora-hollerith-640.webp';
import perfuradora1000 from '../assets/fotos/perfuradora-hollerith-1000.webp';
import classificador640 from '../assets/fotos/classificador-de-cartoes-640.webp';
import classificador1000 from '../assets/fotos/classificador-de-cartoes-1000.webp';
import cartao640 from '../assets/fotos/cartao-perfurado-1895-640.webp';
import cartao1000 from '../assets/fotos/cartao-perfurado-1895-1000.webp';
import escritorio640 from '../assets/fotos/escritorio-de-tabulacao-640.webp';
import escritorio1000 from '../assets/fotos/escritorio-de-tabulacao-1000.webp';
import expedicao640 from '../assets/fotos/sala-de-expedicao-1918-640.webp';
import expedicao1000 from '../assets/fotos/sala-de-expedicao-1918-1000.webp';
import embalagem640 from '../assets/fotos/expedicao-embalagem-1918-640.webp';

export type Foto = { src: string; srcSet: string; width: number; height: number; alt: string; credito: string; fonte: string };

/** Monta o srcset com as versões menores geradas (640 e 1000 px) e a original. */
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
    src: escritorio, srcSet: set([[escritorio640, 640], [escritorio1000, 1000], [escritorio, 1600]]), width: 1600, height: 1267,
    alt: 'Escritório com máquinas de tabulação operadas por três funcionárias',
    credito: 'Tabulating Machine Co. · Harris & Ewing, Biblioteca do Congresso dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:TABULATING_MACHINE_CO._LCCN2016861630.jpg',
  },
  expedicao: {
    src: expedicao, srcSet: set([[expedicao640, 640], [expedicao1000, 1000], [expedicao, 1363]]), width: 1363, height: 827,
    alt: 'Sala de expedição de 1918 com caixas empilhadas e caixotes de madeira',
    credito: 'Sala de expedição, 1918 · autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Industries_of_War_-_Knitted_Goods_-_Shipping_Room_-_NARA_-_31489331.jpg',
  },
  embalagem: {
    src: embalagem, srcSet: set([[embalagem640, 640], [embalagem, 902]]), width: 902, height: 602,
    alt: 'Sala de embalagem de 1918 com rolos de tecido amarrados prontos para envio',
    credito: 'Sala de embalagem e expedição, 1918 · autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Industries_of_War_-_Cloth_-_Miscellaneous_-_PACKING_AND_SHIPPING_ROOM_-_NARA_-_31487838.jpg',
  },
} satisfies Record<string, Foto>;
