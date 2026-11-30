/**
 * Regras de direitos e de qualidade do conteúdo. Usadas pelo esquema das coleções
 * (o build falha se alguma for violada) e pelos testes.
 */

export const MIN_FOTOS_CULTURA = 8;

export function validarProjeto(data: { status: string; fotos: unknown[]; capa?: unknown }): string[] {
  const erros: string[] = [];
  if (data.status === 'em-producao') {
    if (data.fotos.length > 0) erros.push('Projeto em produção não pode ter fotos');
    if (data.capa !== undefined) erros.push('Projeto em produção não pode ter capa');
  }
  return erros;
}

export function validarCultura(data: { publicado: boolean; fotos: unknown[] }): string[] {
  if (data.publicado && data.fotos.length < MIN_FOTOS_CULTURA) {
    return [
      `Cultura publicada precisa de pelo menos ${MIN_FOTOS_CULTURA} fotos (tem ${data.fotos.length}). Deixe publicado: false até ter fotos suficientes.`,
    ];
  }
  return [];
}

/** O texto (Markdown) de um projeto em produção também não pode trazer imagens. */
export function validarCorpoProjeto(status: string, body: string): string[] {
  if (status === 'em-producao' && /!\[|<img|<picture/i.test(body)) {
    return ['Projeto em produção não pode ter imagens no texto'];
  }
  return [];
}
