/** Data no formato do atributo datetime (AAAA-MM-DD), sem depender do fuso horário. */
export function isoData(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** "29 de novembro de 2026" */
export function formatarData(d: Date): string {
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}
