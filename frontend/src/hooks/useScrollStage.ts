import { useEffect, useRef, useState } from 'react';

export interface ScrollStateRef {
  progress: number;
  heroExit: number;
  droneFocus: number;
  droneStep: number;
  onUpdate?: () => void;
}

interface LayoutMetrics {
  docHeight: number;
  vh: number;
  isMobile: boolean;
  sectionTop: number;
  sectionBottom: number;
  sectionHeight: number;
  stationCenters: number[];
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
      scrollRef.current.onUpdate?.();
    }
  }, [overrideStep]);

  useEffect(() => {
    let scrollRafId = 0;
    let measureRafId = 0;

    const metrics: LayoutMetrics = {
      docHeight: 1,
      vh: Math.max(window.innerHeight, 1),
      isMobile: window.innerWidth < 1024,
      sectionTop: 0,
      sectionBottom: 0,
      sectionHeight: 0,
      stationCenters: [],
    };

    const measure = () => {
      measureRafId = 0;
      const y = window.scrollY;
      const vh = Math.max(window.innerHeight, 1);
      metrics.vh = vh;
      metrics.isMobile = window.innerWidth < 1024;
      metrics.docHeight = Math.max(document.documentElement.scrollHeight - vh, 1);

      const droneSection = document.getElementById('servicios-dron');
      if (!droneSection) {
        metrics.sectionHeight = 0;
        metrics.stationCenters = [];
        return;
      }

      const rect = droneSection.getBoundingClientRect();
      metrics.sectionTop = rect.top + y;
      metrics.sectionBottom = rect.bottom + y;
      metrics.sectionHeight = rect.height;

      const centers: number[] = [];
      for (let idx = 0; idx < 5; idx += 1) {
        const stEl = document.getElementById(`flight-station-${idx}`);
        if (!stEl) continue;
        const sr = stEl.getBoundingClientRect();
        centers[idx] = sr.top + y + sr.height * 0.5;
      }
      metrics.stationCenters = centers;
    };

    // Sin lecturas DOM (getBoundingClientRect/scrollHeight) dentro de scroll -> 0ms Forced Reflow
    const compute = () => {
      scrollRafId = 0;
      const y = window.scrollY;
      const { docHeight, vh, isMobile, sectionTop, sectionBottom, sectionHeight, stationCenters } =
        metrics;

      const progress = Math.min(1, Math.max(0, y / docHeight));
      const heroExit = Math.min(1, Math.max(0, y / (vh * 0.72)));

      let droneFocus = 0;
      let computedStep = 0;

      if (sectionHeight > 0) {
        const relTop = sectionTop - y;
        const relBottom = sectionBottom - y;
        const exitThreshold = isMobile ? vh * 0.25 : vh * 0.42;

        if (relTop < vh * 0.85 && relBottom > exitThreshold) {
          const totalTravel = Math.max(sectionHeight - vh * 0.35, 1);
          const traveled = Math.min(totalTravel, Math.max(0, vh * 0.65 - relTop));
          const ratio = traveled / totalTravel;
          droneFocus = isMobile
            ? Math.min(1, Math.max(0.65, (relBottom - exitThreshold) / (vh * 0.35)))
            : Math.min(1, Math.max(0.25, Math.sin(ratio * Math.PI) * 1.4 + 0.35));

          const targetCenter = y + vh * 0.54;
          let bestDist = Number.POSITIVE_INFINITY;
          for (let idx = 0; idx < stationCenters.length; idx += 1) {
            const centerY = stationCenters[idx];
            if (centerY === undefined) continue;
            const dist = Math.abs(centerY - targetCenter);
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

      scrollRef.current.onUpdate?.();
    };

    const scheduleMeasureAndCompute = () => {
      if (measureRafId) return;
      measureRafId = window.requestAnimationFrame(() => {
        measure();
        compute();
      });
    };

    const onScroll = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(compute);
      }
    };

    measure();
    compute();

    const ro = new ResizeObserver(scheduleMeasureAndCompute);
    ro.observe(document.documentElement);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasureAndCompute, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleMeasureAndCompute);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (measureRafId) window.cancelAnimationFrame(measureRafId);
    };
  }, [overrideStep]);

  return { scrollRef, activeFlightStep };
}
