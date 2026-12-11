import { useEffect, useRef, useState } from 'react';
import { usePointerParallax } from '../hooks/usePointerParallax';
import type { ScrollStateRef } from '../hooks/useScrollStage';
import { CinemaStageScene } from './CinemaStageScene';

interface CinemaStageCanvasProps {
  bootComplete: boolean;
  activeOnHome: boolean;
  scrollRef: React.MutableRefObject<ScrollStateRef>;
}

export function CinemaStageCanvas({
  bootComplete,
  activeOnHome,
  scrollRef,
}: CinemaStageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<CinemaStageScene | null>(null);
  const pointerRef = usePointerParallax();
  const [fallbackActive, setFallbackActive] = useState(false);
  const [shutterSettled, setShutterSettled] = useState(false);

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
        activeOnHome,
        bootComplete,
        onRevealFinished: () => setShutterSettled(true),
        onContextLost: () => setFallbackActive(true),
      });
      sceneRef.current = stage;
    } catch {
      setFallbackActive(true);
      setShutterSettled(true);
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
      sceneRef.current = null;
    };
  }, [pointerRef, scrollRef]);

  useEffect(() => {
    sceneRef.current?.setRouteMode(activeOnHome);
  }, [activeOnHome]);

  useEffect(() => {
    if (bootComplete) {
      sceneRef.current?.triggerReveal();
    }
  }, [bootComplete]);

  // Durante el 1er segundo de apertura del lente en "/", el lente va delante del Hero (z-30) y luego pasa atrás (z-10)
  const layerZ = activeOnHome && !shutterSettled ? 'z-30' : 'z-10';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden transition-[z-index] ${layerZ}`}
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
