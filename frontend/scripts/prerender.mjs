import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(currentDir, '../dist');
const CANONICAL_ORIGIN = 'https://carlos-acosta-api-production.up.railway.app';
const BASE_PREFIX =
  process.env.VITE_BASE_PATH && process.env.VITE_BASE_PATH !== '/'
    ? process.env.VITE_BASE_PATH.replace(/\/$/, '')
    : '';
const IS_PREVIEW_BASE = Boolean(BASE_PREFIX);

const ROUTES = [
  {
    path: '/',
    file: 'index.html',
    title: 'Carlos Acosta Producciones | Drones 4K, Fotografía y Cine Comercial',
    description:
      'Productora audiovisual en Colombia especializada en filmaciones 4K con drones, fotografía profesional, eventos, publicidad y marketing digital.',
    heading: 'Cine aéreo, fotografía comercial y video que posiciona tu marca',
    summary:
      'Producciones 4K con drones estabilizados, retratos editoriales, comerciales publicitarios y cobertura integral de eventos en Colombia.',
    noindex: false,
  },
  {
    path: '/catalogo',
    file: 'catalogo/index.html',
    title: 'Catálogo & Álbum de Producciones | Carlos Acosta Producciones',
    description:
      'Explora producciones reales en fotografía editorial, bodas, comerciales de marca y tomas aéreas con drone 4K en álbum interactivo o tarjetas.',
    heading: 'Catálogo de Producciones',
    summary:
      'Trabajos reales en drones 4K, fotografía comercial, eventos y campañas digitales organizados por proyecto.',
    noindex: false,
  },
  {
    path: '/quienes-somos',
    file: 'quienes-somos/index.html',
    title: 'Quiénes Somos & Proceso de Producción | Carlos Acosta Producciones',
    description:
      'Conoce a Carlos Acosta, nuestro proceso de captura, edición y entrega audiovisual, trayectoria, licencias aéreas y clientes.',
    heading: 'Quiénes Somos',
    summary:
      'Productor audiovisual y piloto UAS en Colombia. Rodajes comerciales, edición calibrada y entrega digital privada.',
    noindex: false,
  },
  {
    path: '/agendar',
    file: 'agendar/index.html',
    title: 'Tarifas, Calculadora & Agenda tu Rodaje | Carlos Acosta Producciones',
    description:
      'Consulta paquetes de fotografía, video y drone, estima tu presupuesto y reserva disponibilidad en minutos sin choques de horario.',
    heading: 'Costos y Agendamiento',
    summary:
      'Planes de fotografía, drone 4K, publicidad, cobertura de eventos y reserva directa en línea.',
    noindex: false,
  },
  {
    path: '/privacidad',
    file: 'privacidad/index.html',
    title: 'Política de Privacidad & Habeas Data (Ley 1581) | Carlos Acosta Producciones',
    description:
      'Tratamiento de datos personales conforme a la Ley 1581 de 2012 en Colombia para solicitudes y reservas de Carlos Acosta Producciones.',
    heading: 'Política de Tratamiento de Datos Personales',
    summary: 'Cumplimiento Ley Estatutaria 1581 de 2012 de la República de Colombia.',
    noindex: true,
  },
  {
    path: '/terminos',
    file: 'terminos/index.html',
    title: 'Términos del Servicio | Carlos Acosta Producciones',
    description:
      'Condiciones comerciales, reservas, licenciamiento audiovisual y cancelaciones de Carlos Acosta Producciones.',
    heading: 'Términos y Condiciones de Producción',
    summary: 'Condiciones operativas y comerciales de contratación audiovisual.',
    noindex: true,
  },
  {
    path: '/admin',
    file: 'admin/index.html',
    title: 'Estudio CMS | Carlos Acosta Producciones',
    description: 'Panel administrativo interno de Carlos Acosta Producciones.',
    heading: 'Estudio CMS',
    summary: 'Acceso privado administrativo.',
    noindex: true,
  },
];

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRouteHtml(template, route) {
  const canonicalUrl = `${CANONICAL_ORIGIN}${route.path}`;
  const robots = IS_PREVIEW_BASE || route.noindex ? 'noindex, nofollow' : 'index, follow';

  const staticFallbackShell =
    route.path === '/admin'
      ? ''
      : route.path === '/'
        ? `<section style="position:relative;min-height:86vh;display:flex;align-items:flex-end;overflow:hidden;background:#0B121B;padding:7rem 1rem 4rem;">` +
          `<picture style="position:absolute;inset:0;z-index:0;">` +
          `<source media="(max-width: 767px)" srcset="/assets/aerial-night-mobile.webp" />` +
          `<img src="/assets/aerial-night-plate.webp" alt="" width="1600" height="900" fetchpriority="high" decoding="sync" style="width:100%;height:100%;object-fit:cover;opacity:0.82;" />` +
          `</picture>` +
          `<div style="position:relative;z-index:2;max-width:42rem;color:#F4EFE6;">` +
          `<h1 style="font-size:clamp(2.1rem,5vw,3.75rem);font-weight:800;line-height:1.08;margin:0 0 1rem;">${escapeHtml(route.heading)}</h1>` +
          `<p style="color:#E4DFD5;line-height:1.6;">${escapeHtml(route.summary)}</p>` +
          `</div></section>`
        : `<div style="min-height:100vh;padding:6.5rem 1.5rem 3rem;max-width:80rem;margin:0 auto;color:#F4EFE6;">` +
          `<h1 style="font-size:clamp(1.75rem,3.6vw,3rem);font-weight:800;margin:0 0 0.75rem;">${escapeHtml(route.heading)}</h1>` +
          `<p style="color:#C6D0DF;max-width:44rem;line-height:1.6;">${escapeHtml(route.summary)}</p>` +
          `<nav aria-label="Navegación" style="margin-top:1.5rem;display:flex;gap:1rem;flex-wrap:wrap;font-size:0.875rem;">` +
          `<a href="/" style="color:#E09F4B;">Inicio</a>` +
          `<a href="/catalogo" style="color:#E09F4B;">Catálogo</a>` +
          `<a href="/quienes-somos" style="color:#E09F4B;">Quiénes Somos</a>` +
          `<a href="/agendar" style="color:#E09F4B;">Costos y Agenda</a>` +
          `</nav></div>`;

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="robots" content="${robots}" />`,
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(route.description)}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${staticFallbackShell}</div>`);

  if (BASE_PREFIX) {
    html = html.replace(/(href|src|srcset)="\/assets\//g, `$1="${BASE_PREFIX}/assets/`);
  }
  return html;
}

async function main() {
  const baseHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  for (const route of ROUTES) {
    const outPath = path.join(DIST_DIR, route.file);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, renderRouteHtml(baseHtml, route), 'utf8');
  }

  // Copia 404.html limpia para mirrors estáticos (GitHub Pages)
  const fallback404 = renderRouteHtml(baseHtml, {
    ...ROUTES[0],
    path: '/',
    title: 'Carlos Acosta Producciones | Página no encontrada',
    noindex: true,
  });
  await fs.writeFile(path.join(DIST_DIR, '404.html'), fallback404, 'utf8');
  console.log(`[prerender] Generadas ${ROUTES.length} rutas HTML estáticas en dist/`);
}

main().catch((err) => {
  console.error('[prerender] Fallo:', err);
  process.exit(1);
});
