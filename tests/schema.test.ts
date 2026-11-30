import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('JSON-LD da empresa sem endereço', () => {
  const $ = loadPage('/');
  const ld = JSON.parse($('script[type="application/ld+json"]').first().text());
  expect(ld['@type']).toBe('ProfessionalService');
  expect(ld.address).toBeUndefined();
  expect(ld.areaServed).toContain('Ribeirão Preto');
  expect(ld.telephone).toBe('+55-16-98219-1971');
  expect(ld.email).toBe('contato@estudiomanuia360.com.br');
  // nota do Google não vai no schema (avaliações próprias não são aceitas pelo Google)
  expect(ld.aggregateRating).toBeUndefined();
});
