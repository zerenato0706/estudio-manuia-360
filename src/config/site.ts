/** Fonte única de dados fixos do site. Altere aqui, nunca espalhado pelas páginas. */
export const site = {
  name: 'Estúdio Manuia 360',
  url: 'https://estudiomanuia360.com.br',
  headline: 'Fotografia, vídeo e tour 360° para o agronegócio e a indústria',
  tagline: 'Foto · Vídeo · Drone · Tour 360° — Ribeirão Preto e região',
  owner: 'José Renato Slompo',
  phoneDisplay: '(16) 98219-1971',
  phoneE164: '+55-16-98219-1971',
  whatsappUrl: 'https://wa.me/5516982191971',
  email: 'contato@estudiomanuia360.com.br',
  responsePromise: 'Resposta em até 24h',
  areaServed: ['Ribeirão Preto', 'Região de Ribeirão Preto, SP'],
  google: {
    rating: '5,0',
    count: 9,
    url: 'https://share.google/cmlMVjwqc0UyMdMQI',
  },
  social: {
    instagram: 'https://www.instagram.com/estudiomanuia360',
    facebook: 'https://www.facebook.com/estudiomanuia360',
  },
  /** Onde ficam os tours 360 (pastas exportadas do 3DVista). Trocar na migração (Parte 2). */
  toursBaseUrl: 'https://estudiomanuia360.com.br',
  /**
   * Depoimentos curtos (trechos de avaliações do Google ou recebidos diretamente).
   * Lista vazia = a seção não aparece.
   */
  depoimentos: [] as { nome: string; texto: string; empresa?: string; fonte: 'google' | 'direto' }[],
  /** Chave pública do Web3Forms (criada pelo dono do site). Vazia = sem formulário, só WhatsApp e e-mail. */
  formAccessKey: '62df6a60-0925-488a-be21-cf08382937ff',
  /** Token do Cloudflare Web Analytics. Vazio = nenhum script de analytics. */
  analyticsToken: '',
} as const;
