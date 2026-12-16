import { useEffect, useState } from 'react';
import { BookOpen, Home, Radar } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/not-found-drones.css';

function DroneQuadSvg({ scale = 1 }: { scale?: number }) {
  return (
    <svg
      width={Math.round(92 * scale)}
      height={Math.round(38 * scale)}
      viewBox="0 0 92 38"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="26"
        height="3"
        rx="1.5"
        fill="#CBD5E1"
        className="ca-drone-rotor"
      />
      <rect
        x="64"
        y="4"
        width="26"
        height="3"
        rx="1.5"
        fill="#CBD5E1"
        className="ca-drone-rotor"
      />
      <path d="M15 7v5m62-5v5M15 12h62" stroke="#6FAED4" strokeWidth="2" strokeLinecap="round" />
      <rect
        x="33"
        y="10"
        width="26"
        height="10"
        rx="4"
        fill="#131C28"
        stroke="#E09F4B"
        strokeWidth="1.4"
      />
      <circle cx="46" cy="24" r="4" fill="#0B121B" stroke="#6FAED4" strokeWidth="1.5" />
      <circle cx="46" cy="24" r="1.6" fill="#E09F4B" />
      <circle cx="15" cy="14" r="2" fill="#E09F4B" />
      <circle cx="77" cy="14" r="2" fill="#6FAED4" />
    </svg>
  );
}

const SCAN_STEPS = [
  'Desplegando drones de escaneo…',
  'Rastreando coordenadas del proyecto…',
  'Error 404 · Sector fuera de plano',
];

export function NotFoundPage() {
  const location = useLocation();
  const [scanIndex, setScanIndex] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setScanIndex(1), 900);
    const t2 = window.setTimeout(() => setScanIndex(2), 1800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [location.pathname]);

  return (
    <section
      aria-label="Página no encontrada 404"
      className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden bg-[#0B121B] px-6 pb-20 pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(111,174,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(111,174,212,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div
        aria-hidden="true"
        className="ca-radar-ring pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] rounded-full border border-[#6FAED4]/28"
      />
      <div
        aria-hidden="true"
        className="ca-radar-ring-delayed pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] rounded-full border border-[#E09F4B]/24"
      />

      <div
        aria-hidden="true"
        className="ca-laser-scanline pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-[#6FAED4] to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mb-6 flex w-full max-w-3xl flex-col items-center"
      >
        <div className="flex w-full items-center justify-around">
          <div className="ca-drone-patrol-a opacity-80">
            <DroneQuadSvg scale={0.78} />
          </div>
          <div className="ca-drone-patrol-c relative flex flex-col items-center">
            <DroneQuadSvg scale={1.15} />
            <div className="ca-scanner-cone h-24 w-40 bg-gradient-to-b from-[#E09F4B]/25 via-[#6FAED4]/10 to-transparent [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]" />
          </div>
          <div className="ca-drone-patrol-b opacity-80">
            <DroneQuadSvg scale={0.78} />
          </div>
        </div>
      </div>

      <div className="curatorial-card relative z-20 w-full max-w-xl rounded-3xl p-7 text-center shadow-[0_28px_72px_rgba(4,7,14,0.82)] sm:p-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#6FAED4]/35 bg-[#6FAED4]/10 px-3.5 py-1 text-xs font-semibold text-[#6FAED4]">
          <Radar className="h-3.5 w-3.5" />
          {SCAN_STEPS[scanIndex]}
        </p>

        <h1 className="font-display tabular-nums mt-5 text-7xl font-extrabold leading-none tracking-tight text-[#F4EFE6] sm:text-8xl">
          404
        </h1>

        <h2 className="font-display mt-3 text-xl font-bold text-[#F4EFE6] sm:text-2xl">
          La página no se encuentra disponible
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[#C6D0DF]">
          Nuestros drones recorrieron la ruta{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-[#E09F4B]">
            {location.pathname}
          </code>{' '}
          y no encontraron ninguna toma activa. Puedes regresar al inicio o explorar nuestras producciones.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-6 py-3 text-xs font-bold text-[#0B121B] transition hover:bg-[#EFC27F]"
          >
            <Home className="h-4 w-4" />
            Regresar al inicio
          </Link>
          <Link
            to="/catalogo"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold text-[#F4EFE6] transition hover:border-[#6FAED4]"
          >
            <BookOpen className="h-4 w-4 text-[#6FAED4]" />
            Explorar catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
