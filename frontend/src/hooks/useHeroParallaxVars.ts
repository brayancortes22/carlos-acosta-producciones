import { useEffect, useRef } from 'react';

export function useHeroParallaxVars<T extends HTMLElement>() {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMql.matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let currentScroll = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
      currentScroll += (scrollRatio - currentScroll) * 0.1;

      el.style.setProperty('--hero-px', currentX.toFixed(4));
      el.style.setProperty('--hero-py', currentY.toFixed(4));
      el.style.setProperty('--hero-sy', currentScroll.toFixed(4));

      const settled =
        Math.abs(targetX - currentX) < 0.001 &&
        Math.abs(targetY - currentY) < 0.001 &&
        Math.abs(scrollRatio - currentScroll) < 0.001;

      rafId = settled ? 0 : window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      wake();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      wake();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', wake);
    };
  }, []);

  return containerRef;
}
