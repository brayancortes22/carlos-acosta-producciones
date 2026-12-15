import { memo } from 'react';
import { assetUrl } from '../../utils/assetUrl';

export const FooterWordmarkPortal = memo(function FooterWordmarkPortal() {
  return (
    <div className="ca-footer-monument" aria-hidden="true">
      <div className="ca-footer-portal-frame">
        {/* Video aéreo brillante reproduciéndose a través del recorte de las letras */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={assetUrl('/assets/aerial-night-plate.webp')}
          className="ca-footer-portal-video motion-reduce:hidden"
        >
          <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
        </video>
        <div
          className="hidden h-full w-full bg-cover bg-center motion-reduce:block"
          style={{ backgroundImage: `url('${assetUrl('/assets/aerial-night-plate.webp')}')` }}
        />

        {/* Máscara SVG: placa obsidiana sólida con las letras C.A PRODUCCIONES perforadas + filo luminoso */}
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
            fill="rgba(4, 7, 15, 0.78)"
            mask="url(#caWordPortalCutout)"
          />
          <text
            x="600"
            y="92"
            textAnchor="middle"
            textLength="1164"
            lengthAdjust="spacingAndGlyphs"
            fill="none"
            stroke="rgba(125, 211, 252, 0.48)"
            strokeWidth="1.25"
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
