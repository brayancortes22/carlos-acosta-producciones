import type { SiteSettings } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';
import { useLanyardSpring } from './useLanyardSpring';

interface FounderLanyardBadgeProps {
  settings: SiteSettings;
  exiting?: boolean;
}

export function FounderLanyardBadge({
  settings,
  exiting = false,
}: FounderLanyardBadgeProps) {
  const { pivotRef, isDragging, bind } = useLanyardSpring(exiting);

  const founderName = settings.founder_name || 'Carlos E. Acosta';
  const shortName = founderName.length > 14 ? 'CARLOS ACOSTA' : founderName.toUpperCase();
  const phone = settings.phone_display || '+57 319 231 63 21';

  return (
    <div
      ref={pivotRef}
      {...bind}
      className={`ca-lanyard-spring group pointer-events-auto relative aspect-[582/1030] w-[108px] origin-top touch-none select-none sm:w-[178px] lg:w-[224px] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${exiting ? 'is-exiting' : ''}`}
      title="Jala y suelta la credencial"
    >
      <img
        src={assetUrl('/assets/carlos-lanyard-alpha.webp')}
        alt="Credencial oficial de director y piloto UAS"
        width={582}
        height={1030}
        decoding="async"
        className="pointer-events-none h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
      />

      <div
        className="pointer-events-none absolute flex flex-col justify-between text-[#141615]"
        style={{
          left: '29.2%',
          top: '51.8%',
          width: '41.6%',
          height: '37.2%',
          padding: '6% 5% 5%',
        }}
      >
        <div className="flex items-start justify-between gap-1">
          <p className="text-[7px] font-extrabold leading-[0.95] tracking-tight sm:text-[9px] lg:text-[11px]">
            DIRECTOR
            <br />
            CARD
          </p>
          <span className="text-[6px] font-bold sm:text-[7px] lg:text-[8px]">2026</span>
        </div>

        <p className="border-t border-[#1e293b]/70 pt-[2px] text-[4.5px] font-bold tracking-wider sm:text-[5.5px] lg:text-[6.5px]">
          PILOTO UAS // FILM
        </p>

        <div
          aria-hidden="true"
          className="mx-auto my-[3%] h-[34%] w-[48%] rounded-[4px] bg-[#dfe4e1] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]"
          style={{
            backgroundImage: `url('${assetUrl('/assets/carlos-studio-cutout.webp')}')`,
            backgroundSize: '280% auto',
            backgroundPosition: '50% 10%',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <div className="hidden space-y-[2px] text-[4.5px] font-bold sm:block sm:text-[5.2px] lg:text-[6px]">
          <div className="flex items-end justify-between gap-1 border-b border-dotted border-[#334155]/75 pb-[1px]">
            <span className="text-[#475569]">NOMBRE</span>
            <span className="truncate font-semibold text-[#0D0F0E]">{shortName}</span>
          </div>
          <div className="flex items-end justify-between gap-1 border-b border-dotted border-[#334155]/75 pb-[1px]">
            <span className="text-[#475569]">ENFOQUE</span>
            <span className="whitespace-nowrap font-semibold text-[#0D0F0E]">DRONE · CINE</span>
          </div>
          <div className="flex items-end justify-between gap-1 border-b border-dotted border-[#334155]/75 pb-[1px]">
            <span className="text-[#475569]">WA</span>
            <span className="whitespace-nowrap font-semibold text-[#0D0F0E]">{phone}</span>
          </div>
          <div className="flex items-end justify-between gap-1 border-b border-dotted border-[#334155]/75 pb-[1px]">
            <span className="text-[#475569]">STUDIO</span>
            <span className="whitespace-nowrap font-semibold text-[#0D0F0E]">C.A STUDIO</span>
          </div>
        </div>
      </div>

      <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#38BDF8]/40 bg-[#070D1A]/85 px-2.5 py-0.5 font-tech text-[9px] uppercase tracking-wider text-[#38BDF8] opacity-0 transition group-hover:opacity-100">
        {isDragging ? 'Suelta para rebotar' : 'Jálame ↓'}
      </span>
    </div>
  );
}
