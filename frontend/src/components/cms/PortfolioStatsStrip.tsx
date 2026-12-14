import { Film, Image as ImageIcon, Layers, Sparkles } from 'lucide-react';
import type { PortfolioItem } from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';

interface PortfolioStatsStripProps {
  items: PortfolioItem[];
}

export function PortfolioStatsStrip({ items }: PortfolioStatsStripProps) {
  const photos = items.filter((x) => x.mediaType === 'image').length;
  const videos = items.filter((x) => x.mediaType === 'video').length;
  const visibleCount = items.filter((x) => x.published).length;

  const totalOrig = items.reduce((acc, cur) => acc + Math.max(cur.originalBytes, 0), 0);
  const totalOpt = items.reduce((acc, cur) => acc + Math.max(cur.optimizedBytes, 0), 0);
  const savedBytes = Math.max(0, totalOrig - totalOpt);
  const savingsPct = totalOrig > 0 ? Math.round((savedBytes / totalOrig) * 100) : 0;

  const cards = [
    {
      label: 'Publicadas',
      value: `${visibleCount} / ${items.length}`,
      hint: 'En catálogo activo',
      Icon: Layers,
      accent: 'text-[#38BDF8]',
    },
    {
      label: 'Fotos WebP',
      value: String(photos),
      hint: 'Máx. 1600px ligeras',
      Icon: ImageIcon,
      accent: 'text-sky-300',
    },
    {
      label: 'Reels MP4',
      value: String(videos),
      hint: 'H.264 FastStart + poster',
      Icon: Film,
      accent: 'text-[#FBBF24]',
    },
    {
      label: 'Peso ahorrado',
      value: savingsPct > 0 ? `${savingsPct}%` : 'Web-Ready',
      hint: savedBytes > 0 ? `${formatBytesCompact(savedBytes)} liberados` : 'Listo para optimizar',
      Icon: Sparkles,
      accent: 'text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map(({ label, value, hint, Icon, accent }) => (
        <div
          key={label}
          className="curatorial-card flex items-center gap-3.5 rounded-2xl border border-white/10 px-4 py-3.5"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#04060A]/80">
            <Icon className={`h-4 w-4 ${accent}`} />
          </span>
          <div className="min-w-0">
            <p className="font-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
              {label}
            </p>
            <p className="font-display text-lg font-bold text-white sm:text-xl">{value}</p>
            <p className="truncate text-[11px] text-slate-400">{hint}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
