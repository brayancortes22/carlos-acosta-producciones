import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Workflow2DStorySection } from '../components/about/Workflow2DStorySection';
import { FounderZDepthSection } from '../components/FounderZDepthSection';
import type { PortfolioItem, SiteSettings } from '../types/studio';

interface AboutPageProps {
  settings: SiteSettings;
  portfolio: PortfolioItem[];
}

export function AboutPage({ settings, portfolio }: AboutPageProps) {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-4 pt-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
            Estudio &amp; Proceso de Producción
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
            Quiénes Somos
          </h1>
        </div>
        <Link
          to="/agendar"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
        >
          <Calendar className="h-4 w-4" />
          Trabaja con nosotros
        </Link>
      </div>

      <FounderZDepthSection settings={settings} portfolio={portfolio} />

      <Workflow2DStorySection />
    </div>
  );
}
