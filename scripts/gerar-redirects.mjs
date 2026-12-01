// Gera public/_redirects: páginas do site antigo + todos os tours (publicados e de teste) + wp-content/uploads.
// Rode `npm run redirects` sempre que um tour for adicionado ou removido.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { regrasRedirectTours } from '../src/lib/redirects.ts';

const BASE = 'https://tours.estudiomanuia360.com.br';
const DIR = join(process.cwd(), 'src', 'content', 'tours');

const publicadas = readdirSync(DIR)
  .filter((f) => f.endsWith('.md'))
  .map((f) => readFileSync(join(DIR, f), 'utf8').match(/^tourPath:\s*(\S+)\s*$/m)?.[1])
  .filter(Boolean)
  .sort();
const teste = JSON.parse(readFileSync(join(process.cwd(), 'src', 'config', 'tours-teste.json'), 'utf8'));

const linhas = [
  '# Gerado por scripts/gerar-redirects.mjs — não edite à mão (rode `npm run redirects`).',
  '',
  '# Endereços do site antigo (WordPress) → site novo',
  '/tour360/  /tours/  301',
  '/tour360   /tours/  301',
  '/agro/     /servicos/fotografia-agro/  301',
  '/agro      /servicos/fotografia-agro/  301',
  '/sobre     /sobre/  301',
  '',
  `# Tours publicados (${publicadas.length}) → R2`,
  ...regrasRedirectTours(publicadas, BASE),
  '',
  `# Tours de teste enviados a clientes (${teste.length}) → R2 (fora da galeria e do Google)`,
  ...regrasRedirectTours(teste, BASE),
  '',
  '# Imagens e PDFs do WordPress antigo → R2',
  `/wp-content/uploads/* ${BASE}/wp-content/uploads/:splat 301`,
  '',
];

writeFileSync(join(process.cwd(), 'public', '_redirects'), linhas.join('\n'));
console.log(`✓ _redirects: ${publicadas.length} tours publicados + ${teste.length} de teste + uploads.`);
