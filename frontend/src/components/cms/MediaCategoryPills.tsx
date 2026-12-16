import { Camera, Film, Globe, Navigation, Sparkles } from 'lucide-react';
import type { ServiceCategory } from '../../types/studio';

const CATEGORY_PILLS: Array<{ key: ServiceCategory; label: string; Icon: typeof Camera }> = [
  { key: 'drone', label: 'Drones 4K', Icon: Navigation },
  { key: 'fotografia', label: 'Fotografía Pro', Icon: Camera },
  { key: 'video', label: 'Video & Cine', Icon: Film },
  { key: 'eventos', label: 'Eventos', Icon: Sparkles },
  { key: 'marketing', label: 'Marketing', Icon: Globe },
];

interface MediaCategoryPillsProps {
  selected: ServiceCategory;
  onSelect: (category: ServiceCategory) => void;
}

export function MediaCategoryPills({ selected, onSelect }: MediaCategoryPillsProps) {
  return (
    <div>
      <span className="mb-2 block text-xs font-medium text-[#C6D0DF]">
        Categoría del trabajo *
      </span>
      <div className="flex flex-wrap gap-2">
        {CATEGORY_PILLS.map(({ key, label, Icon }) => {
          const active = selected === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelect(key)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-[#E09F4B] bg-[#E09F4B] text-[#0B121B]'
                  : 'border-white/15 bg-[#0B121B]/80 text-[#C6D0DF] hover:border-[#6FAED4]/55'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
