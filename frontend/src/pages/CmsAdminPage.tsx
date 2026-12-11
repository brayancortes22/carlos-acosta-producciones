import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, DollarSign, Film, LogOut, Settings, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  fetchAdminAppointments,
  fetchAdminPortfolio,
  fetchAdminServices,
  fetchCurrentAdmin,
  fetchPublicSite,
  loginAdmin,
  logoutAdmin,
} from '../api/client';
import { AppointmentsManager } from '../components/cms/AppointmentsManager';
import { MediaUploaderCard } from '../components/cms/MediaUploaderCard';
import { ServicePricingManager } from '../components/cms/ServicePricingManager';
import { SiteSettingsManager } from '../components/cms/SiteSettingsManager';
import type {
  AdminUser,
  AppointmentItem,
  PortfolioItem,
  ServiceItem,
  SiteSettings,
} from '../types/studio';

type AuthGateStatus = 'checking' | 'unauthenticated' | 'authenticated';
type CmsTab = 'media' | 'pricing' | 'appointments' | 'settings';

function AuthenticatedCmsWorkspace({
  user,
  onLogout,
}: {
  user: AdminUser;
  onLogout: () => Promise<void>;
}) {
  const [tab, setTab] = useState<CmsTab>('media');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({});
  const [loaded, setLoaded] = useState(false);

  const loadWorkspaceData = useCallback(async () => {
    const [svcRes, portRes, aptRes, siteRes] = await Promise.all([
      fetchAdminServices(),
      fetchAdminPortfolio(),
      fetchAdminAppointments(),
      fetchPublicSite(),
    ]);
    setServices(svcRes.services);
    setPortfolio(portRes.items);
    setAppointments(aptRes.appointments);
    setSettings(siteRes.settings);
    setLoaded(true);
  }, []);

  useEffect(() => {
    void loadWorkspaceData();
  }, [loadWorkspaceData]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link to="/" className="mb-2 inline-flex items-center gap-2 text-xs text-[#38BDF8]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al sitio público
          </Link>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            CMS Studio · {user.fullName}
          </h1>
          <p className="font-tech text-xs text-slate-400">{user.email}</p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2 text-xs text-slate-200 hover:border-rose-400/50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Cerrar sesión
        </button>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {(
          [
            ['media', 'Portafolio & Compresión', Film],
            ['pricing', 'Costos y Servicios', DollarSign],
            ['appointments', `Citas (${appointments.length})`, CalendarDays],
            ['settings', 'Identidad & Contacto', Settings],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === key
                ? 'bg-[#38BDF8] text-[#04060A]'
                : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#38BDF8]/50'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {!loaded ? (
        <p className="text-sm text-slate-400">Cargando panel del estudio…</p>
      ) : (
        <>
          {tab === 'media' && (
            <MediaUploaderCard items={portfolio} onRefresh={loadWorkspaceData} />
          )}
          {tab === 'pricing' && (
            <ServicePricingManager services={services} onRefresh={loadWorkspaceData} />
          )}
          {tab === 'appointments' && (
            <AppointmentsManager appointments={appointments} onRefresh={loadWorkspaceData} />
          )}
          {tab === 'settings' && (
            <SiteSettingsManager settings={settings} onRefresh={loadWorkspaceData} />
          )}
        </>
      )}
    </main>
  );
}

export function CmsAdminPage() {
  const [authStatus, setAuthStatus] = useState<AuthGateStatus>('checking');
  const [user, setUser] = useState<AdminUser | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCurrentAdmin()
      .then((res) => {
        if (!res.user) {
          setUser(null);
          setAuthStatus('unauthenticated');
          return;
        }
        setUser(res.user);
        setAuthStatus('authenticated');
      })
      .catch(() => {
        setUser(null);
        setAuthStatus('unauthenticated');
      });
  }, []);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await loginAdmin(email, password);
      setUser(res.user);
      setAuthStatus('authenticated');
      setPassword('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Acceso denegado.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin().catch(() => undefined);
    setUser(null);
    setAuthStatus('unauthenticated');
  };

  // Hard Route Gating (Regla 28): no montar ni renderizar el CMS hasta validar sesión real
  if (authStatus === 'checking') {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <p className="font-tech text-xs uppercase tracking-widest text-slate-400">
          Verificando sesión segura del estudio…
        </p>
      </main>
    );
  }

  if (authStatus !== 'authenticated' || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 py-16">
        <form
          onSubmit={handleLogin}
          className="curatorial-card w-full max-w-md space-y-5 rounded-3xl p-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-xs text-[#38BDF8]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al sitio web
          </Link>

          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Acceso CMS</h1>
              <p className="text-xs text-slate-400">Carlos Acosta Producciones</p>
            </div>
          </div>

          <label className="block text-sm">
            <span className="mb-1.5 block text-slate-300">Correo administrador</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@estudio.com"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1.5 block text-slate-300">Contraseña</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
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
            className="w-full rounded-full bg-[#38BDF8] py-3.5 text-sm font-semibold text-[#04060A] hover:bg-[#7DD3FC]"
          >
            {submitting ? 'Ingresando…' : 'Entrar al estudio'}
          </button>
        </form>
      </main>
    );
  }

  return <AuthenticatedCmsWorkspace user={user} onLogout={handleLogout} />;
}
