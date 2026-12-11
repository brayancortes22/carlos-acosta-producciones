import { useCallback, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { fetchPortfolio, fetchPublicSite } from './api/client';
import { StudioPreloaderOverlay } from './components/common/StudioPreloaderOverlay';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPages';
import { Navbar } from './components/Navbar';
import { useScrollStage } from './hooks/useScrollStage';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { CatalogPage } from './pages/CatalogPage';
import { CmsAdminPage } from './pages/CmsAdminPage';
import { HomePage } from './pages/HomePage';
import { CinemaStageCanvas } from './scenes/CinemaStageCanvas';
import { ThreeErrorBoundary } from './scenes/ThreeErrorBoundary';
import type { PortfolioItem, ServiceItem, SiteSettings } from './types/studio';

function StudioRouterShell() {
  const { pathname } = useLocation();
  const [settings, setSettings] = useState<SiteSettings>({});
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [bootComplete, setBootComplete] = useState(false);
  const [overrideDroneStep, setOverrideDroneStep] = useState<number | null>(null);

  const { scrollRef, activeFlightStep } = useScrollStage(overrideDroneStep);

  const refreshPublicData = useCallback(() => {
    Promise.all([fetchPublicSite(), fetchPortfolio('all')])
      .then(([siteRes, portRes]) => {
        setSettings(siteRes.settings);
        setServices(siteRes.services);
        setPortfolio(portRes.items);
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    refreshPublicData();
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
          <Route path="/catalogo" element={<CatalogPage items={portfolio} />} />
          <Route path="/quienes-somos" element={<AboutPage settings={settings} />} />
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer settings={settings} />}
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <StudioRouterShell />
    </BrowserRouter>
  );
}
