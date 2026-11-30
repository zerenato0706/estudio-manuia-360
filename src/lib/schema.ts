import { site } from '../config/site';

/** Dados estruturados da empresa. Sem endereço: atende por área (areaServed). */
export function businessJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: `${site.url}/`,
    description: site.headline,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: [...site.areaServed],
    founder: { '@type': 'Person', name: site.owner },
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

export interface BookData {
  title: string;
  titleEn?: string;
  resumo: string;
  ficha: {
    autora: string;
    fotografia: string;
    editora: string;
    cidade: string;
    ano: number;
    paginas: number;
    isbnPapel: string;
    isbnEbook: string;
  };
}

/** Dados estruturados do livro (edição impressa; o e-book entra como workExample). */
export function bookJsonLd(book: BookData, url: string, imageUrl?: string): Record<string, unknown> {
  const { ficha } = book;
  const fotografos = ficha.fotografia.split(/\s+e\s+/).map((name) => ({ '@type': 'Person', name }));
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    alternateName: book.titleEn,
    description: book.resumo,
    url,
    image: imageUrl,
    isbn: ficha.isbnPapel,
    author: { '@type': 'Person', name: ficha.autora },
    contributor: fotografos,
    publisher: { '@type': 'Organization', name: ficha.editora },
    locationCreated: ficha.cidade,
    datePublished: String(ficha.ano),
    numberOfPages: ficha.paginas,
    inLanguage: ['pt-BR', 'en'],
    workExample: [
      { '@type': 'Book', bookFormat: 'https://schema.org/Hardcover', isbn: ficha.isbnPapel },
      { '@type': 'Book', bookFormat: 'https://schema.org/EBook', isbn: ficha.isbnEbook },
    ],
  };
}
