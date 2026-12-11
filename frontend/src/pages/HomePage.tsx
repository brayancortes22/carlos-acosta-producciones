import { useEffect, useState } from 'react';
import { BookingSection } from '../components/BookingSection';
import { DroneServicesGuide } from '../components/DroneServicesGuide';
import { Footer } from '../components/Footer';
import { FounderZDepthSection } from '../components/FounderZDepthSection';
import { HeroLensSection } from '../components/HeroLensSection';
import { Navbar } from '../components/Navbar';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { PricingSection } from '../components/PricingSection';
import { CinemaStageCanvas } from '../scenes/CinemaStageCanvas';
import { ThreeErrorBoundary } from '../scenes/ThreeErrorBoundary';
import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  onRefresh?: () => void;
}

export function HomePage({
  settings,
  services,
  portfolio,
  onRefresh,
}: HomePageProps) {
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(
    services[0]?.slug || 'filmacion-drones',
  );

  useEffect(() => {
    onRefresh?.();
  }, [onRefresh]);

  return (
    <div className="relative min-h-screen bg-[#04060A] text-[#F8FAFC]">
      <ThreeErrorBoundary>
        <CinemaStageCanvas />
      </ThreeErrorBoundary>

      <Navbar settings={settings} />

      <main>
        <HeroLensSection settings={settings} />
        <DroneServicesGuide
          services={services}
          onSelectService={setSelectedServiceSlug}
        />
        <FounderZDepthSection settings={settings} />
        <PortfolioGallery items={portfolio} />
        <PricingSection
          services={services}
          onSelectService={setSelectedServiceSlug}
        />
        <BookingSection
          services={services}
          settings={settings}
          preselectedServiceSlug={selectedServiceSlug}
        />
      </main>

      <Footer settings={settings} />
    </div>
  );
}
