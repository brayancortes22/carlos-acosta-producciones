export interface FooterNavLink {
  label: string;
  to: string;
}

export interface FooterNavColumn {
  ariaLabel: string;
  title: string;
  links: FooterNavLink[];
}

export const STUDIO_FOOTER_COLUMNS: FooterNavColumn[] = [
  {
    ariaLabel: 'Servicios',
    title: 'Servicios',
    links: [
      { label: 'Filmaciones con Drones 4K', to: '/catalogo?cat=drone' },
      { label: 'Fotografía Profesional', to: '/catalogo?cat=fotografia' },
      { label: 'Videos Comerciales', to: '/catalogo?cat=video' },
      { label: 'Cobertura de Eventos', to: '/catalogo?cat=eventos' },
      { label: 'Marketing Digital', to: '/catalogo?cat=marketing' },
    ],
  },
  {
    ariaLabel: 'Estudio',
    title: 'Estudio',
    links: [
      { label: 'Inicio', to: '/' },
      { label: 'Quiénes Somos', to: '/quienes-somos' },
      { label: 'Portafolio de Clientes', to: '/catalogo' },
      { label: 'Cómo Trabajamos', to: '/quienes-somos#metodologia' },
    ],
  },
];
