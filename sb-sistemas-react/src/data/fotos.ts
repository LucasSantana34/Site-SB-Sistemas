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

export type Foto = { src: string; width: number; height: number; alt: string; credito: string; fonte: string };

export const fotos = {
  perfuradora: {
    src: perfuradora, width: 1600, height: 1260,
    alt: 'Operadora digita dados num perfurador de cartões Hollerith, por volta de 1940',
    credito: 'Perfurador Hollerith, c. 1940 — autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Card_puncher_-_NARA_-_513295.jpg',
  },
  classificador: {
    src: classificador, width: 1600, height: 1287,
    alt: 'Homem opera um classificador que separa cartões perfurados em escaninhos numerados',
    credito: 'Classificador de cartões — Harris & Ewing, Biblioteca do Congresso dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Card_sorter_for_tabulating_machine_LCCN2016877177.jpg',
  },
  cartao: {
    src: cartao, width: 1200, height: 538,
    alt: 'Cartão perfurado de 1895: a posição de cada furo guarda um dado',
    credito: 'Cartão perfurado Hollerith, 1895 — autor desconhecido, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Hollerith_Punched_Card.jpg',
  },
  escritorio: {
    src: escritorio, width: 1600, height: 1267,
    alt: 'Escritório com máquinas de tabulação operadas por três funcionárias',
    credito: 'Tabulating Machine Co. — Harris & Ewing, Biblioteca do Congresso dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:TABULATING_MACHINE_CO._LCCN2016861630.jpg',
  },
  expedicao: {
    src: expedicao, width: 1363, height: 827,
    alt: 'Sala de expedição de 1918 com caixas empilhadas e caixotes de madeira',
    credito: 'Sala de expedição, 1918 — autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Industries_of_War_-_Knitted_Goods_-_Shipping_Room_-_NARA_-_31489331.jpg',
  },
  embalagem: {
    src: embalagem, width: 902, height: 602,
    alt: 'Sala de embalagem de 1918 com rolos de tecido amarrados prontos para envio',
    credito: 'Sala de embalagem e expedição, 1918 — autor desconhecido, Arquivo Nacional dos EUA, domínio público',
    fonte: 'https://commons.wikimedia.org/wiki/File:Industries_of_War_-_Cloth_-_Miscellaneous_-_PACKING_AND_SHIPPING_ROOM_-_NARA_-_31487838.jpg',
  },
} satisfies Record<string, Foto>;
