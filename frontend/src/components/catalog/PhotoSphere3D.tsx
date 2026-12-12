import { useEffect, useMemo, useRef, useState } from 'react';
import { Move } from 'lucide-react';
import type { PortfolioItem } from '../../types/studio';

interface PhotoSphere3DProps {
  items: PortfolioItem[];
  onSelectItem: (item: PortfolioItem) => void;
}

interface SphereSlot {
  slotIndex: number;
  item: PortfolioItem;
  ux: number;
  uy: number;
  uz: number;
  lat: number;
  lon: number;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

export function PhotoSphere3D({ items, onSelectItem }: PhotoSphere3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const washRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [radius, setRadius] = useState(290);
  const [cardWidth, setCardWidth] = useState(140);

  const slots = useMemo<SphereSlot[]>(() => {
    if (items.length === 0) return [];
    const total = Math.max(items.length, 15);
    return Array.from({ length: total }, (_, i) => {
      const y = 1 - (i / Math.max(total - 1, 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = i * GOLDEN_ANGLE;
      const ux = Math.cos(theta) * rad;
      const uz = Math.sin(theta) * rad;
      return {
        slotIndex: i,
        item: items[i % items.length]!,
        ux,
        uy: y,
        uz,
        lat: (Math.asin(y) * 180) / Math.PI,
        lon: (Math.atan2(ux, uz) * 180) / Math.PI,
      };
    });
  }, [items]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateMetrics = () => {
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || 560;
      const computedR = Math.max(125, Math.min(350, h * 0.4, w * 0.42));
      const cw = Math.round(Math.max(82, computedR * (w < 640 ? 0.46 : 0.44)));
      setRadius(computedR);
      setCardWidth(cw);
      stage.style.setProperty('--sphere-persp', w < 640 ? '760px' : '1100px');
      stage.style.setProperty('--sphere-hw', w < 640 ? 'min(82vw, 300px)' : 'min(48vw, 480px)');
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (slots.length === 0) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { dragX: 0, dragY: -5, velX: reduced ? 0 : 0.08, velY: 0 };
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let movedPx = 0;
    let pendingSlotIdx: number | null = null;
    let rafId = 0;
    const lastDims: string[] = [];

    const render = () => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      if (!dragging) {
        state.dragX += state.velX;
        state.dragY = Math.max(-32, Math.min(32, state.dragY + state.velY));
        state.velX = reduced ? 0 : state.velX * 0.96 + (0.06 - state.velX) * 0.01;
        state.velY *= 0.92;
      }

      const sx = state.dragY;
      const sy = state.dragX;
      if (worldRef.current) {
        worldRef.current.style.transform = `translateZ(0px) rotateY(${sy.toFixed(3)}deg) rotateX(${sx.toFixed(3)}deg)`;
      }
      if (headlineRef.current) {
        headlineRef.current.style.transform = `rotateX(${(-sx).toFixed(3)}deg) rotateY(${(-sy).toFixed(3)}deg) translateZ(${Math.round(radius * 0.6)}px)`;
      }

      const ry = (sy * Math.PI) / 180;
      const rx = (sx * Math.PI) / 180;
      const cy = Math.cos(ry);
      const spy = Math.sin(ry);
      const cx = Math.cos(rx);
      const spx = Math.sin(rx);

      for (let i = 0; i < slots.length; i += 1) {
        const slot = slots[i]!;
        const z1 = slot.uy * spx + slot.uz * cx;
        const zf = -slot.ux * spy + z1 * cy;

        const base = 0.16 + 0.84 * Math.pow((zf + 1) / 2, 0.85);
        const dim = (1 - base).toFixed(2);
        if (lastDims[i] !== dim) {
          lastDims[i] = dim;
          const wash = washRefs.current[i];
          if (wash) wash.style.backgroundColor = `rgba(4,6,10,${dim})`;
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const stage = stageRef.current;
    const onPointerDown = (event: PointerEvent) => {
      const targetBtn = (event.target as HTMLElement | null)?.closest('[data-sphere-slot]');
      pendingSlotIdx = targetBtn
        ? Number(targetBtn.getAttribute('data-sphere-slot'))
        : null;
      dragging = true;
      startX = lastX = event.clientX;
      startY = lastY = event.clientY;
      movedPx = 0;
      state.velX = 0;
      state.velY = 0;
      stage?.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      movedPx = Math.hypot(event.clientX - startX, event.clientY - startY);

      state.dragX += dx * 0.16;
      state.dragY = Math.max(-32, Math.min(32, state.dragY - dy * 0.14));
      state.velX = dx * 0.08;
      state.velY = -dy * 0.07;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stage?.releasePointerCapture(event.pointerId);
      const slop = event.pointerType === 'touch' ? 14 : 6;
      if (movedPx <= slop && pendingSlotIdx !== null) {
        const chosen = slots[pendingSlotIdx]?.item;
        if (chosen) onSelectItem(chosen);
      }
      pendingSlotIdx = null;
    };

    stage?.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      stage?.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.cancelAnimationFrame(rafId);
    };
  }, [onSelectItem, radius, slots]);

  if (slots.length === 0) {
    return (
      <div className="curatorial-card rounded-2xl p-12 text-center text-sm text-slate-300">
        No hay fotografías o videos que coincidan con este filtro para mostrar en la Esfera 3D.
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      style={{ perspective: 'var(--sphere-persp, 1100px)' }}
      className="curatorial-card relative h-[540px] w-full cursor-grab select-none overflow-hidden rounded-3xl active:cursor-grabbing sm:h-[620px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12)_0%,transparent_64%)]"
      />

      {/* Punto origen 0x0 compartido entre la esfera y el titular central contrarrotado */}
      <div
        ref={worldRef}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 0,
          height: 0,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: 0, height: 0, transformStyle: 'preserve-3d' }}>
          {slots.map((slot, idx) => {
            const thumb =
              slot.item.mediaType === 'video'
                ? slot.item.posterUrl || '/assets/aerial-night-plate.webp'
                : slot.item.fileUrl;
            const cardHeight = Math.round(cardWidth / 1.5);

            return (
              <button
                key={`${slot.item.id}-${slot.slotIndex}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                data-sphere-slot={idx}
                aria-label={slot.item.title}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: cardWidth,
                  height: cardHeight,
                  marginLeft: -cardWidth / 2,
                  marginTop: -cardHeight / 2,
                  transform: `translate3d(${(slot.ux * radius).toFixed(1)}px, ${(-slot.uy * radius).toFixed(1)}px, ${(slot.uz * radius).toFixed(1)}px) rotateY(${slot.lon.toFixed(1)}deg) rotateX(${slot.lat.toFixed(1)}deg)`,
                }}
                className="group overflow-hidden rounded-md border border-white/15 bg-[#0A101B] shadow-lg transition-transform duration-300"
              >
                <img
                  src={thumb}
                  alt={slot.item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  ref={(el) => {
                    washRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                />
              </button>
            );
          })}
        </div>

        <div
          ref={headlineRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 'var(--sphere-hw, min(48vw, 480px))',
            marginLeft: 'calc(var(--sphere-hw, min(48vw, 480px)) / -2)',
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', transform: 'translateY(-50%)' }} className="text-center">
            <p className="font-tech text-[10px] uppercase tracking-[0.26em] text-[#38BDF8]">
              Archivo Interactivo 360°
            </p>
            <p className="font-editorial mt-1 text-3xl font-medium italic text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-5xl">
              C.A Producciones
            </p>
          </div>
        </div>
      </div>

      <div className="specular-glass pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase tracking-widest text-slate-200">
        <Move className="h-3.5 w-3.5 text-[#38BDF8]" />
        <span>Arrastra 360° · Clic en cualquier toma para ampliar</span>
      </div>
    </div>
  );
}
