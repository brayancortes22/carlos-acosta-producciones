import { ArrowLeft, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminLoginCardProps {
  email: string;
  password: string;
  error: string | null;
  submitting: boolean;
  onChangeEmail: (val: string) => void;
  onChangePassword: (val: string) => void;
  onSubmit: (event: React.FormEvent) => void;
}

export function AdminLoginCard({
  email,
  password,
  error,
  submitting,
  onChangeEmail,
  onChangePassword,
  onSubmit,
}: AdminLoginCardProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#040812] px-6 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_60%)]"
      />
      <form
        onSubmit={onSubmit}
        className="curatorial-card relative z-10 w-full max-w-md space-y-5 rounded-3xl border border-[#38BDF8]/30 p-8 shadow-[0_24px_70px_rgba(2,6,18,0.8)]"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#38BDF8] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al sitio público
        </Link>

        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]">
            <Shield className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Estudio CMS</h1>
            <p className="font-tech text-xs text-slate-400">Carlos Acosta Producciones</p>
          </div>
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-300">Correo administrador</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder="correo@estudio.com"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-4 py-3 text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-300">Contraseña</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => onChangePassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-4 py-3 text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-rose-500/35 bg-rose-950/35 px-4 py-2.5 text-xs text-rose-200"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full cursor-pointer rounded-full bg-[#38BDF8] py-3.5 text-sm font-bold text-[#04060A] shadow-[0_8px_24px_rgba(56,189,248,0.3)] transition hover:bg-[#7DD3FC]"
        >
          {submitting ? 'Ingresando…' : 'Entrar al Estudio'}
        </button>
      </form>
    </main>
  );
}
