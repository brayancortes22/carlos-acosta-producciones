import { useEffect, useRef, useState } from 'react';

export interface ScrollStateRef {
  progress: number;
  heroExit: number;
  droneFocus: number;
  droneStep: number;
}

export function useScrollStage(overrideStep: number | null = null) {
  const scrollRef = useRef<ScrollStateRef>({
    progress: 0,
    heroExit: 0,
    droneFocus: 0,
    droneStep: 0,
  });
  const [activeFlightStep, setActiveFlightStep] = useState(0);

  useEffect(() => {
    if (overrideStep !== null) {
      scrollRef.current.droneStep = overrideStep;
      setActiveFlightStep(overrideStep);
    }
  }, [overrideStep]);

  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const vh = Math.max(window.innerHeight, 1);
      const isMobile = window.innerWidth < 1024;

      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      const heroExit = Math.min(1, Math.max(0, y / (vh * 0.72)));

      const droneSection = document.getElementById('servicios-dron');
      let droneFocus = 0;
      let computedStep = 0;

      if (droneSection) {
        const rect = droneSection.getBoundingClientRect();
        const exitThreshold = isMobile ? vh * 0.25 : vh * 0.42;
        const inView = rect.top < vh * 0.85 && rect.bottom > exitThreshold;
        if (inView) {
          const totalTravel = Math.max(rect.height - vh * 0.35, 1);
          const traveled = Math.min(totalTravel, Math.max(0, vh * 0.65 - rect.top));
          const ratio = traveled / totalTravel;
          droneFocus = isMobile
            ? Math.min(1, Math.max(0.65, (rect.bottom - exitThreshold) / (vh * 0.35)))
            : Math.min(1, Math.max(0.25, Math.sin(ratio * Math.PI) * 1.4 + 0.35));

          let bestDist = Number.POSITIVE_INFINITY;
          for (let idx = 0; idx < 5; idx += 1) {
            const stEl = document.getElementById(`flight-station-${idx}`);
            if (!stEl) continue;
            const sr = stEl.getBoundingClientRect();
            const center = sr.top + sr.height * 0.5;
            const dist = Math.abs(center - vh * 0.54);
            if (dist < bestDist) {
              bestDist = dist;
              computedStep = idx;
            }
          }
        }
      }

      scrollRef.current.progress = progress;
      scrollRef.current.heroExit = heroExit;
      scrollRef.current.droneFocus = droneFocus;

      if (overrideStep === null && scrollRef.current.droneStep !== computedStep) {
        scrollRef.current.droneStep = computedStep;
        setActiveFlightStep(computedStep);
      }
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
  }, [overrideStep]);

  return { scrollRef, activeFlightStep };
}
