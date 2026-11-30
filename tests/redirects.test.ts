import { expect, test } from 'vitest';
import { loadPage, readDist } from './helpers/dist';

test('endereços antigos redirecionam com 301', () => {
  const r = readDist('_redirects');
  for (const [from, to] of [
    ['/tour360/', '/tours/'],
    ['/tour360', '/tours/'],
    ['/agro/', '/servicos/fotografia-agro/'],
    ['/agro', '/servicos/fotografia-agro/'],
    ['/sobre', '/sobre/'],
  ])
    expect(r).toMatch(new RegExp(`^${from}\\s+${to}\\s+301$`, 'm'));
});

test('a home leva o antigo /#contato para /contato/', () => {
  expect(loadPage('/')('script').text()).toContain("location.hash === '#contato'");
});
