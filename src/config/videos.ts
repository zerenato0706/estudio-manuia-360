import type { ImageMetadata } from 'astro';
import capaCana from '../assets/fotos/videos/jPw-hqYNonk.jpg';
import capaCafeColheita from '../assets/fotos/videos/1Oa7QDcnSEg.jpg';
import capaCafeTrator from '../assets/fotos/videos/fgReEvqUKlU.jpg';
// A hidrovia não tem capa em alta no YouTube: usa uma foto do ensaio.
import capaHidrovia from '../assets/fotos/culturas/hidrovia-tiete/hidrovia-tres-barcacas.jpg';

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

/** Trechos de captação, na ordem da galeria da página de vídeo. */
export const videos: Video[] = [
  {
    id: 'RwiukRowOws',
    titulo: 'Hidrovia Tietê-Paraná',
    descricao: 'Voo de drone sobre um comboio de barcaças no Rio Tietê. 34 s, captado em 4K.',
    capa: capaHidrovia,
    alt: 'Três barcaças em fila vistas de cima no Rio Tietê, capa do vídeo da hidrovia',
    temas: ['hidrovia-tiete'],
  },
  {
    id: 'jPw-hqYNonk',
    titulo: 'Colheita mecanizada de cana',
    descricao: 'Vista a 90° da colhedora e do transbordo trabalhando lado a lado. 36 s, captado em 4K.',
    capa: capaCana,
    alt: 'Colhedora e trator com transbordo vistos de cima na colheita de cana, capa do vídeo',
    temas: ['cana-de-acucar'],
  },
  {
    id: '1Oa7QDcnSEg',
    titulo: 'Colheita mecanizada de café',
    descricao: 'Colhedora puxada por trator entre as ruas de café. 16 s, captado em 4K.',
    capa: capaCafeColheita,
    alt: 'Colhedora laranja entre as ruas de café vista do alto, capa do vídeo',
    temas: [],
  },
  {
    id: 'fgReEvqUKlU',
    titulo: 'Trator entre ruas de café',
    descricao: 'Manutenção entre as ruas de café, com redemoinhos de poeira. 36 s, captado em 4K.',
    capa: capaCafeTrator,
    alt: 'Trator trabalhando entre ruas de café em terra vermelha, visto de cima, capa do vídeo',
    temas: [],
  },
];

export const videosDoTema = (slug: string) => videos.filter((v) => v.temas.includes(slug));
export const videoPorId = (id: string) => videos.find((v) => v.id === id);
