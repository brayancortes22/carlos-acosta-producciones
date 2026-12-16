import { useEffect } from 'react';

const CANONICAL_ORIGIN = 'https://carlos-acosta-api-production.up.railway.app';

interface RouteMetaEntry {
  title: string;
  description: string;
  noindex?: boolean;
}

const ROUTE_META: Record<string, RouteMetaEntry> = {
  '/': {
    title: 'Carlos Acosta Producciones | Drones 4K, Fotografía y Video Comercial',
    description:
      'Productora audiovisual en Colombia especializada en filmaciones 4K con drones, fotografía profesional, eventos, publicidad y marketing digital.',
  },
  '/catalogo': {
    title: 'Catálogo & Álbum de Producciones | Carlos Acosta Producciones',
    description:
      'Explora producciones reales en fotografía editorial, bodas, comerciales de marca y tomas aéreas con drone 4K en formato álbum interactivo o tarjetas.',
  },
  '/quienes-somos': {
    title: 'Quiénes Somos & Proceso de Producción | Carlos Acosta Producciones',
    description:
      'Conoce a Carlos Acosta, nuestro proceso de captura, edición y entrega audiovisual, trayectoria, licencias aéreas y clientes.',
  },
  '/agendar': {
    title: 'Tarifas, Calculadora & Agenda tu Rodaje | Carlos Acosta Producciones',
    description:
      'Consulta paquetes de fotografía, video y drone, estima tu presupuesto y reserva disponibilidad en minutos sin choques de horario.',
  },
  '/privacidad': {
    title: 'Política de Privacidad & Habeas Data (Ley 1581) | Carlos Acosta Producciones',
    description:
      'Tratamiento de datos personales conforme a la Ley 1581 de 2012 en Colombia para solicitudes y reservas de Carlos Acosta Producciones.',
    noindex: true,
  },
  '/terminos': {
    title: 'Términos del Servicio | Carlos Acosta Producciones',
    description:
      'Condiciones comerciales, reservas, licenciamiento audiovisual y cancelaciones de Carlos Acosta Producciones.',
    noindex: true,
  },
  '/admin': {
    title: 'Estudio CMS | Carlos Acosta Producciones',
    description: 'Panel administrativo interno de Carlos Acosta Producciones.',
    noindex: true,
  },
};

function upsertMeta(selector: string, createAttrs: Record<string, string>, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(createAttrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Sincroniza title, description, canonical, robots y Open Graph por ruta. */
export function useRouteSeo(pathname: string, brandName?: string) {
  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const baseEntry = ROUTE_META[cleanPath] ?? {
      title: 'Página no encontrada | Carlos Acosta Producciones',
      description: 'Ruta no disponible en el sitio oficial de Carlos Acosta Producciones.',
      noindex: true,
    };

    const resolvedTitle = brandName
      ? baseEntry.title.replace('Carlos Acosta Producciones', brandName)
      : baseEntry.title;
    document.title = resolvedTitle;

    const isGithubPreview =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
    const robotsValue =
      isGithubPreview || baseEntry.noindex ? 'noindex, nofollow' : 'index, follow';

    upsertMeta('meta[name="description"]', { name: 'description' }, baseEntry.description);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, robotsValue);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, resolvedTitle);
    upsertMeta(
      'meta[property="og:description"]',
      { property: 'og:description' },
      baseEntry.description,
    );

    const canonicalHref = `${CANONICAL_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalHref);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);
  }, [pathname, brandName]);
}
