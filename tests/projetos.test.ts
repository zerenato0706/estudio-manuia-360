import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('página do livro traz a ficha bibliográfica completa', () => {
  const t = loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/')('main').text();
  for (const s of [
    '978-65-979406-2-2',
    '978-65-979406-1-5',
    'NS Consultoria',
    'Ribeirão Preto',
    '180',
    'Larizí Srobíra',
    'Fotografia: Mailson Pignata e José Renato Slompo',
    '39 fotografias de José Renato Slompo',
    'Brazil – The Power of Sugarcane',
  ])
    expect(t).toContain(s);
  expect(t).toMatch(/próximo é sobre o café/);
});

test('livro tem JSON-LD do tipo Book com ISBN', () => {
  const $ = loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/');
  const book = $('script[type="application/ld+json"]')
    .toArray()
    .map((el) => JSON.parse($(el).text()))
    .find((d) => d['@type'] === 'Book');
  expect(book).toBeDefined();
  expect(book.isbn).toBe('978-65-979406-2-2');
  expect(book.inLanguage).toEqual(['pt-BR', 'en']);
});

test('livro tem galeria com as fotos', () => {
  expect(loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/')('main [data-gallery] img').length).toBeGreaterThanOrEqual(8);
});

test('café: em produção e sem nenhuma imagem', () => {
  const cafe = loadPage('/projetos/cafe/');
  expect(cafe('main img')).toHaveLength(0);
  expect(cafe('main').text()).toContain('Em produção');
});

test('índice de projetos lista o livro e o café', () => {
  const $ = loadPage('/projetos/');
  expect($('main a[href="/projetos/brasil-o-poder-da-cana-de-acucar/"]').length).toBeGreaterThan(0);
  expect($('main a[href="/projetos/cafe/"]').length).toBeGreaterThan(0);
});
