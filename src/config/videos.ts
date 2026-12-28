import type { ImageMetadata } from 'astro';
import capaCana from '../assets/fotos/videos/TLgEbwNYGCQ.jpg';
// Quadro do próprio vídeo, sem o texto da miniatura do YouTube.
import capaHidrovia from '../assets/fotos/videos/6znT9DJfk-E.jpg';
import capaAmendoim from '../assets/fotos/videos/GbWhRhuIcgw.jpg';
import capaCafeCaminho from '../assets/fotos/videos/RY7ghzVgIiQ.jpg';
import capaComboio from '../assets/fotos/videos/iiYDHxo4BgI.jpg';

export interface Video {
  /** ID do vídeo no YouTube (canal estudiomanuia360). */
  id: string;
  titulo: string;
  descricao: string;
  capa: ImageMetadata;
  alt: string;
  /** Páginas do portfólio (slug) onde o vídeo também aparece. */
  temas: string[];
}

/** Vídeos, na ordem da galeria da página de vídeo. */
export const videos: Video[] = [
  {
    id: 'TLgEbwNYGCQ',
    titulo: 'Cana-de-açúcar: a colheita vista do alto',
    descricao: 'Colhedora e transbordo lado a lado, no mesmo passo, no interior de São Paulo, com narração e dados da safra na tela. 66 s, captado em 4K.',
    capa: capaCana,
    alt: 'Colhedora de cana despejando no transbordo puxado por trator, na borda do canavial, vistos de cima, capa do vídeo',
    temas: ['cana-de-acucar'],
  },
  {
    id: 'RY7ghzVgIiQ',
    titulo: 'Café: o caminho da colheita',
    descricao: 'Colheita mecanizada em Batatais (SP), da entrada na linha à carreta, com narração e dados na tela. 67 s, captado em 4K.',
    capa: capaCafeCaminho,
    alt: 'Colhedora laranja e trator trabalhando sobre as linhas de café, vistos de cima, capa do vídeo',
    temas: [],
  },
  {
    id: 'GbWhRhuIcgw',
    titulo: 'Amendoim: a pulverização vista do alto',
    descricao: 'Pulverização do amendoim entre canaviais, com narração e dados da cultura na tela. 79 s, captado em 4K.',
    capa: capaAmendoim,
    alt: 'Trator com pulverizador de barras abertas avançando sobre a lavoura de amendoim, visto do alto, capa do vídeo',
    temas: ['amendoim'],
  },
  {
    id: 'iiYDHxo4BgI',
    titulo: 'Anatomia de um comboio',
    descricao: 'Um empurrador e três chatas, em dois grupos, vistos do alto no Rio Tietê, em Bariri (SP), com narração e dados na tela. 67 s, captado em 4K.',
    capa: capaComboio,
    alt: 'Empurrador e três chatas de um comboio de grãos navegando no Rio Tietê entre margens de mata, vistos de cima, capa do vídeo',
    temas: ['hidrovia-tiete'],
  },
  {
    id: '6znT9DJfk-E',
    titulo: 'Hidrovia Tietê-Paraná vista do alto',
    descricao: 'Comboios de barcaças com grãos e cana no Rio Tietê, com dados da hidrovia na tela. 82 s, captado em 4K.',
    capa: capaHidrovia,
    alt: 'Empurrador e três barcaças carregadas de cana subindo o Rio Tietê, vistos do alto, capa do vídeo da hidrovia',
    temas: ['hidrovia-tiete'],
  },
];

export const videosDoTema = (slug: string) => videos.filter((v) => v.temas.includes(slug));
/** Cana, café e comboio, na página inicial. */
export const videosHome = videos.filter((v) => ['TLgEbwNYGCQ', 'RY7ghzVgIiQ', 'iiYDHxo4BgI'].includes(v.id));
/** Amostra de agro e logística no serviço de vídeo. */
export const videosDestaque = videos.filter((v) => ['TLgEbwNYGCQ', 'iiYDHxo4BgI'].includes(v.id));
export const videoPorId = (id: string) => videos.find((v) => v.id === id);
