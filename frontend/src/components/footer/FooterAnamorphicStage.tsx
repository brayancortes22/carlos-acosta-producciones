import { assetUrl } from '../../utils/assetUrl';

export function FooterAnamorphicStage() {
  return (
    <div className="ca-footer-stage" aria-hidden="true">
      {/* Placa de video aéreo nocturno en ultra-baja luminancia y máscara vignette radial */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster={assetUrl('/assets/aerial-night-plate.webp')}
        className="ca-footer-video"
      >
        <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
      </video>

      {/* Halo anamórfico interactivo ligado al puntero (--fx, --fy) */}
      <div className="ca-footer-spotlight" />

      {/* Haz horizontal sutil estilo lente anamórfico + viñeta de lectura profunda */}
      <div className="ca-footer-anamorphic-beam" />
      <div className="ca-footer-grain" />
      <div className="ca-footer-vignette" />
    </div>
  );
}
