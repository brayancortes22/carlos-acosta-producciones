import { CalendarDays, DollarSign, Film, Images, Settings } from 'lucide-react';

export type CmsTab = 'media' | 'bulk_webp' | 'pricing' | 'appointments' | 'settings';

interface CmsWorkspaceTabsProps {
  activeTab: CmsTab;
  appointmentsCount: number;
  onSelect: (tab: CmsTab) => void;
}

export function CmsWorkspaceTabs({
  activeTab,
  appointmentsCount,
  onSelect,
}: CmsWorkspaceTabsProps) {
  const tabs: Array<[CmsTab, string, typeof Film]> = [
    ['media', 'Portafolio & Carga', Film],
    ['bulk_webp', 'Optimizador Masivo WebP', Images],
    ['pricing', 'Costos y Servicios', DollarSign],
    ['appointments', `Citas (${appointmentsCount})`, CalendarDays],
    ['settings', 'Identidad & Contacto', Settings],
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {tabs.map(([key, label, Icon]) => (
        <button
          key={key}
          type="button"
          onClick={() => onSelect(key)}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === key
              ? 'bg-[#38BDF8] text-[#04060A] shadow-[0_0_20px_rgba(56,189,248,0.28)]'
              : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#38BDF8]/50'
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </button>
      ))}
    </div>
  );
}
