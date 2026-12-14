import { useEffect, useRef, useState } from 'react';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function useLanyardSpring(disabled: boolean) {
  const pivotRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const springRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    pullX: 0,
    pullY: -96,
    velX: 0,
    velY: 3.5,
    angle: 7,
    angleVel: -1.4,
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || disabled) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const s = springRef.current;
      const el = pivotRef.current;

      if (!s.active && el) {
        const elapsed = (now - startTime) * 0.001;
        const idleTarget = Math.sin(elapsed * 1.45) * 1.35;

        s.velX = (s.velX - 0.095 * s.pullX) * 0.87;
        s.velY = (s.velY - 0.115 * s.pullY) * 0.84;
        s.angleVel = (s.angleVel + 0.075 * (idleTarget - s.angle)) * 0.91;

        s.pullX += s.velX;
        s.pullY += s.velY;
        s.angle += s.angleVel;

        if (Math.abs(s.pullX) < 0.04 && Math.abs(s.velX) < 0.04) s.pullX = 0;
        if (Math.abs(s.pullY) < 0.04 && Math.abs(s.velY) < 0.04) s.pullY = 0;
      }

      if (el) {
        const stretch = 1 + Math.max(0, s.pullY) / 520;
        el.style.transform = `translate3d(${s.pullX.toFixed(1)}px, ${s.pullY.toFixed(1)}px, 0) rotate(${s.angle.toFixed(2)}deg) scaleY(${stretch.toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [disabled]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const s = springRef.current;
    s.active = true;
    s.pointerId = event.pointerId;
    s.startX = event.clientX - s.pullX;
    s.startY = event.clientY - s.pullY;
    s.velX = 0;
    s.velY = 0;
    s.angleVel = 0;
    setIsDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = springRef.current;
    if (!s.active || s.pointerId !== event.pointerId) return;
    const prevX = s.pullX;
    const prevY = s.pullY;
    s.pullX = clamp((event.clientX - s.startX) * 0.72, -88, 88);
    s.pullY = clamp((event.clientY - s.startY) * 0.76, -18, 128);
    s.velX = s.pullX - prevX;
    s.velY = s.pullY - prevY;
    s.angle = clamp(-s.pullX * 0.24 + s.velX * 0.45, -24, 24);
  };

  const releaseSpring = (event: React.PointerEvent<HTMLDivElement>) => {
    const s = springRef.current;
    if (!s.active || s.pointerId !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    s.active = false;
    s.pointerId = -1;
    s.velY = -Math.max(5.5, s.pullY * 0.16);
    s.angleVel += clamp(-s.pullX * 0.08, -4.5, 4.5);
    setIsDragging(false);
  };

  const nudgeSwing = () => {
    const s = springRef.current;
    if (s.active || disabled) return;
    s.angleVel += s.angle >= 0 ? -1.85 : 1.85;
  };

  return {
    pivotRef,
    isDragging,
    bind: {
      onPointerDown,
      onPointerMove,
      onPointerUp: releaseSpring,
      onPointerCancel: releaseSpring,
      onPointerEnter: nudgeSwing,
    },
  };
}
