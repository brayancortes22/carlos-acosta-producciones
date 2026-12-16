import { memo, useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Calendar, Menu, X } from 'lucide-react';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';

interface NavbarProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Portafolio' },
  { to: '/quienes-somos', label: 'Quiénes Somos' },
  { to: '/agendar', label: 'Tarifas y Agenda' },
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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const brandName = settings.brand_name || 'Carlos Acosta Producciones';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#F4EFE6]/12 bg-[#0B121B]/95 py-2.5 backdrop-blur-md shadow-[0_8px_24px_rgba(4,8,14,0.6)]'
          : 'bg-gradient-to-b from-[#0B121B]/90 via-[#0B121B]/55 to-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-3 rounded-lg py-1 pr-2"
        >
          <img
            src={assetUrl('/assets/logo-carlos-acosta-sm.webp')}
            alt={brandName}
            width={120}
            height={86}
            className="h-10 w-auto object-contain sm:h-11"
          />
          <span className="hidden text-xs font-medium text-[#C8C2B8] lg:inline">
            Cine Aéreo &amp; Fotografía · Colombia
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm font-medium transition-colors ${
                  active ? 'text-[#E09F4B]' : 'text-[#D4CDC2] hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-2 bottom-2 h-0.5 rounded-full bg-[#E09F4B]" />
                )}
              </Link>
            );
          })}
          <Link
            to="/agendar"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E09F4B]/60 bg-[#E09F4B]/12 px-5 py-2 text-sm font-semibold text-[#F4EFE6] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
          >
            <Calendar className="h-4 w-4 text-[#E09F4B]" />
            Agendar Cita
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-[#F4EFE6]/18 bg-[#131C28]/90 text-[#F4EFE6] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-[#F4EFE6]/12 bg-[#0F1722] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium ${
                    active
                      ? 'bg-[#E09F4B]/12 text-[#E09F4B]'
                      : 'text-[#F4EFE6] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/agendar"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#E09F4B] px-5 py-3 text-sm font-semibold text-[#0B121B]"
            >
              <Calendar className="h-4 w-4" />
              Agendar Cita
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
});
