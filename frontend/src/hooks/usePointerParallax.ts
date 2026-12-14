import { useEffect, useRef } from 'react';

export interface PointerCoords {
  x: number;
  y: number;
}

export function usePointerParallax(disabled = false) {
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let vw = Math.max(window.innerWidth, 1);
    let vh = Math.max(window.innerHeight, 1);

    const onResize = () => {
      vw = Math.max(window.innerWidth, 1);
      vh = Math.max(window.innerHeight, 1);
    };

    const onMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / vw) * 2 - 1;
      pointerRef.current.y = -((event.clientY / vh) * 2 - 1);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [disabled]);

  return pointerRef;
}
