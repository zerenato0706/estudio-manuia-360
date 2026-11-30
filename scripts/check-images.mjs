// Impede que fotos originais (pesadas) entrem no site. Roda antes de cada build de teste.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { imageSize } from 'image-size';
import { checkImage, MAX_SIDE } from '../src/lib/images.ts';

const ROOT = join(process.cwd(), 'src', 'assets');
const EXT = /\.(jpe?g|png|webp)$/i;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (EXT.test(name)) yield full;
  }
}

const problems = [];
let count = 0;
for (const file of walk(ROOT)) {
  count++;
  const buf = readFileSync(file);
  const { width = 0, height = 0 } = imageSize(buf);
  problems.push(...checkImage({ path: relative(process.cwd(), file), bytes: buf.length, width, height }));
}

if (problems.length) {
  console.error(`\n✗ ${problems.length} imagem(ns) fora do padrão:\n  - ${problems.join('\n  - ')}\n`);
  process.exit(1);
}
console.log(`✓ ${count} imagem(ns) dentro do padrão (≤ 3 MB, lado maior ≤ ${MAX_SIDE} px).`);
