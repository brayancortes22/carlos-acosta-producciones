import { Link } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const brandName = settings.brand_name || 'Carlos Acosta Producciones';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phone = settings.phone_display || '+57 319 231 63 21';

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#04060A]/95 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/assets/logo-carlos-acosta.webp"
            alt={brandName}
            className="h-9 w-auto object-contain"
          />
          <div className="text-xs text-slate-400">
            <p className="font-medium text-slate-200">{brandName}</p>
            <p>
              {email} · {phone}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <Link to="/privacidad" className="hover:text-[#38BDF8]">
            Política de Privacidad (Habeas Data)
          </Link>
          <Link to="/terminos" className="hover:text-[#38BDF8]">
            Términos y Condiciones
          </Link>
          <Link to="/admin" className="hover:text-[#38BDF8]">
            CMS Estudio
          </Link>
        </div>
      </div>
    </footer>
  );
}
