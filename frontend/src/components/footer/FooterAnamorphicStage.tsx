import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';

/**
 * Fondo cinematográfico del footer con carga diferida por intersección,
 * póster responsive optimizado y reproducción respetuosa del rendimiento.
 */
export function FooterAnamorphicStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (entry?.isIntersecting) {
          setShouldLoadVideo(true);
          if (video && video.paused) {
            void video.play().catch(() => undefined);
          }
        } else if (video && !video.paused) {
          video.pause();
        }
      },
      { rootMargin: '260px 0px' },
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth <= 768;
  const posterPath = isSmallScreen
    ? '/assets/aerial-night-mobile.webp'
    : '/assets/aerial-night-plate.webp';

  return (
    <div ref={stageRef} className="ca-footer-stage" aria-hidden="true">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={assetUrl(posterPath)}
        className="ca-footer-video motion-reduce:hidden"
      >
        {shouldLoadVideo && (
          <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
        )}
      </video>
      <div
        className="hidden h-full w-full bg-cover bg-center opacity-80 motion-reduce:block"
        style={{ backgroundImage: `url('${assetUrl(posterPath)}')` }}
      />

      {/* Destello horizontal cálido-azul y reflector reactivo al cursor o scroll */}
      <div className="ca-footer-flare-streak" />
      <div className="ca-footer-spotlight" />
      <div className="ca-footer-edge-seam" />
    </div>
  );
}
