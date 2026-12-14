import { useRef, useState } from 'react';

export interface DragTurnState {
  dir: 'next' | 'prev';
  progress: number;
}

export function useAlbumCornerDrag(
  bookRef: React.RefObject<HTMLDivElement | null>,
  disabled: boolean,
  canGoPrev: boolean,
  isFullscreen: boolean,
  onFlip: (dir: 'next' | 'prev') => void,
) {
  const [dragState, setDragState] = useState<DragTurnState | null>(null);
  const cornerStartRef = useRef<{ x: number; moved: boolean } | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchRef = useRef<{
    x: number;
    y: number;
    axis: 'undecided' | 'horizontal' | 'vertical';
  } | null>(null);

  const onCornerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    cornerStartRef.current = { x: event.clientX, moved: false };
    setDragState({ dir: 'next', progress: 0.05 });
  };

  const onCornerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!cornerStartRef.current) return;
    const dx = cornerStartRef.current.x - event.clientX;
    if (Math.abs(dx) > 5) cornerStartRef.current.moved = true;
    const span = Math.max(170, (bookRef.current?.clientWidth ?? 680) * 0.45);
    setDragState({ dir: 'next', progress: Math.max(0.04, Math.min(0.96, dx / span)) });
  };

  const onCornerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!cornerStartRef.current) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const { moved } = cornerStartRef.current;
    const progress = dragState?.progress ?? 0;
    cornerStartRef.current = null;
    setDragState(null);
    if (!moved || progress > 0.24) {
      onFlip('next');
    }
  };

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (disabled || cornerStartRef.current) return;
    const touch = event.touches[0];
    if (!touch) return;
    touchRef.current = { x: touch.clientX, y: touch.clientY, axis: 'undecided' };
  };

  const onTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const t = touchRef.current;
    const touch = event.touches[0];
    if (!t || !touch || disabled) return;
    const dx = touch.clientX - t.x;
    const dy = touch.clientY - t.y;
    if (t.axis === 'undecided' && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      t.axis = Math.abs(dx) >= Math.abs(dy) * 1.1 ? 'horizontal' : 'vertical';
    }
    if (t.axis !== 'horizontal') return;
    const span = Math.max(190, bookRef.current?.clientWidth ?? 340);
    if (dx < -6) {
      setDragState({ dir: 'next', progress: Math.max(0.04, Math.min(0.96, -dx / span)) });
    } else if (dx > 6 && canGoPrev) {
      setDragState({ dir: 'prev', progress: Math.max(0.04, Math.min(0.96, dx / span)) });
    }
  };

  const onTouchEnd = () => {
    if (!touchRef.current) return;
    const activeDrag = dragState;
    touchRef.current = null;
    setDragState(null);
    if (activeDrag && activeDrag.progress > 0.2) {
      onFlip(activeDrag.dir);
    }
  };

  // Trackpad two-finger glide (deltaX inline & fullscreen + deltaY in fullscreen desktop view)
  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (disabled) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 480) return;

    const ax = Math.abs(event.deltaX);
    const ay = Math.abs(event.deltaY);

    if (isFullscreen) {
      const dominant = ax > ay ? event.deltaX : event.deltaY;
      if (Math.abs(dominant) >= 16) {
        wheelLockRef.current = now;
        onFlip(dominant > 0 ? 'next' : 'prev');
      }
      return;
    }

    if (ax >= 22 && ax > ay * 1.15) {
      wheelLockRef.current = now;
      onFlip(event.deltaX > 0 ? 'next' : 'prev');
    }
  };

  return {
    dragState,
    cornerBind: {
      onPointerDown: onCornerDown,
      onPointerMove: onCornerMove,
      onPointerUp: onCornerUp,
      onPointerCancel: onCornerUp,
    },
    sheetSwipeBind: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel: onTouchEnd,
      onWheel,
    },
  };
}
