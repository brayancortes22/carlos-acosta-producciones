import { memo, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { assetUrl } from '../../utils/assetUrl';

interface StudioPreloaderOverlayProps {
  onBootComplete: () => void;
  brandName?: string;
}

export const StudioPreloaderOverlay = memo(function StudioPreloaderOverlay({
  onBootComplete,
  brandName = 'Carlos Acosta Producciones',
}: StudioPreloaderOverlayProps) {
  const location = useLocation();
  const [bootVisible, setBootVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [progress, setProgress] = useState(18);
  const [routeBar, setRouteBar] = useState(false);

  useEffect(() => {
    setRouteBar(true);
    const timer = window.setTimeout(() => setRouteBar(false), 420);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  useEffect(() => {
    let cancelled = false;
    const minWait = new Promise<void>((resolve) => window.setTimeout(resolve, 750));

    const preloadImg = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const fontsReady =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const safetyTimeout = new Promise<void>((resolve) => window.setTimeout(resolve, 2200));

    const ticker = window.setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + 11 : prev));
    }, 95);

    Promise.race([
      Promise.all([
        minWait,
        fontsReady,
        preloadImg(assetUrl('/assets/logo-carlos-acosta.webp')),
        preloadImg(assetUrl('/assets/aerial-night-plate.webp')),
      ]),
      safetyTimeout,
    ]).then(() => {
      if (cancelled) return;
      window.clearInterval(ticker);
      setProgress(100);
      setFadingOut(true);
      onBootComplete();
      window.setTimeout(() => {
        if (!cancelled) setBootVisible(false);
      }, 420);
    });

    return () => {
      cancelled = true;
      window.clearInterval(ticker);
    };
  }, [onBootComplete]);

  return (
    <>
      {bootVisible && (
        <div
          aria-hidden={fadingOut}
          className={`fixed inset-0 z-[130] flex flex-col items-center justify-center gap-6 bg-[#0A1222] transition-opacity duration-500 ${
            fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
            <span className="absolute inset-0 rounded-full border border-[#38BDF8]/20" />
            <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#38BDF8] border-r-amber-300/80" />
            <img
              src={assetUrl('/assets/logo-carlos-acosta.webp')}
              alt={brandName}
              width={912}
              height={653}
              className="relative z-10 h-16 w-auto object-contain px-3 drop-shadow-[0_0_24px_rgba(56,189,248,0.4)]"
            />
          </div>

          <div className="text-center">
            <p className="font-tech text-[11px] uppercase tracking-[0.28em] text-[#38BDF8]">
              C.A PRODUCCIONES · CALIBRANDO ÓPTICA
            </p>
            <p className="font-tech mt-2 text-xs text-slate-400">{progress}%</p>
          </div>
        </div>
      )}

      {/* Barra superior continua al navegar entre vistas */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[140] h-[3px] overflow-hidden transition-opacity duration-200 ${
          routeBar ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-[#38BDF8] via-amber-300 to-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.75)]" />
      </div>
    </>
  );
});
