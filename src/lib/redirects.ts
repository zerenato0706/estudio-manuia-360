/**
 * Regras do public/_redirects (Cloudflare Pages) para os tours que saíram da Hostinger.
 * Um link antigo como /hidrodomi/index.htm?v=1 vai para <base>/hidrodomi/index.htm?v=1
 * (o Pages preserva a query string no redirecionamento).
 */
export function regrasRedirectTours(pastas: string[], base: string): string[] {
  return pastas.flatMap((p) => [`/${p}/* ${base}/${p}/:splat 301`, `/${p} ${base}/${p}/index.htm 301`]);
}
