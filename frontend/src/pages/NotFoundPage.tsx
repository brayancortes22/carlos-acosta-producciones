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
        fill="#BAE6FD"
        className="ca-drone-rotor"
      />
      <rect
        x="64"
        y="4"
        width="26"
        height="3"
        rx="1.5"
        fill="#BAE6FD"
        className="ca-drone-rotor"
      />
      <path d="M15 7v5m62-5v5M15 12h62" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <rect
        x="33"
        y="10"
        width="26"
        height="10"
        rx="4"
        fill="#0F172A"
        stroke="#38BDF8"
        strokeWidth="1.4"
      />
      <circle cx="46" cy="24" r="4" fill="#070D1A" stroke="#38BDF8" strokeWidth="1.5" />
      <circle cx="46" cy="24" r="1.6" fill="#38BDF8" />
      <circle cx="15" cy="14" r="2" fill="#FBBF24" />
      <circle cx="77" cy="14" r="2" fill="#38BDF8" />
    </svg>
  );
}

const SCAN_STEPS = [
  'DESPLEGANDO DRONES DE ESCANEO...',
  'RASTREANDO COORDENADAS DE PRODUCCIÓN...',
  'ERROR 404 // SECTOR FUERA DE PLANO',
];

export function NotFoundPage() {
  const location = useLocation();
  const [scanIndex, setScanIndex] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setScanIndex(1), 900);
    const t2 = window.setTimeout(() => setScanIndex(2), 1900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [location.pathname]);

  return (
    <section
      aria-label="Página no encontrada 404"
      className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden bg-[#050914] px-6 pb-20 pt-28"
    >
      {/* Cuadrícula radar de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      {/* Ondas sonar radar */}
      <div
        aria-hidden="true"
        className="ca-radar-ring pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-[#38BDF8]/30"
      />
      <div
        aria-hidden="true"
        className="ca-radar-ring-delayed pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] rounded-full border border-[#FBBF24]/25"
      />

      {/* Línea láser horizontal escaneando toda la pantalla */}
      <div
        aria-hidden="true"
        className="ca-laser-scanline pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_24px_#38BDF8]"
      />

      {/* Escuadrón de 3 drones animados patrullando + haz de escaneo */}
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
            <div className="ca-scanner-cone h-24 w-40 bg-gradient-to-b from-[#38BDF8]/30 via-[#38BDF8]/10 to-transparent [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]" />
          </div>
          <div className="ca-drone-patrol-b opacity-80">
            <DroneQuadSvg scale={0.78} />
          </div>
        </div>
      </div>

      {/* Tarjeta central Error 404 */}
      <div className="specular-glass relative z-20 w-full max-w-xl rounded-3xl border border-[#38BDF8]/35 p-7 text-center shadow-[0_28px_72px_rgba(2,6,18,0.85)] sm:p-10">
        <p className="font-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
          <Radar className="h-3.5 w-3.5 animate-pulse" />
          {SCAN_STEPS[scanIndex]}
        </p>

        <h1 className="font-display mt-5 bg-gradient-to-b from-white via-[#E0F2FE] to-[#38BDF8] bg-clip-text text-7xl font-extrabold leading-none tracking-tight text-transparent sm:text-8xl">
          404
        </h1>

        <h2 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
          La página no se encuentra disponible
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Nuestros drones escanearon la ruta{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 font-tech text-xs text-[#FBBF24]">
            {location.pathname}
          </code>{' '}
          y no localizaron ninguna toma activa. Puedes regresar al inicio o explorar nuestras producciones.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#070D1A] shadow-[0_10px_28px_rgba(56,189,248,0.35)] transition hover:-translate-y-0.5 hover:bg-[#7DD3FC]"
          >
            <Home className="h-4 w-4" />
            Regresar al inicio
          </Link>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
          >
            <BookOpen className="h-4 w-4 text-[#38BDF8]" />
            Explorar catálogo 3D
          </Link>
        </div>
      </div>
    </section>
  );
}
