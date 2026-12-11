import { useEffect, useRef, useState } from 'react';
import { usePointerParallax } from '../hooks/usePointerParallax';
import { useScrollStage } from '../hooks/useScrollStage';
import { CinemaStageScene } from './CinemaStageScene';

export function CinemaStageCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useScrollStage();
  const pointerRef = usePointerParallax();
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let stage: CinemaStageScene | null = null;
    try {
      stage = new CinemaStageScene({
        canvas,
        scrollRef,
        pointerRef,
        onContextLost: () => setFallbackActive(true),
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && stage) {
        stage.resize(rect.width, rect.height);
      }
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && stage) {
          stage.setVisible(entry.isIntersecting && !document.hidden);
        }
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      stage?.setVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      stage?.dispose();
    };
  }, [pointerRef, scrollRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {fallbackActive ? (
        <div
          className="h-full w-full opacity-25 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/aerial-night-plate.webp')" }}
        />
      ) : (
        <canvas ref={canvasRef} className="block h-full w-full" />
      )}
    </div>
  );
}
