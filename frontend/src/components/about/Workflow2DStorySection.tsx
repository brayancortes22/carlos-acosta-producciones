import { useEffect, useRef, useState } from 'react';
import { BookOpen, Calendar, Camera, SlidersHorizontal, TabletSmartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../utils/assetUrl';

const STORY_STEPS = [
  {
    id: 'step-captura',
    number: '01',
    tag: 'Rodaje en tierra y aire',
    title: 'Encuadramos y capturamos cada plano con intención',
    description:
      'Desde cámara estabilizada en tierra hasta vuelos de precisión con dron, registramos el entorno, la luz natural y el ritmo real de tu marca o evento.',
    highlight: 'Dirección de fotografía · Estabilización y tomas aéreas 4K',
    image: '/assets/carlos-fase-1-rodaje.webp',
    alt: 'Carlos Acosta en rodaje audiovisual con cámara y drone en locación',
    Icon: Camera,
  },
  {
    id: 'step-edicion',
    number: '02',
    tag: 'Colorimetría y montaje',
    title: 'Calibramos el color, el ritmo y la nitidez de cada pieza',
    description:
      'Balanceamos luces, pieles y contraste en posproducción, depuramos la selección cuadro a cuadro y exportamos entregas listas para web, TV y redes.',
    highlight: 'Gradación de color cinematográfica · Diseño sonoro y cortes verticales',
    image: '/assets/carlos-fase-2-edicion.webp',
    alt: 'Estación de edición y gradación de color en estudio de Carlos Acosta',
    Icon: SlidersHorizontal,
  },
  {
    id: 'step-entrega',
    number: '03',
    tag: 'Entrega privada al cliente',
    title: 'Recibe todo tu proyecto listo en álbum interactivo y en tus dispositivos',
    description:
      'Accede a tus fotografías y videos ordenados por campaña desde el computador, tablet o celular para aprobar, compartir y publicar sin pérdida de calidad.',
    highlight: 'Álbum interactivo por proyecto · Material listo para campañas',
    image: '/assets/carlos-fase-3-catalogo.webp',
    alt: 'Presentación de catálogo audiovisual y entregas al cliente en pantalla',
    Icon: TabletSmartphone,
  },
];

export function Workflow2DStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.stepIndex ?? '0');
            setActiveIndex(idx);
          }
        }
      },
      { threshold: 0.45 },
    );

    cardsRef.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="metodologia"
      className="relative z-20 mx-auto max-w-7xl px-6 pb-20 pt-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
            Cómo trabajamos paso a paso
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#F4EFE6] sm:text-4xl">
            Del rodaje en locación a tu entrega final
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {STORY_STEPS.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                cardsRef.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeIndex === idx
                  ? 'border-[#E09F4B] bg-[#E09F4B]/18 text-[#E09F4B]'
                  : 'border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:text-[#F4EFE6]'
              }`}
            >
              Paso {step.number}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {STORY_STEPS.map((step, idx) => {
          const isFocused = activeIndex === idx;
          const reverseLayout = idx % 2 === 1;
          const StepIcon = step.Icon;

          return (
            <article
              key={step.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              data-step-index={idx}
              className={`curatorial-card grid grid-cols-1 items-center gap-6 rounded-3xl p-6 transition-all duration-500 sm:p-8 lg:grid-cols-12 ${
                isFocused
                  ? 'border-[#E09F4B]/45 shadow-[0_20px_54px_rgba(4,9,18,0.65)]'
                  : 'border-white/10 opacity-95'
              }`}
            >
              <div
                className={`space-y-4 lg:col-span-5 ${
                  reverseLayout ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#6FAED4]/35 bg-[#6FAED4]/10 px-3 py-1 text-xs font-semibold text-[#6FAED4]">
                  <StepIcon className="h-3.5 w-3.5" />
                  Paso {step.number} · {step.tag}
                </span>

                <h3 className="font-display text-2xl font-bold leading-tight text-[#F4EFE6] sm:text-3xl">
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#C6D0DF] sm:text-base">
                  {step.description}
                </p>

                <p className="rounded-xl border border-white/10 bg-[#0B121B]/75 px-3.5 py-2.5 text-xs font-medium text-[#E09F4B]">
                  {step.highlight}
                </p>

                {idx === STORY_STEPS.length - 1 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/catalogo"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-bold text-[#0B121B] transition hover:bg-[#EFC27F]"
                    >
                      <BookOpen className="h-4 w-4" />
                      Ver Álbum
                    </Link>
                    <Link
                      to="/agendar"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#F4EFE6] transition hover:border-[#E09F4B]"
                    >
                      <Calendar className="h-4 w-4 text-[#E09F4B]" />
                      Agendar
                    </Link>
                  </div>
                )}
              </div>

              <div
                className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B121B] lg:col-span-7 ${
                  reverseLayout ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={assetUrl(step.image)}
                    alt={step.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B121B]/80 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#0B121B]/85 px-3.5 py-2 backdrop-blur-md">
                    <span className="tabular-nums text-xs font-semibold text-[#E09F4B]">
                      Fase {step.number}
                    </span>
                    <span className="text-xs font-medium text-[#C6D0DF]">{step.tag}</span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
