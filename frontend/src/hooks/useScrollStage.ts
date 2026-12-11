import { useEffect, useRef } from 'react';

export interface ScrollStateRef {
  progress: number;
  heroExit: number;
  droneFocus: number;
}

export function useScrollStage() {
  const scrollRef = useRef<ScrollStateRef>({
    progress: 0,
    heroExit: 0,
    droneFocus: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const vh = Math.max(window.innerHeight, 1);

      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      const heroExit = Math.min(1, Math.max(0, y / (vh * 0.72)));

      const droneSection = document.getElementById('servicios-dron');
      let droneFocus = 0;
      if (droneSection) {
        const rect = droneSection.getBoundingClientRect();
        // Foco máximo cuando el encabezado de Servicios 3D cruza la mitad superior de pantalla
        const visibility =
          rect.top < vh * 0.85 && rect.bottom > vh * 0.25 ? 1 : 0;
        const fadeEdge = Math.min(
          1,
          Math.max(0, (rect.bottom - vh * 0.15) / (vh * 0.35)),
        );
        droneFocus = visibility * fadeEdge;
      }

      scrollRef.current.progress = progress;
      scrollRef.current.heroExit = heroExit;
      scrollRef.current.droneFocus = droneFocus;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return scrollRef;
}
