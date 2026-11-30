export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface CulturaNavInput {
  slug: string;
  title: string;
  publicado: boolean;
}

/** Menu principal. Só culturas publicadas entram no submenu do Portfólio. */
export function buildNav(culturas: CulturaNavInput[]): NavItem[] {
  const publicadas = culturas
    .filter((c) => c.publicado)
    .map((c) => ({ label: c.title, href: `/portfolio/${c.slug}/` }));
  return [
    { label: 'Serviços', href: '/servicos/' },
    { label: 'Portfólio', href: '/portfolio/', children: publicadas.length ? publicadas : undefined },
    { label: 'Projetos', href: '/projetos/' },
    { label: 'Tours 360°', href: '/tours/' },
    { label: 'Diário de campo', href: '/diario/' },
    { label: 'Sobre', href: '/sobre/' },
    { label: 'Contato', href: '/contato/' },
  ];
}
