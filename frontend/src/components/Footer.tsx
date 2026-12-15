import { memo, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { buildWhatsAppUrl } from '../utils/format';
import { FooterAnamorphicStage } from './footer/FooterAnamorphicStage';
import { FooterBottomBar } from './footer/FooterBottomBar';
import { STUDIO_FOOTER_COLUMNS } from './footer/footerColumns';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer = memo(function Footer({ settings }: FooterProps) {
  const [quickEmail, setQuickEmail] = useState('');
  const footerRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = footerRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      const px = (((e.clientX - rect.left) / Math.max(1, rect.width)) * 100).toFixed(2);
      const py = (((e.clientY - rect.top) / Math.max(1, rect.height)) * 100).toFixed(2);
      el.style.setProperty('--fx', `${px}%`);
      el.style.setProperty('--fy', `${py}%`);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    return () => el.removeEventListener('pointermove', onMove);
  }, []);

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

  const handleQuickStart = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = quickEmail.trim();
    if (!cleaned) return;
    navigate(`/agendar?email=${encodeURIComponent(cleaned)}#agendar`);
    setQuickEmail('');
  };

  return (
    <footer ref={footerRef} className="ca-footer z-20">
      <FooterAnamorphicStage />

      <div className="ca-footer-inner">
        <div className="ca-footer-top">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img
                src={assetUrl('/assets/logo-carlos-acosta.webp')}
                alt={brandName}
                width={912}
                height={653}
                className="h-10 w-auto object-contain"
              />
              <span className="h-4 w-px bg-white/15" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-slate-300">{locationLabel}</span>
            </div>

            <h2 className="ca-footer-pitch">Tu próxima producción empieza en el aire.</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              Deja tu correo para preparar una cotización personalizada y consultar franjas libres
              de rodaje sin choques horarios.
            </p>

            <form className="ca-footer-subscribe" onSubmit={handleQuickStart}>
              <label htmlFor="ca-footer-email" className="sr-only">
                Correo electrónico para cotización
              </label>
              <input
                id="ca-footer-email"
                type="email"
                name="email"
                placeholder="Tu correo para cotizar"
                autoComplete="email"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Continuar a cotización y agenda">
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                {email}
              </a>
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="font-tech inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                {phone}
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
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
                  <Link to="/agendar">Costos en COP</Link>
                </li>
                <li>
                  <Link to="/agendar#agendar">Reservar Fecha Segura</Link>
                </li>
                <li>
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    Hablar por WhatsApp
                  </a>
                </li>
                <li>
                  <Link to="/terminos">Operación Aérea UAEAC</Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="ca-footer-monument" aria-hidden="true">
          <svg
            viewBox="0 0 1200 104"
            preserveAspectRatio="xMidYMid meet"
            className="ca-footer-wordmark-svg"
          >
            <defs>
              <linearGradient id="caFooterWordGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.34" />
                <stop offset="56%" stopColor="#7DD3FC" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#04070F" stopOpacity="0.03" />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="88"
              textAnchor="middle"
              textLength="1160"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#caFooterWordGrad)"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '96px',
                letterSpacing: '-2px',
              }}
            >
              C.A PRODUCCIONES
            </text>
          </svg>
        </div>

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
