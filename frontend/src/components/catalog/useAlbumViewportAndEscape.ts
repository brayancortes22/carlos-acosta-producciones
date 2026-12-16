import { useEffect, useState } from 'react';

export function useAlbumViewportAndEscape(
  isFullscreen: boolean,
  onToggleFullscreen?: () => void,
) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false,
  );

  useEffect(() => {
    const updateMedia = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', updateMedia);
    return () => window.removeEventListener('resize', updateMedia);
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onToggleFullscreen) onToggleFullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen, onToggleFullscreen]);

  return isMobile;
}
