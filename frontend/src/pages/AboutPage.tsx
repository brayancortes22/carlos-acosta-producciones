import { Aperture, Award, Calendar, Compass, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageAtmosphericHeader } from '../components/common/PageAtmosphericHeader';
import { FounderZDepthSection } from '../components/FounderZDepthSection';
import type { SiteSettings } from '../types/studio';

interface AboutPageProps {
  settings: SiteSettings;
}

const STUDIO_PILLARS = [
  {
    icon: Compass,
    number: '01',
    title: 'Planificación & Guion Visual',
    text: 'Definimos objetivo comercial, locación, ventana de luz natural u hora azul y permisos aeronáuticos antes de encender cámaras.',
  },
  {
    icon: Aperture,
    number: '02',
    title: 'Captura Tierra + Aire Sincronizada',
    text: 'Integramos fotografía editorial, cámaras cinema estabilizadas y drones FPV/cinema 4K para contar la historia desde múltiples ángulos.',
  },
  {
    icon: Layers,
    number: '03',
    title: 'Postproducción, Compresión & Marketing',
    text: 'Colorimetría calibrada, edición sonora y entrega ligera lista para web, pantallas y campañas de pauta digital.',
  },
];

export function AboutPage({ settings }: AboutPageProps) {
  return (
    <div className="min-h-screen">
      <PageAtmosphericHeader
        stageNumber="02"
        eyebrow="Nuestra Historia & Propósito"
        title="Quiénes"
        accentWord="Somos"
        subtitle="Un estudio independiente colombiano enfocado en dirección audiovisual, fotografía estratégica y cinematografía aérea con drones para marcas y eventos."
        actions={
          <Link
            to="/agendar"
            className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#04060A] transition hover:bg-[#7DD3FC]"
          >
            <Calendar className="h-4 w-4" />
            Trabaja con nosotros
          </Link>
        }
      />

      <FounderZDepthSection settings={settings} />

      <section className="relative z-20 mx-auto max-w-7xl px-6 pb-24 pt-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            <Award className="h-3.5 w-3.5" />
            Metodología del Estudio
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Cómo convertimos una idea en producción real
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STUDIO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className="curatorial-card card-glow-mesh rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-tech text-xs text-slate-400">FASE {pillar.number}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{pillar.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
