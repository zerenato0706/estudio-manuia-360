import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { loadPage, readDist } from './helpers/dist';
import { regrasRedirectTours } from '../src/lib/redirects';
import teste from '../src/config/tours-teste.json';

const BASE = 'https://tours.estudiomanuia360.com.br';

/** tourPath de cada tour publicado (src/content/tours/*.md). */
function pastasPublicadas(): string[] {
  const dir = 'src/content/tours';
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => readFileSync(join(dir, f), 'utf8').match(/^tourPath:\s*(\S+)\s*$/m)![1]);
}

test('endereços antigos das páginas redirecionam com 301', () => {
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

test('gera três regras por pasta: barra final, com splat e sem barra final', () => {
  // A pasta com barra final vem ANTES do splat: no Pages vale a primeira regra que casa,
  // e /hidrodomi/* casaria /hidrodomi/ com splat vazio → tours.../hidrodomi/ (404 no R2,
  // que não abre index.htm sozinho como a Hostinger abria).
  expect(regrasRedirectTours(['hidrodomi'], BASE)).toEqual([
    `/hidrodomi/ ${BASE}/hidrodomi/index.htm 301`,
    `/hidrodomi/* ${BASE}/hidrodomi/:splat 301`,
    `/hidrodomi ${BASE}/hidrodomi/index.htm 301`,
  ]);
});

test('lista de tours de teste mantém as 6 pastas combinadas (novas podem entrar)', () => {
  expect(teste).toEqual(expect.arrayContaining([
    'cafebazilli',
    'edificioaquarela',
    'gamtransportes',
    'hidrodomi360',
    'rdrtransportes',
    'tour360_spinagro',
  ]));
});

test('_redirects cobre todas as pastas (publicadas + testes, nunca menos que as 29 migradas) e o wp-content/uploads', () => {
  const r = readDist('_redirects');
  const publicadas = pastasPublicadas();
  // 29 = pastas que vieram da Hostinger (23 publicadas + 6 testes); tours novos só somam.
  expect(publicadas.length + teste.length).toBeGreaterThanOrEqual(29);
  for (const p of [...publicadas, ...teste]) {
    const barra = r.indexOf(`/${p}/ ${BASE}/${p}/index.htm 301`);
    expect(barra).toBeGreaterThanOrEqual(0);
    expect(barra).toBeLessThan(r.indexOf(`/${p}/* `));
    expect(r).toContain(`/${p}/* ${BASE}/${p}/:splat 301`);
    expect(r).toContain(`/${p} ${BASE}/${p}/index.htm 301`);
  }
  expect(r).toContain(`/wp-content/uploads/* ${BASE}/wp-content/uploads/:splat 301`);
  // Limite do Cloudflare Pages: 100 regras dinâmicas (com * ou :placeholder).
  const dinamicas = r.split('\n').filter((l) => !l.startsWith('#') && /[*:]/.test(l.split(/\s+/)[0] ?? ''));
  expect(dinamicas.length).toBeLessThanOrEqual(100);
});

test('public/_redirects está atualizado com o gerador', () => {
  // Se falhar: rode `npm run redirects` e faça o commit do arquivo.
  expect(readFileSync('public/_redirects', 'utf8')).toBe(readDist('_redirects'));
  expect(readFileSync('public/_redirects', 'utf8')).toContain('/fcfrpusp/*');
});
