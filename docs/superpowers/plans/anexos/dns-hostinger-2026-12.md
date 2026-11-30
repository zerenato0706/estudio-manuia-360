# Zona DNS na Hostinger antes da migração (lida em 2026-11-30, hPanel → Editor de zona DNS)

| Tipo | Nome | Prioridade | Conteúdo | TTL |
|---|---|---|---|---|
| ALIAS | @ | — | estudiomanuia360.com.br.cdn.hstgr.net | 300 |
| CNAME | www | — | www.estudiomanuia360.com.br.cdn.hstgr.net | 300 |
| A | ftp | — | 195.35.41.212 | 14400 |
| MX | @ | 5 | mx1.hostinger.com | 14400 |
| MX | @ | 10 | mx2.hostinger.com | 14400 |
| TXT | @ | — | "v=spf1 include:_spf.mail.hostinger.com ~all" | 3600 |
| TXT | _dmarc | — | "v=DMARC1; p=none" | 3600 |
| CNAME | hostingermail-a._domainkey | — | hostingermail-a.dkim.mail.hostinger.com | 300 |
| CNAME | hostingermail-b._domainkey | — | hostingermail-b.dkim.mail.hostinger.com | 300 |
| CNAME | hostingermail-c._domainkey | — | hostingermail-c.dkim.mail.hostinger.com | 300 |
| CNAME | autodiscover | — | autodiscover.mail.hostinger.com | 300 |
| CNAME | autoconfig | — | autoconfig.mail.hostinger.com | 300 |

**Observações:**
- O site (`@` e `www`) aponta para a CDN da Hostinger (`cdn.hstgr.net`). Por isso, a consulta pública mostra IPs que mudam.
- **No Cloudflare, até a troca do site (Task 7), todos os registros ficam "DNS only"** e o `@` vira um CNAME para `estudiomanuia360.com.br.cdn.hstgr.net`, que o Cloudflare achata automaticamente. Os IPs que o Cloudflare importou no scan não devem ser usados.

## Cloudflare (zona adicionada em 2026-11-30, plano Free, pendente)

- Servidores de nome a configurar no Registro.br: **jamie.ns.cloudflare.com** e **owen.ns.cloudflare.com**, no lugar de ns1/ns2.dns-parking.com.
