import { useEffect, useRef } from 'react';

export interface PointerCoords {
  x: number;
  y: number;
}

export function usePointerParallax(disabled = false) {
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (event: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      pointerRef.current.x = (event.clientX / w) * 2 - 1;
      pointerRef.current.y = -((event.clientY / h) * 2 - 1);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [disabled]);

  return pointerRef;
}
