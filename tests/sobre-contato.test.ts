import { expect, test } from 'vitest';
import { loadPage } from './helpers/dist';

test('sobre traz os números de credibilidade e a trajetória', () => {
  const s = loadPage('/sobre/');
  expect(s('[data-cred-numbers]').text()).toMatch(/2012[\s\S]*39[\s\S]*20\+[\s\S]*ANAC/);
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

test('formulário ativo envia para o Web3Forms com a chave e volta para a página de obrigado', () => {
  const c = loadPage('/contato/');
  const form = c('main form[action="https://api.web3forms.com/submit"][method="POST"]');
  expect(form).toHaveLength(1);
  expect(form.find('input[name="access_key"]').attr('value')).toMatch(/^[0-9a-f-]{36}$/);
  expect(form.find('input[name="redirect"]').attr('value')).toBe('https://estudiomanuia360.com.br/contato/obrigado/');
  for (const n of ['nome', 'email', 'mensagem']) expect(form.find(`[name="${n}"][required]`)).toHaveLength(1);
  expect(form.find('input[name="botcheck"]')).toHaveLength(1);
});

test('página de agradecimento existe e não é indexada', () => {
  const o = loadPage('/contato/obrigado/');
  expect(o('meta[name="robots"]').attr('content')).toBe('noindex');
});
