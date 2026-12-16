import { useState } from 'react';
import { Download, HardDrive, KeyRound, ShieldCheck } from 'lucide-react';
import {
  changeAdminPassword,
  downloadStudioBackup,
  type StorageStatsResponse,
} from '../../api/client';
import { formatBytesCompact } from '../../utils/format';

interface SecurityBackupPanelProps {
  storageStats: StorageStatsResponse | null;
}

export function SecurityBackupPanel({ storageStats }: SecurityBackupPanelProps) {
  const [downloading, setDownloading] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const usedMb = storageStats ? storageStats.totalBytes / (1024 * 1024) : 0;
  const quotaMb = storageStats?.quotaMb ?? 500;
  const pct = Math.min(100, Math.round((usedMb / Math.max(quotaMb, 1)) * 100));

  const handleDownloadBackup = async () => {
    setDownloading(true);
    setFeedback(null);
    try {
      const blob = await downloadStudioBackup();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `carlos-acosta-respaldo-${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({
        kind: 'ok',
        text: 'Respaldo ZIP descargado con la base de datos y todas tus fotos/videos.',
      });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'No fue posible descargar el respaldo.',
      });
    } finally {
      setDownloading(false);
    }
  };

  const handlePasswordChange = async (event: React.FormEvent) => {
    event.preventDefault();
    setSavingPassword(true);
    setFeedback(null);
    try {
      await changeAdminPassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setFeedback({ kind: 'ok', text: 'Contraseña de acceso actualizada correctamente.' });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'No se pudo cambiar la contraseña.',
      });
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="curatorial-card space-y-4 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <HardDrive className="h-5 w-5 text-[#6FAED4]" />
          <h2 className="font-display text-xl font-bold text-[#F4EFE6]">
            Almacenamiento &amp; Copias de Seguridad
          </h2>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B121B]/80 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#C6D0DF]">Uso actual del volumen</span>
            <span className="tabular-nums font-semibold text-[#F4EFE6]">
              {usedMb.toFixed(1)} MB / {quotaMb} MB ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-all ${
                pct > 80 ? 'bg-rose-500' : 'bg-gradient-to-r from-[#6FAED4] to-[#E09F4B]'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          {storageStats && (
            <p className="mt-2.5 text-xs text-[#9AA9BD]">
              Base de datos: {formatBytesCompact(storageStats.dbBytes)} · Archivos:{' '}
              {formatBytesCompact(storageStats.uploadsBytes)} · Límite por subida:{' '}
              {storageStats.maxUploadMb} MB
            </p>
          )}
        </div>

        <p className="text-xs leading-relaxed text-[#C6D0DF]">
          Descarga una copia completa en ZIP con tus citas, configuraciones, servicios y archivos
          subidos para guardarla en Google Drive o en tu equipo personal.
        </p>

        <button
          type="button"
          disabled={downloading}
          onClick={handleDownloadBackup}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#E09F4B] px-6 py-3 text-xs font-bold text-[#0B121B] transition hover:bg-[#EFC27F] disabled:opacity-60"
        >
          <Download className="h-4 w-4" />
          {downloading ? 'Generando archivo ZIP…' : 'Descargar respaldo completo (.zip)'}
        </button>
      </section>

      <form onSubmit={handlePasswordChange} className="curatorial-card space-y-4 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <KeyRound className="h-5 w-5 text-[#E09F4B]" />
          <h2 className="font-display text-xl font-bold text-[#F4EFE6]">
            Cambiar Contraseña de Acceso
          </h2>
        </div>

        <p className="flex items-center gap-2 text-xs text-[#9AA9BD]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
          El acceso queda protegido tras 5 intentos fallidos por 15 minutos.
        </p>

        <label className="block text-xs">
          <span className="mb-1.5 block text-[#C6D0DF]">Contraseña actual *</span>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>

        <label className="block text-xs">
          <span className="mb-1.5 block text-[#C6D0DF]">Nueva contraseña (mín. 8 caracteres) *</span>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>

        {feedback && (
          <p
            role="status"
            className={`rounded-xl border px-4 py-2.5 text-xs ${
              feedback.kind === 'ok'
                ? 'border-emerald-500/35 bg-emerald-950/30 text-emerald-200'
                : 'border-rose-500/40 bg-rose-950/35 text-rose-200'
            }`}
          >
            {feedback.text}
          </p>
        )}

        <button
          type="submit"
          disabled={savingPassword}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E09F4B]/50 bg-[#E09F4B]/15 px-6 py-2.5 text-xs font-bold text-[#E09F4B] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
        >
          {savingPassword ? 'Actualizando…' : 'Actualizar contraseña'}
        </button>
      </form>
    </div>
  );
}
