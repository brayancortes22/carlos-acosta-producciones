export interface FooterNavLink {
  label: string;
  to: string;
  delay: string;
}

export interface FooterNavColumn {
  ariaLabel: string;
  title: string;
  titleDelay: string;
  links: FooterNavLink[];
}

export const STUDIO_FOOTER_COLUMNS: FooterNavColumn[] = [
  {
    ariaLabel: 'Servicios',
    title: 'Servicios',
    titleDelay: '0.14s',
    links: [
      { label: 'Tomas con Drones 4K', to: '/catalogo?cat=drone', delay: '0.22s' },
      { label: 'Fotografía Editorial', to: '/catalogo?cat=fotografia', delay: '0.3s' },
      { label: 'Filmaciones & Comerciales', to: '/catalogo?cat=video', delay: '0.38s' },
      { label: 'Cobertura de Eventos', to: '/catalogo?cat=eventos', delay: '0.46s' },
      { label: 'Marketing Digital', to: '/catalogo?cat=marketing', delay: '0.54s' },
    ],
  },
  {
    ariaLabel: 'Estudio',
    title: 'Estudio',
    titleDelay: '0.22s',
    links: [
      { label: 'Inicio & Tour 3D', to: '/', delay: '0.3s' },
      { label: 'Quiénes Somos', to: '/quienes-somos', delay: '0.38s' },
      { label: 'Álbum Interactivo 3D', to: '/catalogo', delay: '0.46s' },
      { label: 'Metodología del Estudio', to: '/quienes-somos#metodologia', delay: '0.54s' },
      { label: 'Portal CMS Admin', to: '/admin', delay: '0.62s' },
    ],
  },
];
