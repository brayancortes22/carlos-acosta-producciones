import { memo, useEffect, useRef, useState } from 'react';
import { Calendar, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { buildWhatsAppUrl } from '../utils/format';
import { FooterBackdrop2DScene } from './footer/FooterBackdrop2DScene';
import { FooterBottomBar } from './footer/FooterBottomBar';
import { FooterCompactStrip } from './footer/FooterCompactStrip';
import { STUDIO_FOOTER_COLUMNS } from './footer/footerColumns';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer = memo(function Footer({ settings }: FooterProps) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const footerRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setNearViewport(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '220px 0px' },
    );
    io.observe(el);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => io.disconnect();
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      const px = (((e.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(2);
      const py = (((e.clientY - rect.top) / Math.max(1, rect.height)) * 100).toFixed(2);
      el.style.setProperty('--fx', `${px}%`);
      el.style.setProperty('--fy', `${py}%`);
    };

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, 1 - rect.top / Math.max(1, window.innerHeight)));
      el.style.setProperty('--fx', `${(25 + ratio * 55).toFixed(1)}%`);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHome]);

  const brandName = settings.brand_name || 'Carlos Acosta Producciones';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phone = settings.phone_display || '+57 319 231 63 21';
  const locationLabel = settings.location_label || 'Colombia · Cobertura Nacional';
  const fbUrl = settings.facebook_url || 'https://www.facebook.com';
  const igUrl = settings.instagram_url?.trim();
  const ytUrl = settings.youtube_url?.trim();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, te contacto desde la web oficial de C.A Producciones.',
  );

  return (
    <footer
      ref={footerRef}
      className={`ca-footer z-20 ${nearViewport ? 'is-active' : ''} ${isHome ? '' : 'ca-footer-compact'}`}
    >
      {isHome && (
        <div className="ca-footer-media" aria-hidden="true">
          <FooterBackdrop2DScene />
          <div className="ca-footer-spotlight" />
        </div>
      )}

      <div className="ca-footer-inner">
        {isHome ? (
          <>
            <div className="ca-footer-glass-deck">
              <div className="ca-footer-top">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <img
                      src={assetUrl('/assets/logo-carlos-acosta-sm.webp')}
                      alt={brandName}
                      width={240}
                      height={172}
                      loading="lazy"
                      className="h-10 w-auto object-contain"
                    />
                    <span className="h-4 w-px bg-[#F4EFE6]/20" aria-hidden="true" />
                    <span className="text-xs font-medium text-[#D4CDC2]">{locationLabel}</span>
                  </div>

                  <h2 className="ca-footer-pitch">¿Planeas una producción o evento?</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D4CDC2]">
                    Escríbenos directo por WhatsApp para cotizar en pesos colombianos o separa tu
                    fecha en línea sin choques horarios.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-sm font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Hablar por WhatsApp
                    </a>
                    <Link
                      to="/agendar"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-5 py-2.5 text-sm font-medium text-[#F4EFE6] transition hover:border-[#E09F4B]"
                    >
                      <Calendar className="h-4 w-4 text-[#6FAED4]" />
                      Ver tarifas y agenda
                    </Link>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D4CDC2]">
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 hover:text-white"
                    >
                      <Mail className="h-4 w-4 text-[#E09F4B]" />
                      {email}
                    </a>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="tabular-nums inline-flex min-h-[44px] items-center gap-2 hover:text-white"
                    >
                      <Phone className="h-4 w-4 text-[#6FAED4]" />
                      {phone}
                    </a>
                    <span className="inline-flex min-h-[44px] items-center gap-1.5 text-[#9E978B]">
                      <MapPin className="h-4 w-4 text-[#8EA382]" />
                      Colombia
                    </span>
                  </div>
                </div>

                <div className="ca-footer-cols">
                  {STUDIO_FOOTER_COLUMNS.map((column) => (
                    <nav key={column.title} aria-label={column.ariaLabel}>
                      <h3 className="ca-footer-col-title">{column.title}</h3>
                      <ul className="ca-footer-links">
                        {column.links.map((item) => (
                          <li key={item.label}>
                            <Link to={item.to}>{item.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  ))}

                  <nav aria-label="Agenda y soporte">
                    <h3 className="ca-footer-col-title">Agenda</h3>
                    <ul className="ca-footer-links">
                      <li>
                        <Link to="/agendar">Tarifas en COP</Link>
                      </li>
                      <li>
                        <Link to="/agendar#agendar">Reservar fecha</Link>
                      </li>
                      <li>
                        <Link to="/terminos">Operación UAEAC</Link>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>

            <div className="ca-footer-scenic-window" aria-hidden="true" />
          </>
        ) : (
          <FooterCompactStrip
            brandName={brandName}
            locationLabel={locationLabel}
            waHref={waHref}
          />
        )}

        <FooterBottomBar
          brandName={brandName}
          facebookLabel={settings.facebook_label}
          fbUrl={fbUrl}
          igUrl={igUrl}
          ytUrl={ytUrl}
          waHref={waHref}
        />
      </div>
    </footer>
  );
});
