import { DroneServicesGuide } from '../components/DroneServicesGuide';
import { HeroLensSection } from '../components/HeroLensSection';
import { StudioEquipmentShowcase } from '../components/home/StudioEquipmentShowcase';
import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  activeDroneStep: number;
  onFocusDroneStep: (index: number) => void;
}

export function HomePage({
  settings,
  services,
  portfolio,
  activeDroneStep,
  onFocusDroneStep,
}: HomePageProps) {
  return (
    <div className="relative">
      <HeroLensSection settings={settings} />

      <DroneServicesGuide
        services={services}
        portfolio={portfolio}
        activeStep={activeDroneStep}
        onFocusStep={onFocusDroneStep}
      />

      <StudioEquipmentShowcase featuredItems={portfolio} />
    </div>
  );
}
