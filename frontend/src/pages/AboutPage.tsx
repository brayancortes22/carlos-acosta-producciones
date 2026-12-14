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
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 pb-3 pt-2">
        <div>
          <p className="font-tech text-[11px] uppercase tracking-[0.24em] text-[#38BDF8]">
            02 · ESTUDIO &amp; FLUJO DE PRODUCCIÓN
          </p>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quiénes <span className="font-editorial italic text-[#38BDF8]">Somos</span>
          </h1>
        </div>
        <Link
          to="/agendar"
          className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#04060A] transition hover:bg-[#7DD3FC]"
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
