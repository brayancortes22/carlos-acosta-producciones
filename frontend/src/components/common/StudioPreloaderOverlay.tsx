import { memo, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FastForward } from 'lucide-react';
import { assetUrl } from '../../utils/assetUrl';

const INTRO_SEEN_KEY = 'ca_studio_intro_seen_v1';

interface StudioPreloaderOverlayProps {
  onBootComplete: () => void;
  brandName?: string;
}

export const StudioPreloaderOverlay = memo(function StudioPreloaderOverlay({
  onBootComplete,
  brandName = 'Carlos Acosta Producciones',
}: StudioPreloaderOverlayProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [routeBar, setRouteBar] = useState(false);

  const [introActive, setIntroActive] = useState(() => {
    if (typeof window === 'undefined' || !isHome) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.localStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setRouteBar(true);
    const timer = window.setTimeout(() => setRouteBar(false), 360);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!introActive) {
      onBootComplete();
      return;
    }

    let cancelled = false;
    const finishIntro = () => {
      if (cancelled) return;
      try {
        window.localStorage.setItem(INTRO_SEEN_KEY, '1');
      } catch {
        // Sin almacenamiento persistente disponible
      }
      setClosing(true);
      onBootComplete();
      window.setTimeout(() => {
        if (!cancelled) setIntroActive(false);
      }, 450);
    };

    // Máximo 2.8s para el destello de apertura sin impedir ver ni leer el Hero desde el ms 0
    const timer = window.setTimeout(finishIntro, 2400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [introActive, onBootComplete]);

  const handleSkip = () => {
    try {
      window.localStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignorado
    }
    setClosing(true);
    onBootComplete();
    window.setTimeout(() => setIntroActive(false), 260);
  };

  return (
    <>
      {introActive && isHome && (
        <div
          aria-hidden={closing}
          className={`pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4 transition-opacity duration-300 ${
            closing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[#F4EFE6]/20 bg-[#0B121B]/90 py-1.5 pl-4 pr-2 backdrop-blur-md shadow-xl">
            <img
              src={assetUrl('/assets/logo-carlos-acosta-sm.webp')}
              alt={brandName}
              width={240}
              height={172}
              className="h-6 w-auto object-contain"
            />
            <span className="text-xs font-medium text-[#D4CDC2]">Apertura de óptica</span>
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-[#E09F4B] px-4 text-xs font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
            >
              Saltar intro
              <FastForward className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] transition-opacity duration-200 ${
          routeBar ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="h-full w-1/2 animate-pulse bg-gradient-to-r from-[#6FAED4] via-[#E09F4B] to-[#6FAED4]" />
      </div>
    </>
  );
});
