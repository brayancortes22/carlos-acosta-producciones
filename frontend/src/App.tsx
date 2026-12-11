import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { fetchPortfolio, fetchPublicSite } from './api/client';
import { LegalPage } from './components/LegalPages';
import { CmsAdminPage } from './pages/CmsAdminPage';
import { HomePage } from './pages/HomePage';
import type { PortfolioItem, ServiceItem, SiteSettings } from './types/studio';

export function App() {
  const [settings, setSettings] = useState<SiteSettings>({});
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  const refreshPublicData = useCallback(() => {
    Promise.all([fetchPublicSite(), fetchPortfolio('all')])
      .then(([siteRes, portRes]) => {
        setSettings(siteRes.settings);
        setServices(siteRes.services);
        setPortfolio(portRes.items);
      })
      .catch(() => {
        // Fallback resiliente si la API aún inicia
      });
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              settings={settings}
              services={services}
              portfolio={portfolio}
              onRefresh={refreshPublicData}
            />
          }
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
    </BrowserRouter>
  );
}
