export const MAX_BYTES = 3 * 1024 * 1024;
export const MAX_SIDE = 2600;

export interface ImageFileInfo {
  path: string;
  bytes: number;
  width: number;
  height: number;
}

const COMO_CORRIGIR =
  'Exporte do Lightroom com lado maior 2400 px, JPEG qualidade 80, sRGB.';

/** Lista os problemas de uma imagem do site (vazio = OK). Originais nunca entram no repositório. */
export function checkImage(file: ImageFileInfo): string[] {
  const problems: string[] = [];
  if (file.bytes > MAX_BYTES) {
    const mb = (file.bytes / 1024 / 1024).toFixed(1);
    problems.push(`${file.path}: ${mb} MB — o limite é 3 MB. ${COMO_CORRIGIR}`);
  }
  const side = Math.max(file.width, file.height);
  if (side > MAX_SIDE) {
    problems.push(`${file.path}: lado maior ${side} px — o limite é ${MAX_SIDE} px. ${COMO_CORRIGIR}`);
  }
  return problems;
}

/**
 * Recusa qualquer foto guardada na pasta de um projeto em produção (ex.: café antes do lançamento),
 * para que ela não chegue nem ao repositório público.
 */
export function embargoProblems(files: string[], slugsEmProducao: string[]): string[] {
  return files
    .map((f) => f.replaceAll('\\', '/'))
    .filter((f) => slugsEmProducao.some((slug) => f.includes(`/fotos/projetos/${slug}/`)))
    .map((f) => `${f}: projeto em produção — as fotos só podem entrar depois do lançamento do livro.`);
}
