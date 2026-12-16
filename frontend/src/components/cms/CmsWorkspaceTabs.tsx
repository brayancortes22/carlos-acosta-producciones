import { CalendarDays, DollarSign, Film, Images, Settings, ShieldCheck } from 'lucide-react';

export type CmsTab =
  | 'media'
  | 'bulk_webp'
  | 'pricing'
  | 'appointments'
  | 'settings'
  | 'security';

interface CmsWorkspaceTabsProps {
  activeTab: CmsTab;
  appointmentsCount: number;
  trashCount: number;
  onSelect: (tab: CmsTab) => void;
}

export function CmsWorkspaceTabs({
  activeTab,
  appointmentsCount,
  trashCount,
  onSelect,
}: CmsWorkspaceTabsProps) {
  const tabs: Array<[CmsTab, string, typeof Film]> = [
    [
      'media',
      trashCount > 0 ? `Portafolio (${trashCount} en papelera)` : 'Portafolio & Carga',
      Film,
    ],
    ['bulk_webp', 'Optimizador Masivo WebP', Images],
    ['pricing', 'Costos y Servicios', DollarSign],
    ['appointments', `Agenda (${appointmentsCount})`, CalendarDays],
    ['settings', 'Identidad & Licencias', Settings],
    ['security', 'Disco, Respaldo & Clave', ShieldCheck],
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {tabs.map(([key, label, Icon]) => (
        <button
          key={key}
          type="button"
          onClick={() => onSelect(key)}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition ${
            activeTab === key
              ? 'bg-[#E09F4B] text-[#0B121B] shadow-[0_6px_18px_rgba(224,159,75,0.25)]'
              : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-[#6FAED4]/55 hover:text-[#F4EFE6]'
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  );
}
