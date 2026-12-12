import { memo } from 'react';
import { Facebook, Instagram, Mail, MessageCircle, Phone, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';
import { buildWhatsAppUrl } from '../utils/format';

interface FooterProps {
  settings: SiteSettings;
}

export const Footer = memo(function Footer({ settings }: FooterProps) {
  const brandName = settings.brand_name || 'Carlos Acosta Producciones';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phone = settings.phone_display || '+57 319 231 63 21';
  const fbUrl = settings.facebook_url || 'https://www.facebook.com';
  const igUrl = settings.instagram_url?.trim();
  const ytUrl = settings.youtube_url?.trim();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, te contacto desde la web oficial de C.A Producciones.',
  );

  return (
    <footer className="relative z-20 overflow-hidden border-t border-white/15 bg-[#081020] py-16 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl space-y-12 px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="min-w-0 space-y-4 sm:col-span-2 lg:col-span-2">
            <img
              src="/assets/logo-carlos-acosta.webp"
              alt={brandName}
              width={912}
              height={653}
              className="h-14 w-auto object-contain"
            />
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Fotografía profesional, tomas y filmaciones con drones 4K/FPV, producción
              publicitaria, eventos y marketing digital liderado por{' '}
              {settings.founder_name || 'Carlos Eduardo Acosta'}.
            </p>
            <p className="text-[11px] text-slate-500">
              © 2026 {brandName} · {settings.location_label || 'Colombia'}. Todos los derechos
              reservados.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <span className="mb-3 block font-bold uppercase tracking-wider text-white">
              Navegación
            </span>
            <Link to="/" className="block py-1 transition-colors hover:text-white">
              Inicio &amp; Tour 3D
            </Link>
            <Link to="/catalogo" className="block py-1 transition-colors hover:text-white">
              Catálogo de Fotos &amp; Reels
            </Link>
            <Link to="/quienes-somos" className="block py-1 transition-colors hover:text-white">
              Quiénes Somos &amp; Equipo
            </Link>
            <Link to="/agendar" className="block py-1 transition-colors hover:text-white">
              Costos y Agenda
            </Link>
            <Link
              to="/admin"
              className="block pt-2 text-slate-500 transition-colors hover:text-[#38BDF8]"
            >
              Acceso Administrativo CMS
            </Link>
          </div>

          <div className="min-w-0 space-y-2 text-xs">
            <span className="mb-3 block font-bold uppercase tracking-wider text-white">
              Legal &amp; Contacto
            </span>
            <Link to="/terminos" className="block py-1 transition-colors hover:text-white">
              Términos y Condiciones
            </Link>
            <Link to="/privacidad" className="block py-1 transition-colors hover:text-white">
              Política de Privacidad (Habeas Data)
            </Link>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 pt-2 break-all text-slate-400 transition-colors hover:text-[#38BDF8]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
              <span>{email}</span>
            </a>
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-slate-400 transition-colors hover:text-[#38BDF8]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
              <span className="font-tech">{phone}</span>
            </a>
          </div>

          <div className="min-w-0 space-y-3">
            <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-white">
              Redes &amp; Contacto Directo
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp directo"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:scale-110 hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </a>

              <a
                href={fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={settings.facebook_label || 'Facebook C.A Producciones'}
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:scale-110 hover:bg-[#1877F2] hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>

              {igUrl && (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:scale-110 hover:bg-rose-600 hover:text-white"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}

              {ytUrl && (
                <a
                  href={ytUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="YouTube"
                  aria-label="YouTube"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:scale-110 hover:bg-red-600 hover:text-white"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              )}
            </div>

            <div className="pt-2">
              <span className="inline-block rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium text-slate-300">
                Cumplimiento SIC &amp; Ley 1581 Colombia
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-[11px] leading-relaxed text-slate-500">
          <strong>Aviso Operativo:</strong> Los rodajes aéreos con drones en territorio
          colombiano están sujetos a verificación de condiciones climáticas y autorizaciones de
          espacio aéreo según normativa aeronáutica vigente. Los costos publicados cuando están
          habilitados por el estudio corresponden a tarifas referenciales editables en COP.
        </div>
      </div>
    </footer>
  );
});
