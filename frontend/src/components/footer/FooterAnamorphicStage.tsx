import { assetUrl } from '../../utils/assetUrl';

export function FooterAnamorphicStage() {
  return (
    <div className="ca-footer-stage" aria-hidden="true">
      {/* Video aéreo nocturno visible y fluido detrás del cristal especular */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={assetUrl('/assets/aerial-night-plate.webp')}
        className="ca-footer-video motion-reduce:hidden"
      >
        <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
      </video>
      <div
        className="hidden h-full w-full bg-cover bg-center opacity-75 motion-reduce:block"
        style={{ backgroundImage: `url('${assetUrl('/assets/aerial-night-plate.webp')}')` }}
      />

      {/* Destello horizontal anamórfico y reflector reactivo al cursor */}
      <div className="ca-footer-flare-streak" />
      <div className="ca-footer-spotlight" />
      <div className="ca-footer-edge-seam" />
    </div>
  );
}
