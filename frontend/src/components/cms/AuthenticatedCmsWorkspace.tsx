import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  fetchAdminAppointments,
  fetchAdminPortfolio,
  fetchAdminPortfolioTrash,
  fetchAdminServices,
  fetchPublicSite,
  fetchStorageStats,
  type StorageStatsResponse,
} from '../../api/client';
import type {
  AdminUser,
  AppointmentItem,
  PortfolioItem,
  ServiceItem,
  SiteSettings,
} from '../../types/studio';
import { StudioLogoLoader } from '../common/StudioLogoLoader';
import { AppointmentsManager } from './AppointmentsManager';
import { BulkWebpOptimizer } from './BulkWebpOptimizer';
import { CmsWorkspaceTabs, type CmsTab } from './CmsWorkspaceTabs';
import { MediaUploaderCard } from './MediaUploaderCard';
import { SecurityBackupPanel } from './SecurityBackupPanel';
import { ServicePricingManager } from './ServicePricingManager';
import { SiteSettingsManager } from './SiteSettingsManager';

interface AuthenticatedCmsWorkspaceProps {
  user: AdminUser;
  onLogout: () => Promise<void>;
}

export function AuthenticatedCmsWorkspace({
  user,
  onLogout,
}: AuthenticatedCmsWorkspaceProps) {
  const [tab, setTab] = useState<CmsTab>('media');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [trashedItems, setTrashedItems] = useState<PortfolioItem[]>([]);
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({});
  const [storageStats, setStorageStats] = useState<StorageStatsResponse | null>(null);
  const [loaded, setLoaded] = useState(false);

  const loadWorkspaceData = useCallback(async () => {
    const [svcRes, portRes, trashRes, aptRes, siteRes, storageRes] = await Promise.all([
      fetchAdminServices(),
      fetchAdminPortfolio(),
      fetchAdminPortfolioTrash().catch(() => ({ items: [] as PortfolioItem[] })),
      fetchAdminAppointments(),
      fetchPublicSite(),
      fetchStorageStats().catch(() => null),
    ]);
    setServices(svcRes.services);
    setPortfolio(portRes.items);
    setTrashedItems(trashRes.items);
    setAppointments(aptRes.appointments);
    setSettings(siteRes.settings);
    setStorageStats(storageRes);
    setLoaded(true);
  }, []);

  useEffect(() => {
    void loadWorkspaceData();
  }, [loadWorkspaceData]);

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/"
            className="mb-2 inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#E09F4B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al sitio público
          </Link>
          <h1 className="font-display text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
            Estudio CMS · {user.fullName}
          </h1>
          <p className="text-xs text-[#9AA9BD]">{user.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
          <Link
            to="/catalogo"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E09F4B]/45 bg-[#E09F4B]/12 px-4 py-2 text-xs font-semibold text-[#E09F4B] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
          >
            Ver Álbum en vivo
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-[#C6D0DF] transition hover:border-rose-400/50 hover:text-rose-200"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </div>

      <CmsWorkspaceTabs
        activeTab={tab}
        appointmentsCount={appointments.length}
        trashCount={trashedItems.length}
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
            <MediaUploaderCard
              items={portfolio}
              trashedItems={trashedItems}
              maxUploadMb={storageStats?.maxUploadMb ?? 120}
              onRefresh={loadWorkspaceData}
            />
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
          {tab === 'security' && <SecurityBackupPanel storageStats={storageStats} />}
        </>
      )}
    </div>
  );
}
