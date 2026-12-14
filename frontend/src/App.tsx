import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { fetchPortfolio, fetchPublicSite } from './api/client';
import { StudioLogoLoader } from './components/common/StudioLogoLoader';
import { StudioPreloaderOverlay } from './components/common/StudioPreloaderOverlay';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPages';
import { Navbar } from './components/Navbar';
import { useScrollStage } from './hooks/useScrollStage';
import { HomePage } from './pages/HomePage';
import { CinemaStageCanvas } from './scenes/CinemaStageCanvas';
import { ThreeErrorBoundary } from './scenes/ThreeErrorBoundary';
import type { PortfolioItem, ServiceItem, SiteSettings } from './types/studio';

const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const BookingPage = lazy(() =>
  import('./pages/BookingPage').then((m) => ({ default: m.BookingPage })),
);
const CmsAdminPage = lazy(() =>
  import('./pages/CmsAdminPage').then((m) => ({ default: m.CmsAdminPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function StudioRouterShell() {
  const { pathname } = useLocation();
  const [settings, setSettings] = useState<SiteSettings>({});
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [bootComplete, setBootComplete] = useState(false);
  const [overrideDroneStep, setOverrideDroneStep] = useState<number | null>(null);
  const hasLoadedRef = useRef(false);
  const prevAdminRef = useRef(false);

  const { scrollRef, activeFlightStep } = useScrollStage(overrideDroneStep);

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

    if (!hasLoadedRef.current || leftAdmin) {
      refreshPublicData();
    }
  }, [refreshPublicData, pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  const isAdminRoute = pathname.startsWith('/admin');
  const isHomeRoute = pathname === '/';

  return (
    <div className="relative min-h-screen bg-[#0A1222] text-[#F8FAFC]">
      {!isAdminRoute && (
        <StudioPreloaderOverlay
          brandName={settings.brand_name}
          onBootComplete={handleBootComplete}
        />
      )}

      {!isAdminRoute && (
        <ThreeErrorBoundary>
          <CinemaStageCanvas
            bootComplete={bootComplete}
            activeOnHome={isHomeRoute}
            scrollRef={scrollRef}
          />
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
            <Route
              path="/catalogo"
              element={<CatalogPage items={portfolio} services={services} />}
            />
            <Route
              path="/quienes-somos"
              element={<AboutPage settings={settings} portfolio={portfolio} />}
            />
            <Route
              path="/agendar"
              element={<BookingPage services={services} settings={settings} />}
            />
            <Route path="/admin" element={<CmsAdminPage />} />
            <Route
              path="/privacidad"
              element={<LegalPage settings={settings} mode="privacy" />}
            />
            <Route
              path="/terminos"
              element={<LegalPage settings={settings} mode="terms" />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminRoute && <Footer settings={settings} />}
    </div>
  );
}

export function App() {
  const basename =
    import.meta.env.BASE_URL && import.meta.env.BASE_URL !== '/'
      ? import.meta.env.BASE_URL.replace(/\/$/, '')
      : undefined;

  return (
    <BrowserRouter basename={basename}>
      <StudioRouterShell />
    </BrowserRouter>
  );
}
