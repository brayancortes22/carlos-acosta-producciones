import { useState } from 'react';
import { Save } from 'lucide-react';
import { updateSiteSettings } from '../../api/client';
import type { SiteSettings } from '../../types/studio';

interface SiteSettingsManagerProps {
  settings: SiteSettings;
  onRefresh: () => Promise<void>;
}

const EDITABLE_FIELDS: Array<{ key: string; label: string; multiline?: boolean }> = [
  { key: 'brand_name', label: 'Nombre de la marca' },
  { key: 'hero_title', label: 'Titular principal de inicio' },
  { key: 'hero_subtitle', label: 'Subtítulo de inicio', multiline: true },
  { key: 'founder_bio', label: 'Biografía del Director / Piloto', multiline: true },
  { key: 'years_experience', label: 'Años de experiencia (ej. 8+)' },
  { key: 'uaeac_license', label: 'Registro / Licencia aérea UAEAC (opcional)' },
  { key: 'featured_clients', label: 'Marcas o clientes destacados', multiline: true },
  { key: 'email', label: 'Correo de contacto' },
  { key: 'phone_display', label: 'Teléfono visible' },
  { key: 'whatsapp_number', label: 'Número WhatsApp (solo dígitos con código país)' },
  { key: 'facebook_url', label: 'Enlace oficial Facebook' },
  { key: 'instagram_url', label: 'Enlace oficial Instagram (opcional)' },
  { key: 'youtube_url', label: 'Enlace canal YouTube (opcional)' },
];

export function SiteSettingsManager({ settings, onRefresh }: SiteSettingsManagerProps) {
  const [formState, setFormState] = useState<SiteSettings>({ ...settings });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await updateSiteSettings(formState);
      await onRefresh();
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="curatorial-card space-y-4 rounded-2xl p-6">
      <h2 className="font-display text-xl font-bold text-[#F4EFE6]">
        Identidad, Credenciales y Contacto
      </h2>

      {EDITABLE_FIELDS.map((field) => (
        <label key={field.key} className="block text-xs">
          <span className="mb-1.5 block text-[#C6D0DF]">{field.label}</span>
          {field.multiline ? (
            <textarea
              rows={2}
              value={formState[field.key] ?? ''}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              className="w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
            />
          ) : (
            <input
              value={formState[field.key] ?? ''}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
            />
          )}
        </label>
      ))}

      {saved && (
        <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-200">
          Configuración e identidad actualizadas.
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#E09F4B] px-6 py-2.5 text-xs font-bold text-[#0B121B] hover:bg-[#EFC27F]"
      >
        <Save className="h-4 w-4" />
        {saving ? 'Guardando…' : 'Guardar configuración'}
      </button>
    </form>
  );
}
