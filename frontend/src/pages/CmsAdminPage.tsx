import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, LogOut } from 'lucide-react';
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
import { AdminLoginCard } from '../components/cms/AdminLoginCard';
import { AppointmentsManager } from '../components/cms/AppointmentsManager';
import { BulkWebpOptimizer } from '../components/cms/BulkWebpOptimizer';
import { CmsWorkspaceTabs, type CmsTab } from '../components/cms/CmsWorkspaceTabs';
import { MediaUploaderCard } from '../components/cms/MediaUploaderCard';
import { ServicePricingManager } from '../components/cms/ServicePricingManager';
import { SiteSettingsManager } from '../components/cms/SiteSettingsManager';
import { StudioLogoLoader } from '../components/common/StudioLogoLoader';
import type {
  AdminUser,
  AppointmentItem,
  PortfolioItem,
  ServiceItem,
  SiteSettings,
} from '../types/studio';

type AuthGateStatus = 'checking' | 'unauthenticated' | 'authenticated';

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
          <Link to="/" className="mb-2 inline-flex items-center gap-2 text-xs text-[#38BDF8] hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al sitio público
          </Link>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Estudio CMS · {user.fullName}
          </h1>
          <p className="font-tech text-xs text-slate-400">{user.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2 text-xs font-semibold text-[#38BDF8] transition hover:bg-[#38BDF8] hover:text-[#04060A]"
          >
            Ver Álbum en vivo
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-slate-200 transition hover:border-rose-400/50 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            Cerrar sesión
          </button>
        </div>
      </div>

      <CmsWorkspaceTabs
        activeTab={tab}
        appointmentsCount={appointments.length}
        onSelect={setTab}
      />

      {!loaded ? (
        <StudioLogoLoader
          compact
          subtitle="ESTUDIO CMS · SINCRONIZANDO"
          message="Cargando portafolio, servicios y citas del estudio…"
        />
      ) : (
        <>
          {tab === 'media' && (
            <MediaUploaderCard items={portfolio} onRefresh={loadWorkspaceData} />
          )}
          {tab === 'bulk_webp' && <BulkWebpOptimizer />}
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
        <StudioLogoLoader
          subtitle="ESTUDIO CMS · ACCESO PRIVADO"
          message="Verificando sesión segura del estudio…"
        />
      </main>
    );
  }

  if (authStatus !== 'authenticated' || !user) {
    return (
      <AdminLoginCard
        email={email}
        password={password}
        error={error}
        submitting={submitting}
        onChangeEmail={setEmail}
        onChangePassword={setPassword}
        onSubmit={handleLogin}
      />
    );
  }

  return <AuthenticatedCmsWorkspace user={user} onLogout={handleLogout} />;
}
