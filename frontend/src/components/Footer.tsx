import { memo, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { buildWhatsAppUrl } from '../utils/format';
import { FooterBackdrop2DScene } from './footer/FooterBackdrop2DScene';
import { FooterBottomBar } from './footer/FooterBottomBar';
import { STUDIO_FOOTER_COLUMNS } from './footer/footerColumns';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer = memo(function Footer({ settings }: FooterProps) {
  const [quickEmail, setQuickEmail] = useState('');
  const [visible, setVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const node = footerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const brandName = settings.brand_name || 'Carlos Acosta Producciones';
  const founderName = settings.founder_name || 'Carlos Eduardo Acosta';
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
    <footer ref={footerRef} className={`ca-footer z-20 ${visible ? 'is-visible' : ''}`}>
      <div className="ca-footer-media" aria-hidden="true">
        <FooterBackdrop2DScene />
      </div>

      <div className="ca-footer-inner">
        <div className="ca-footer-grid">
          <div className="ca-footer-brand">
            <div className="ca-brand-lockup ca-rise" style={{ animationDelay: '0.04s' }}>
              <img
                src={assetUrl('/assets/logo-carlos-acosta.webp')}
                alt={brandName}
                width={912}
                height={653}
                className="h-12 w-auto rounded-lg object-contain sm:h-14"
              />
              <p className="ca-brand-name">C.A Producciones</p>
            </div>
            <p className="ca-brand-blurb ca-rise" style={{ animationDelay: '0.12s' }}>
              Fotografía profesional, drones 4K/FPV, publicidad, eventos y marketing digital
              liderado por {founderName}.
            </p>
            <ul className="ca-contact-list">
              <li className="ca-rise" style={{ animationDelay: '0.2s' }}>
                <Mail className="h-[18px] w-[18px] shrink-0 text-[#38BDF8]" />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li className="ca-rise" style={{ animationDelay: '0.28s' }}>
                <Phone className="h-[18px] w-[18px] shrink-0 text-[#38BDF8]" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-tech">
                  {phone}
                </a>
              </li>
              <li className="ca-rise" style={{ animationDelay: '0.36s' }}>
                <MapPin className="h-[18px] w-[18px] shrink-0 text-[#38BDF8]" />
                <span>{locationLabel}</span>
              </li>
            </ul>
          </div>

          {STUDIO_FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} className="ca-col" aria-label={column.ariaLabel}>
              <h2 className="ca-col-title ca-rise" style={{ animationDelay: column.titleDelay }}>
                {column.title}
              </h2>
              <ul className="ca-link-list">
                {column.links.map((item) => (
                  <li key={item.label} className="ca-rise" style={{ animationDelay: item.delay }}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav className="ca-col" aria-label="Agenda y soporte">
            <h2 className="ca-col-title ca-rise" style={{ animationDelay: '0.3s' }}>
              Agenda
            </h2>
            <ul className="ca-link-list">
              <li className="ca-rise" style={{ animationDelay: '0.38s' }}>
                <Link to="/agendar">Costos en COP</Link>
              </li>
              <li className="ca-rise" style={{ animationDelay: '0.46s' }}>
                <Link to="/agendar#agendar">Reservar Fecha Segura</Link>
              </li>
              <li className="ca-rise" style={{ animationDelay: '0.54s' }}>
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  Hablar por WhatsApp
                </a>
              </li>
              <li className="ca-rise" style={{ animationDelay: '0.62s' }}>
                <Link to="/terminos">Operación Aérea UAEAC</Link>
              </li>
            </ul>
          </nav>

          <div className="ca-footer-newsletter">
            <h2 className="ca-col-title ca-rise" style={{ animationDelay: '0.4s' }}>
              Tu Proyecto
            </h2>
            <p className="ca-newsletter-p ca-rise" style={{ animationDelay: '0.48s' }}>
              Escribe tu correo para prellenar tu solicitud de cotización y verificar franjas libres
              de rodaje sin choques horarios.
            </p>
            <form
              className="ca-subscribe ca-rise"
              style={{ animationDelay: '0.56s' }}
              onSubmit={handleQuickStart}
            >
              <label htmlFor="ca-footer-email" className="sr-only">
                Correo electrónico para cotización
              </label>
              <input
                id="ca-footer-email"
                type="email"
                name="email"
                placeholder="Tu correo electrónico"
                autoComplete="email"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Continuar a cotización y agenda">
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>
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
