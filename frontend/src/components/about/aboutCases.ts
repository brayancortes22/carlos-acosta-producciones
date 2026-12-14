import type { PortfolioItem } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';

export type WorkflowHudMode = 'capture' | 'edit' | 'deliver';

export interface DiveCaseItem {
  id: string;
  title: string;
  ticketRows: [string, string, string];
  keySlug: string;
  description: string;
  mediaType: 'image' | 'video';
  src: string;
  poster?: string | null;
  hudMode: WorkflowHudMode;
  actionHref?: string;
  actionLabel?: string;
}

const WORKFLOW_PHASES: DiveCaseItem[] = [
  {
    id: 'fase-01-captura',
    title: 'FASE 01 · RODAJE',
    ticketRows: ['CÁMARA CINEMA 4K', 'DRONES FPV / ESTABILIZADOR', 'CAPTURA'],
    keySlug: '// fase 01 · grabación y fotografía',
    description:
      '— primero llegamos a locación para grabar secuencias aéreas con drones y capturar fotografía profesional con iluminación y óptica precisa.',
    mediaType: 'image',
    src: assetUrl('/assets/carlos-fase-1-rodaje.webp'),
    hudMode: 'capture',
  },
  {
    id: 'fase-02-edicion',
    title: 'FASE 02 · EDICIÓN',
    ticketRows: ['MONTAJE & COLOR', 'DISEÑO SONORO / H.264', 'POSTPRO'],
    keySlug: '// fase 02 · edición y colorimetría',
    description:
      '— luego editamos cada toma cuadro a cuadro, calibramos color cinematográfico y convertimos fotos y videos pesados a formatos livianos.',
    mediaType: 'image',
    src: assetUrl('/assets/carlos-fase-2-edicion.webp'),
    hudMode: 'edit',
  },
  {
    id: 'fase-03-entrega',
    title: 'FASE 03 · ENTREGA',
    ticketRows: ['CATÁLOGO VISUAL 3D', 'REELS & PAUTA DIGITAL', 'ENTREGA'],
    keySlug: '// fase 03 · catálogo y marketing',
    description:
      '— por último publicamos tu paquete en nuestro catálogo visual 3D listo para campañas de publicidad, redes sociales y venta directa.',
    mediaType: 'image',
    src: assetUrl('/assets/carlos-fase-3-catalogo.webp'),
    hudMode: 'deliver',
    actionHref: '/catalogo',
    actionLabel: 'Abrir Álbum 3D',
  },
];

export function buildDiveCases(portfolio: PortfolioItem[]): DiveCaseItem[] {
  const realCount = portfolio.filter((item) => item.published).length;
  if (realCount === 0) return WORKFLOW_PHASES;

  return WORKFLOW_PHASES.map((phase, index) =>
    index === 2
      ? {
          ...phase,
          ticketRows: ['ÁLBUM VISUAL 3D', `${realCount}+ PIEZAS ACTIVAS`, 'ENTREGA'],
        }
      : phase,
  );
}
