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
  { key: 'hero_title', label: 'Titular principal Hero' },
  { key: 'hero_subtitle', label: 'Subtítulo Hero', multiline: true },
  { key: 'founder_bio', label: 'Biografía del Director / Piloto', multiline: true },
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
      <h2 className="font-display text-xl font-bold text-white">
        Identidad, Textos y Canales de Contacto
      </h2>

      {EDITABLE_FIELDS.map((field) => (
        <label key={field.key} className="block text-xs">
          <span className="mb-1.5 block text-slate-300">{field.label}</span>
          {field.multiline ? (
            <textarea
              rows={2}
              value={formState[field.key] ?? ''}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
            />
          ) : (
            <input
              value={formState[field.key] ?? ''}
              onChange={(e) =>
                setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
            />
          )}
        </label>
      ))}

      {saved && (
        <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-2 text-xs text-emerald-200">
          Configuración del sitio actualizada.
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-2.5 text-xs font-semibold text-[#04060A] hover:bg-[#7DD3FC]"
      >
        <Save className="h-3.5 w-3.5" />
        {saving ? 'Guardando…' : 'Guardar configuración'}
      </button>
    </form>
  );
}
