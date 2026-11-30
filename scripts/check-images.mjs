// Impede que fotos originais (pesadas) ou fotos de projetos em produção entrem no site.
// Roda antes de todo build (npm run build e npm test).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, basename } from 'node:path';
import { imageSize } from 'image-size';
import { checkImage, embargoProblems, MAX_SIDE } from '../src/lib/images.ts';

const ROOT = join(process.cwd(), 'src', 'assets');
const PROJETOS = join(process.cwd(), 'src', 'content', 'projetos');
const EXT = /\.(jpe?g|png|webp|avif|gif|tiff?|heic)$/i;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (EXT.test(name)) yield full;
  }
}

// Projetos com "status: em-producao" (ex.: café) não podem ter nenhuma foto guardada.
const emProducao = readdirSync(PROJETOS)
  .filter((f) => f.endsWith('.md'))
  .filter((f) => /^status:\s*em-producao\s*$/m.test(readFileSync(join(PROJETOS, f), 'utf8')))
  .map((f) => basename(f, '.md'));

const problems = [];
const files = [];
for (const file of walk(ROOT)) {
  const path = relative(process.cwd(), file);
  files.push(path);
  const buf = readFileSync(file);
  let size;
  try {
    size = imageSize(buf);
  } catch {
    problems.push(`${path}: não foi possível ler a imagem. Exporte de novo como JPEG.`);
    continue;
  }
  problems.push(...checkImage({ path, bytes: buf.length, width: size.width ?? 0, height: size.height ?? 0 }));
}
problems.push(...embargoProblems(files, emProducao));

if (problems.length) {
  console.error(`\n✗ ${problems.length} problema(s) nas imagens:\n  - ${problems.join('\n  - ')}\n`);
  process.exit(1);
}
console.log(`✓ ${files.length} imagem(ns) dentro do padrão (≤ 3 MB, lado maior ≤ ${MAX_SIDE} px).`);
