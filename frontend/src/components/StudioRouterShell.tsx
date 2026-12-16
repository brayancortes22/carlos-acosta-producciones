import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { fetchPortfolio, fetchPublicSite } from '../api/client';
import {
  STATIC_DEMO_PORTFOLIO,
  STATIC_DEMO_SERVICES,
  STATIC_DEMO_SETTINGS,
} from '../api/staticDemoData';
import { useRouteSeo } from '../hooks/useRouteSeo';
import { useScrollStage } from '../hooks/useScrollStage';
import { HomePage } from '../pages/HomePage';
import { ThreeErrorBoundary } from '../scenes/ThreeErrorBoundary';
import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';
import { StudioLogoLoader } from './common/StudioLogoLoader';
import { StudioPreloaderOverlay } from './common/StudioPreloaderOverlay';
import { WhatsAppFloatingCta } from './common/WhatsAppFloatingCta';
import { Footer } from './Footer';
import { LegalPage } from './LegalPages';
import { Navbar } from './Navbar';

const CinemaStageCanvas = lazy(() =>
  import('../scenes/CinemaStageCanvas').then((m) => ({ default: m.CinemaStageCanvas })),
);
const CatalogPage = lazy(() =>
  import('../pages/CatalogPage').then((m) => ({ default: m.CatalogPage })),
);
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const BookingPage = lazy(() =>
  import('../pages/BookingPage').then((m) => ({ default: m.BookingPage })),
);
const CmsAdminPage = lazy(() =>
  import('../pages/CmsAdminPage').then((m) => ({ default: m.CmsAdminPage })),
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

export function StudioRouterShell() {
  const { pathname } = useLocation();
  const [settings, setSettings] = useState<SiteSettings>(STATIC_DEMO_SETTINGS);
  const [services, setServices] = useState<ServiceItem[]>(STATIC_DEMO_SERVICES);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(STATIC_DEMO_PORTFOLIO);
  const [bootComplete, setBootComplete] = useState(false);
  const [overrideDroneStep, setOverrideDroneStep] = useState<number | null>(null);
  const [mountWebglStage, setMountWebglStage] = useState(false);
  const hasLoadedRef = useRef(false);
  const prevAdminRef = useRef(false);

  const { scrollRef, activeFlightStep } = useScrollStage(overrideDroneStep);
  const isAdminRoute = pathname.startsWith('/admin');
  const isHomeRoute = pathname === '/';

  useRouteSeo(pathname, settings.brand_name);

  const refreshPublicData = useCallback(() => {
    Promise.all([fetchPublicSite(), fetchPortfolio('all')])
      .then(([siteRes, portRes]) => {
        setSettings(siteRes.settings);
        setServices(siteRes.services);
        setPortfolio(portRes.items);
        hasLoadedRef.current = true;
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const isNowAdmin = pathname.startsWith('/admin');
    const leftAdmin = prevAdminRef.current && !isNowAdmin;
    prevAdminRef.current = isNowAdmin;
    if (!hasLoadedRef.current || leftAdmin) refreshPublicData();
  }, [refreshPublicData, pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    if (!isHomeRoute) {
      setMountWebglStage(false);
      return;
    }
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const lowPower =
      Boolean(nav.connection?.saveData) ||
      (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) ||
      (typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 2);

    if (reducedMotion || lowPower) {
      setMountWebglStage(false);
      return;
    }

    const timer = window.setTimeout(() => setMountWebglStage(true), 320);
    return () => window.clearTimeout(timer);
  }, [isHomeRoute]);

  const handleBootComplete = useCallback(() => setBootComplete(true), []);

  return (
    <div className="relative min-h-screen bg-[#0B121B] text-[#F4EFE6]">
      {!isAdminRoute && (
        <StudioPreloaderOverlay
          brandName={settings.brand_name}
          onBootComplete={handleBootComplete}
        />
      )}

      {isHomeRoute && mountWebglStage && (
        <ThreeErrorBoundary>
          <Suspense fallback={null}>
            <CinemaStageCanvas
              bootComplete={bootComplete}
              activeOnHome={isHomeRoute}
              scrollRef={scrollRef}
            />
          </Suspense>
        </ThreeErrorBoundary>
      )}

      {!isAdminRoute && <Navbar settings={settings} />}

      <main>
        <Suspense
          fallback={
            <StudioLogoLoader
              subtitle="C.A PRODUCCIONES · CARGANDO SECCIÓN"
              message="Preparando escena y recursos del estudio…"
            />
          }
        >
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  settings={settings}
                  services={services}
                  portfolio={portfolio}
                  activeDroneStep={activeFlightStep}
                  onFocusDroneStep={setOverrideDroneStep}
                />
              }
            />
            <Route path="/catalogo" element={<CatalogPage items={portfolio} services={services} />} />
            <Route
              path="/quienes-somos"
              element={<AboutPage settings={settings} portfolio={portfolio} />}
            />
            <Route
              path="/agendar"
              element={<BookingPage services={services} settings={settings} />}
            />
            <Route path="/admin" element={<CmsAdminPage />} />
            <Route path="/privacidad" element={<LegalPage settings={settings} mode="privacy" />} />
            <Route path="/terminos" element={<LegalPage settings={settings} mode="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminRoute && <Footer settings={settings} />}
      {!isAdminRoute && <WhatsAppFloatingCta whatsappNumber={settings.whatsapp_number} />}
    </div>
  );
}
