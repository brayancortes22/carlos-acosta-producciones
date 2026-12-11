import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Menu, X } from 'lucide-react';
import type { SiteSettings } from '../types/studio';

interface NavbarProps {
  settings: SiteSettings;
}

const NAV_LINKS = [
  { href: '#servicios-dron', label: 'Servicios 3D' },
  { href: '#director', label: 'Director' },
  { href: '#portafolio', label: 'Portafolio' },
  { href: '#tarifas', label: 'Inversión' },
  { href: '#agendar', label: 'Agendar' },
];

export function Navbar({ settings }: NavbarProps) {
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
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04060A]/88 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-gradient-to-b from-[#04060A]/85 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a
          href="#inicio"
          aria-label={brandName}
          className="flex items-center gap-3 focus-visible:outline-[#38BDF8]"
        >
          <img
            src="/assets/logo-carlos-acosta.webp"
            alt={brandName}
            width={912}
            height={653}
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#38BDF8]"
            >
              {item.label}
            </a>
          ))}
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
        <div className="border-t border-white/10 bg-[#04060A]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#38BDF8]"
              >
                {item.label}
              </a>
            ))}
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
}
