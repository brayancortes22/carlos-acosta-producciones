import { memo, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock, Menu, X } from 'lucide-react';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';

interface NavbarProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/quienes-somos', label: 'Quiénes Somos' },
  { to: '/agendar', label: 'Costos y Agenda' },
];

export const Navbar = memo(function Navbar({ settings }: NavbarProps) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = settings.brand_name || 'Carlos Acosta Producciones';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/15 bg-[#0A1222] py-3 shadow-[0_8px_24px_rgba(4,10,24,0.65)]'
          : 'bg-gradient-to-b from-[#0A1222]/92 via-[#0A1222]/60 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          aria-label={brandName}
          className="flex items-center gap-3 focus-visible:outline-[#38BDF8]"
        >
          <img
            src={assetUrl('/assets/logo-carlos-acosta.webp')}
            alt={brandName}
            width={912}
            height={653}
            className="h-11 w-auto object-contain sm:h-12"
          />
          <span className="hidden border-l border-white/15 pl-3 text-[11px] font-medium uppercase tracking-[0.2em] text-slate-300 lg:inline">
            Producción Audiovisual &amp; Drones
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active ? 'text-[#38BDF8]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#38BDF8]" />
                )}
              </Link>
            );
          })}
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-slate-100 transition hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/15"
          >
            <Lock className="h-3.5 w-3.5 text-[#38BDF8]" />
            CMS Estudio
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/15 bg-[#0C172E] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-medium ${
                    active ? 'text-[#38BDF8]' : 'text-slate-200 hover:text-[#38BDF8]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-4 py-2.5 text-sm font-medium text-white"
            >
              <Lock className="h-4 w-4 text-[#38BDF8]" />
              Ingresar al CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
});
