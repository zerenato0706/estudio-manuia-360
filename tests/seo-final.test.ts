import { expect, test } from 'vitest';
import { loadPage, readDist } from './helpers/dist';

const sitemap = readDist('sitemap-0.xml');

test('sitemap inclui o café (exceção deliberada) e as páginas principais', () => {
  for (const p of ['/', '/projetos/cafe/', '/portfolio/cana-de-acucar/', '/tours/hidrodomi/', '/diario/'])
    expect(sitemap).toContain(`<loc>https://estudiomanuia360.com.br${p}</loc>`);
});

test('sitemap exclui páginas não publicadas, rascunhos, 404 e agradecimento', () => {
  expect(sitemap).not.toContain('/portfolio/modelo-nova-cultura/');
  expect(sitemap).not.toContain('exemplo-rascunho');
  expect(sitemap).not.toContain('404');
  expect(sitemap).not.toContain('/contato/obrigado/');
});

test('robots aponta para o sitemap', () => {
  expect(readDist('robots.txt')).toMatch(/Sitemap: https:\/\/estudiomanuia360\.com\.br\/sitemap-index\.xml/);
});

test('compartilhamento do livro usa a capa e o título do livro', () => {
  const $ = loadPage('/projetos/brasil-o-poder-da-cana-de-acucar/');
  expect($('meta[property="og:image"]').attr('content')).toMatch(/^https:\/\/estudiomanuia360\.com\.br\/.+\.jpg$/);
  expect($('meta[property="og:title"]').attr('content')).toMatch(/Poder da Cana/);
});

test('sem token de analytics, nenhum script de analytics', () => {
  expect(loadPage('/')('script[src*="cloudflareinsights"]')).toHaveLength(0);
});
