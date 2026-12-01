// Confere a migração no ar (não roda no build nem nos testes).
//   node scripts/verificar-migracao.mjs tours     → todos os tours (29 ou mais) e o wp-content/uploads no R2
//   node scripts/verificar-migracao.mjs completa  → tudo acima + site, www e redirecionamentos no domínio oficial
// Sai com código 1 e lista o que falhou.
// O DNS é consultado direto no Cloudflare/Google, para não depender do cache do roteador local.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import https from 'node:https';
import { Resolver, promises as dnsPromises } from 'node:dns';

const SITE = 'https://estudiomanuia360.com.br';
const TOURS = 'https://tours.estudiomanuia360.com.br';
// Arquivo conhecido do WordPress antigo (capa do tour do Edifício Aquarela).
const UPLOAD = '/wp-content/uploads/2023/02/construtorapassoni_edificioaquarela_tour360.jpg';

const resolver = new Resolver();
resolver.setServers(['1.1.1.1', '8.8.8.8']);
const resolverP = new dnsPromises.Resolver();
resolverP.setServers(['1.1.1.1', '8.8.8.8']);
function lookup(host, opts, cb) {
  resolver.resolve4(host, (err, ips) => {
    if (err || !ips.length) return cb(err ?? new Error(`sem IP para ${host}`));
    if (opts && opts.all) return cb(null, ips.map((address) => ({ address, family: 4 })));
    cb(null, ips[0], 4);
  });
}

/** GET sem seguir redirecionamento: { status, headers } (o corpo é descartado). */
function get(url, tentativas = 3) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { lookup, timeout: 30000 }, (res) => {
      res.resume();
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers }));
    });
    req.on('timeout', () => req.destroy(new Error('timeout')));
    req.on('error', reject);
  }).catch((e) => (tentativas > 1 ? get(url, tentativas - 1) : { status: 0, headers: {}, erro: e.message }));
}

function pastas() {
  const dir = join(process.cwd(), 'src', 'content', 'tours');
  const publicadas = readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => readFileSync(join(dir, f), 'utf8').match(/^tourPath:\s*(\S+)\s*$/m)?.[1])
    .filter(Boolean);
  const teste = JSON.parse(readFileSync(join(process.cwd(), 'src', 'config', 'tours-teste.json'), 'utf8'));
  return [...publicadas, ...teste].sort();
}

const falhas = [];
function confere(ok, oque, detalhe) {
  if (!ok) falhas.push(`${oque} — ${detalhe}`);
  return ok;
}

/** Em lotes, para não abrir uma conexão por tour de uma vez. */
async function emLotes(itens, n, fn) {
  const out = [];
  for (let i = 0; i < itens.length; i += n) out.push(...(await Promise.all(itens.slice(i, i + n).map(fn))));
  return out;
}

async function faseTours(lista) {
  const oks = await emLotes(lista, 6, async (p) => {
    const r = await get(`${TOURS}/${p}/index.htm`);
    const tipo = String(r.headers['content-type'] ?? '');
    const robots = String(r.headers['x-robots-tag'] ?? '');
    return confere(
      r.status === 200 && tipo.startsWith('text/html') && /noindex/i.test(robots),
      `tour ${p}`,
      `status ${r.status}${r.erro ? ` (${r.erro})` : ''}, content-type "${tipo}", x-robots-tag "${robots}"`,
    );
  });
  console.log(`${oks.filter(Boolean).length}/${lista.length} tours OK`);

  const u = await get(`${TOURS}${UPLOAD}`);
  const okU = confere(
    u.status === 200 && String(u.headers['content-type']).startsWith('image/'),
    'uploads',
    `status ${u.status}, content-type "${u.headers['content-type']}"`,
  );
  console.log(okU ? 'uploads OK' : 'uploads FALHOU');
}

/** Espera um 301 de `de` para `para` (exato). */
async function redireciona(de, para) {
  const r = await get(de);
  return confere(r.status === 301 && r.headers.location === para, `301 ${de}`, `status ${r.status}, location "${r.headers.location}"`);
}

async function faseCompleta(lista) {
  for (const p of ['/', '/portfolio/', '/contato/']) {
    const r = await get(`${SITE}${p}`);
    confere(r.status === 200, `site ${p}`, `status ${r.status}`);
  }
  await redireciona('https://www.estudiomanuia360.com.br/portfolio/?x=1', `${SITE}/portfolio/?x=1`);
  for (const [de, para] of [
    ['/agro', '/servicos/fotografia-agro/'],
    ['/tour360', '/tours/'],
    ['/sobre', '/sobre/'],
  ]) {
    const r = await get(`${SITE}${de}`);
    const loc = String(r.headers.location ?? '');
    confere([301, 308].includes(r.status) && (loc === para || loc === `${SITE}${para}`), `301 ${de}`, `status ${r.status}, location "${loc}"`);
  }

  const oks = await emLotes(lista, 6, async (p) => {
    const a = await redireciona(`${SITE}/${p}/index.htm?v=1`, `${TOURS}/${p}/index.htm?v=1`);
    const b = await redireciona(`${SITE}/${p}/`, `${TOURS}/${p}/index.htm`);
    const c = await redireciona(`${SITE}/${p}`, `${TOURS}/${p}/index.htm`);
    const d = await get(`${TOURS}/${p}/index.htm?v=1`);
    const e = confere(d.status === 200 && String(d.headers['content-type']).startsWith('text/html'), `destino ${p}`, `status ${d.status}`);
    return a && b && c && e;
  });
  console.log(`${oks.filter(Boolean).length}/${lista.length} redirecionamentos de tour OK`);

  const okU = await redireciona(`${SITE}${UPLOAD}`, `${TOURS}${UPLOAD}`);
  console.log(okU ? 'redirecionamento de uploads OK' : 'redirecionamento de uploads FALHOU');

  // E-mail: Cloudflare Email Routing (MX route1/2/3 e um único SPF com o include do Cloudflare).
  const dominio = new URL(SITE).hostname;
  const mx = await resolverP.resolveMx(dominio).catch(() => []);
  const hosts = mx.map((m) => m.exchange.toLowerCase()).sort();
  const okMx = confere(
    hosts.length === 3 && hosts.every((h) => /^route[123]\.mx\.cloudflare\.net$/.test(h)),
    'MX',
    `encontrado: ${hosts.join(', ') || 'nenhum'}`,
  );
  const spfs = (await resolverP.resolveTxt(dominio).catch(() => []))
    .map((partes) => partes.join(''))
    .filter((t) => t.startsWith('v=spf1'));
  const okSpf = confere(
    spfs.length === 1 && spfs[0].includes('include:_spf.mx.cloudflare.net'),
    'SPF',
    `encontrado: ${spfs.join(' | ') || 'nenhum'}`,
  );
  console.log(okMx && okSpf ? 'e-mail (MX e SPF) OK' : 'e-mail (MX/SPF) FALHOU');
}

const fase = process.argv[2];
if (!['tours', 'completa'].includes(fase)) {
  console.error('Uso: node scripts/verificar-migracao.mjs tours|completa');
  process.exit(2);
}
const lista = pastas();
// 29 = pastas migradas da Hostinger; tours novos só somam.
confere(lista.length >= 29 && new Set(lista).size === lista.length, 'lista de pastas', `${lista.length} pastas (esperado 29 ou mais, sem repetidas)`);
await faseTours(lista);
if (fase === 'completa') await faseCompleta(lista);

if (falhas.length) {
  console.error(`\n${falhas.length} falha(s):`);
  for (const f of falhas) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log('\nTudo OK.');
