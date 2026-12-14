import { useEffect, useRef, useState } from 'react';
import { BookOpen, Calendar, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../../styles/workflow-story-2d.css';
import { Scene01Capture2D } from './Scene01Capture2D';
import { Scene02Editing2D } from './Scene02Editing2D';
import { Scene03Delivery2D } from './Scene03Delivery2D';

const STORY_STEPS = [
  {
    id: 'step-captura',
    number: '01',
    tag: 'PASO 01 // FILMACIÓN & DRON',
    title: 'Llegamos, encuadramos y disparamos cuadro a cuadro',
    description:
      'Desde la cámara en tierra con estabilizador hasta tomas aéreas con dron, capturamos cada ángulo en secuencia real de trabajo para sacar la mejor historia de tu marca o evento.',
    highlight: 'Tomas sincronizadas tierra + aire · apertura fotográfica dinámica',
    Scene: Scene01Capture2D,
  },
  {
    id: 'step-edicion',
    number: '02',
    tag: 'PASO 02 // EDICIÓN & COLORIMETRÍA',
    title: 'Subimos color, balanceamos luz y recortamos cada toma',
    description:
      'Refinamos saturación, contraste y temperatura de color foto por foto, cortamos los mejores momentos en línea de tiempo y comprimimos cada archivo para que cargue al instante sin perder nitidez.',
    highlight: 'Etalonaje calibrado +/- color · montaje rítmico y compresión WebP/MP4',
    Scene: Scene02Editing2D,
  },
  {
    id: 'step-entrega',
    number: '03',
    tag: 'PASO 03 // ENTREGA AL CLIENTE',
    title: 'Lo enviamos listo en tu álbum interactivo, laptop y iPad',
    description:
      'Entregamos todo tu paquete ordenado para que el cliente revise, hojee su álbum desde el computador o tablet, descargue sus fotos y lance sus campañas digitales el mismo día.',
    highlight: 'Álbum 3D privado · formatos para redes, pauta Ads y pantallas',
    Scene: Scene03Delivery2D,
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
      { threshold: 0.48 },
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
          <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            Proceso Ilustrado en 2D
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-bold text-white sm:text-4xl">
            Conoce cómo <span className="font-editorial italic text-[#38BDF8]">trabajamos</span>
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
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-tech text-[11px] uppercase tracking-wider transition ${
                activeIndex === idx
                  ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC]'
                  : 'border-white/15 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              Paso {step.number}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {STORY_STEPS.map((step, idx) => {
          const { Scene } = step;
          const isFocused = activeIndex === idx;
          const reverseLayout = idx % 2 === 1;

          return (
            <article
              key={step.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              data-step-index={idx}
              className={`curatorial-card grid grid-cols-1 items-center gap-6 rounded-3xl p-6 transition-all duration-500 sm:p-8 lg:grid-cols-12 ${
                isFocused
                  ? 'border-[#38BDF8]/45 shadow-[0_20px_54px_rgba(8,22,48,0.65)]'
                  : 'border-white/10 opacity-90'
              }`}
            >
              <div
                className={`space-y-4 lg:col-span-5 ${
                  reverseLayout ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1 font-tech text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {step.tag}
                </span>

                <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {step.description}
                </p>

                <p className="rounded-xl border border-white/10 bg-[#04060A]/60 px-3.5 py-2 font-tech text-[11px] text-[#FBBF24]">
                  {step.highlight}
                </p>

                {idx === STORY_STEPS.length - 1 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/catalogo"
                      className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#04060A] transition hover:bg-[#7DD3FC]"
                    >
                      <BookOpen className="h-4 w-4" />
                      Ver Álbum 3D
                    </Link>
                    <Link
                      to="/agendar"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#38BDF8]"
                    >
                      <Calendar className="h-4 w-4 text-[#38BDF8]" />
                      Agendar
                    </Link>
                  </div>
                )}
              </div>

              <div
                className={`overflow-hidden rounded-2xl border border-white/10 bg-[#050B16] shadow-inner lg:col-span-7 ${
                  reverseLayout ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <Scene />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
