import { memo, useEffect, useRef } from 'react';
import { assetUrl } from '../../utils/assetUrl';
import { FooterDrone2D } from './FooterDrone2D';

interface FooterWordmarkPortalProps {
  isNearViewport: boolean;
}

export const FooterWordmarkPortal = memo(function FooterWordmarkPortal({
  isNearViewport,
}: FooterWordmarkPortalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (isNearViewport) {
      el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  }, [isNearViewport]);

  return (
    <div className="ca-footer-monument" aria-hidden="true">
      <FooterDrone2D visible={isNearViewport} />

      <div className="ca-footer-portal-frame">
        {isNearViewport && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={assetUrl('/assets/aerial-night-mobile.webp')}
            className="ca-footer-portal-video motion-reduce:hidden"
          >
            <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
          </video>
        )}
        <div
          className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url('${assetUrl('/assets/aerial-night-mobile.webp')}')` }}
        />

        <svg
          viewBox="0 0 1200 112"
          preserveAspectRatio="none"
          className="ca-footer-portal-mask"
        >
          <defs>
            <mask id="caWordPortalCutout">
              <rect x="0" y="0" width="1200" height="112" fill="white" />
              <text
                x="600"
                y="92"
                textAnchor="middle"
                textLength="1164"
                lengthAdjust="spacingAndGlyphs"
                fill="black"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '98px',
                  letterSpacing: '-2px',
                }}
              >
                C.A PRODUCCIONES
              </text>
            </mask>
          </defs>

          <rect
            x="0"
            y="0"
            width="1200"
            height="112"
            rx="16"
            fill="rgba(11, 18, 27, 0.84)"
            mask="url(#caWordPortalCutout)"
          />
          <text
            x="600"
            y="92"
            textAnchor="middle"
            textLength="1164"
            lengthAdjust="spacingAndGlyphs"
            fill="none"
            stroke="rgba(224, 159, 75, 0.5)"
            strokeWidth="1.2"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '98px',
              letterSpacing: '-2px',
            }}
          >
            C.A PRODUCCIONES
          </text>
        </svg>
      </div>
    </div>
  );
});
