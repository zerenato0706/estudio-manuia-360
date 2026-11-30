import { site } from '../config/site';

/** Dados estruturados da empresa. Sem endereço: atende por área (areaServed). */
export function businessJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: `${site.url}/`,
    description: site.headline,
    telephone: site.phoneE164,
    email: site.email,
    areaServed: [...site.areaServed],
    founder: { '@type': 'Person', name: site.owner },
    sameAs: [site.social.instagram, site.social.facebook],
  };
}
