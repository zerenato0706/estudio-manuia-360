import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('sobre traz os números de credibilidade e a trajetória', () => {
  const s = loadPage('/sobre/');
  expect(s('[data-cred-numbers]').text()).toMatch(/2012[\s\S]*39[\s\S]*12\+[\s\S]*ANAC/);
  const t = s('main').text();
  expect(t).toMatch(/Getty/);
  expect(t).toMatch(/Shutterstock/);
  expect(t).toMatch(/Adobe Stock/);
  expect(t).toMatch(/DECEA/);
  expect(t).toMatch(/manuia/i);
  expect(t).toContain('5,0 no Google');
});

test('contato: WhatsApp com mensagem, e-mail e promessa de resposta', () => {
  const c = loadPage('/contato/');
  expect(c('main a[href^="https://wa.me/5516982191971?text="]').length).toBeGreaterThan(0);
  expect(c('main').text()).toContain('Resposta em até 24h');
  expect(c('main a[href="mailto:contato@estudiomanuia360.com.br"]').length).toBeGreaterThan(0);
  expect(c('main').text()).toContain('(16) 98219-1971');
});

test('sem chave do formulário, mostra aviso em vez de um formulário que não envia', () => {
  const c = loadPage('/contato/');
  expect(c('main form')).toHaveLength(0);
  expect(c('main [data-form-indisponivel]').text()).toMatch(/WhatsApp|e-mail/);
});

test('página de agradecimento existe e não é indexada', () => {
  const o = loadPage('/contato/obrigado/');
  expect(o('meta[name="robots"]').attr('content')).toBe('noindex');
});
