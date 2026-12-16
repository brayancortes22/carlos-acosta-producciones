import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterBottomBarProps {
  brandName: string;
  facebookLabel?: string;
  fbUrl: string;
  igUrl?: string;
  ytUrl?: string;
  waHref: string;
}

export function FooterBottomBar({
  brandName,
  facebookLabel,
  fbUrl,
  igUrl,
  ytUrl,
  waHref,
}: FooterBottomBarProps) {
  return (
    <div className="ca-footer-bottom">
      <div className="ca-socials">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp directo"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          title={facebookLabel || 'Facebook C.A Producciones'}
        >
          <Facebook className="h-5 w-5" />
        </a>
        {igUrl && (
          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        )}
        {ytUrl && (
          <a
            href={ytUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            title="YouTube"
          >
            <Youtube className="h-5 w-5" />
          </a>
        )}
      </div>

      <nav className="ca-legal" aria-label="Legal">
        <Link to="/privacidad">Política de Privacidad (Ley 1581)</Link>
        <Link to="/terminos">Términos y Aviso Aéreo UAEAC</Link>
        <span className="text-[#9E978B]">© 2026 {brandName} · Tarifas en COP</span>
      </nav>
    </div>
  );
}
