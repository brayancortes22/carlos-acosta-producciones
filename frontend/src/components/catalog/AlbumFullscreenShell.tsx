import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface AlbumFullscreenShellProps {
  isFullscreen: boolean;
  onClose?: () => void;
  onWheel?: (event: React.WheelEvent<HTMLDivElement>) => void;
  children: ReactNode;
}

export function AlbumFullscreenShell({
  isFullscreen,
  onClose,
  onWheel,
  children,
}: AlbumFullscreenShellProps) {
  if (!isFullscreen) {
    return <>{children}</>;
  }

  const modal = (
    <div
      className="fixed inset-0 z-[120] flex flex-col justify-start overflow-y-auto bg-[#070B12]/96 px-3 py-4 sm:px-8 sm:py-5 lg:justify-center"
      onWheel={onWheel}
      role="dialog"
      aria-modal="true"
      aria-label="Álbum completo de producciones"
    >
      <div className="mx-auto mb-3 flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs font-medium text-[#C6D0DF]">
          Álbum completo · Usa las flechas del teclado, desliza o haz clic en la esquina
        </p>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-[#F4EFE6] transition hover:border-[#E09F4B] hover:text-[#E09F4B]"
        >
          <X className="h-4 w-4" />
          Cerrar (Esc)
        </button>
      </div>
      {children}
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}
