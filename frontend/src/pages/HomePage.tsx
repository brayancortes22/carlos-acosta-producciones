import { ArrowRight, Calendar, Images, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DroneServicesGuide } from '../components/DroneServicesGuide';
import { HeroLensSection } from '../components/HeroLensSection';
import { StudioEquipmentShowcase } from '../components/home/StudioEquipmentShowcase';
import { StudioMarqueeBanner } from '../components/home/StudioMarqueeBanner';
import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';

interface HomePageProps {
  settings: SiteSettings;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  activeDroneStep: number;
  onFocusDroneStep: (index: number | null) => void;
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

      <StudioMarqueeBanner />

      <DroneServicesGuide
        services={services}
        activeStep={activeDroneStep}
        onFocusStep={onFocusDroneStep}
      />

      <StudioEquipmentShowcase featuredItems={portfolio} />

      {/* Accesos curatoriales hacia las vistas dedicadas del estudio */}
      <section className="relative z-20 mx-auto max-w-7xl px-6 pb-24 pt-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Link
            to="/catalogo"
            className="curatorial-card card-glow-mesh group rounded-2xl p-6"
          >
            <Images className="h-6 w-6 text-[#38BDF8]" />
            <h3 className="font-display mt-4 text-xl font-bold text-white">
              Catálogo de Fotos &amp; Reels
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Explora nuestras producciones optimizadas en WebP y video 4K por especialidad.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-transform group-hover:translate-x-1">
              Abrir Catálogo <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            to="/quienes-somos"
            className="curatorial-card card-glow-mesh group rounded-2xl p-6"
          >
            <Users className="h-6 w-6 text-[#38BDF8]" />
            <h3 className="font-display mt-4 text-xl font-bold text-white">
              Quiénes Somos
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Conoce a Carlos Eduardo Acosta, nuestro equipo técnico y nuestra metodología de rodaje.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-transform group-hover:translate-x-1">
              Conocer el Estudio <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            to="/agendar"
            className="curatorial-card group rounded-2xl border-[#38BDF8]/35 bg-[#38BDF8]/10 p-6 hover:border-[#38BDF8]"
          >
            <Calendar className="h-6 w-6 text-[#38BDF8]" />
            <h3 className="font-display mt-4 text-xl font-bold text-white">
              Costos &amp; Agenda Online
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-200">
              Consulta tarifas referenciales o solicita cotización y separa tu fecha de grabación.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-transform group-hover:translate-x-1">
              Agendar Ahora <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
