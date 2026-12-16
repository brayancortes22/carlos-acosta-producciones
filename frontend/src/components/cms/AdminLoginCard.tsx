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
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B121B] px-6 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(111,174,212,0.14),transparent_60%)]"
      />
      <form
        onSubmit={onSubmit}
        className="curatorial-card relative z-10 w-full max-w-md space-y-5 rounded-3xl p-8 shadow-[0_24px_70px_rgba(2,6,18,0.8)]"
      >
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#E09F4B] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al sitio público
        </Link>

        <div className="flex items-center gap-3.5">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E09F4B]/40 bg-[#E09F4B]/12 text-[#E09F4B]">
            <Shield className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#F4EFE6]">Estudio CMS</h1>
            <p className="text-xs text-[#9AA9BD]">Panel privado · Carlos Acosta Producciones</p>
          </div>
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block text-[#C6D0DF]">Correo administrador</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => onChangeEmail(e.target.value)}
            placeholder="correo@estudio.com"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-3 text-[#F4EFE6] focus:border-[#E09F4B] focus:outline-none"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block text-[#C6D0DF]">Contraseña</span>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => onChangePassword(e.target.value)}
            placeholder="••••••••••••"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-3 text-[#F4EFE6] focus:border-[#E09F4B] focus:outline-none"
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
          className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#E09F4B] py-3.5 text-sm font-bold text-[#0B121B] transition hover:bg-[#EFC27F] disabled:opacity-60"
        >
          {submitting ? 'Ingresando…' : 'Entrar al Estudio'}
        </button>
      </form>
    </div>
  );
}
