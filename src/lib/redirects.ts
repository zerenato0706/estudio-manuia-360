/**
 * Regras do public/_redirects (Cloudflare Pages) para os tours que saíram da Hostinger.
 * Um link antigo como /hidrodomi/index.htm?v=1 vai para <base>/hidrodomi/index.htm?v=1
 * (o Pages preserva a query string no redirecionamento).
 * A pasta com barra final (/hidrodomi/) vem antes do splat, porque no Pages vale a primeira
 * regra que casa, e o R2 não abre o index.htm de uma pasta sozinho, como a Hostinger fazia.
 */
export function regrasRedirectTours(pastas: string[], base: string): string[] {
  return pastas.flatMap((p) => [
    `/${p}/ ${base}/${p}/index.htm 301`,
    `/${p}/* ${base}/${p}/:splat 301`,
    `/${p} ${base}/${p}/index.htm 301`,
  ]);
}
