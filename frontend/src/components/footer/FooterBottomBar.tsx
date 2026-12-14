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
          className="ca-rise"
          style={{ animationDelay: '0.64s' }}
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          title={facebookLabel || 'Facebook C.A Producciones'}
          className="ca-rise"
          style={{ animationDelay: '0.7s' }}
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
            className="ca-rise"
            style={{ animationDelay: '0.76s' }}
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
            className="ca-rise"
            style={{ animationDelay: '0.82s' }}
          >
            <Youtube className="h-5 w-5" />
          </a>
        )}
      </div>

      <nav className="ca-legal" aria-label="Legal">
        <Link to="/privacidad" className="ca-rise" style={{ animationDelay: '0.7s' }}>
          Política de Privacidad (Ley 1581)
        </Link>
        <Link to="/terminos" className="ca-rise" style={{ animationDelay: '0.78s' }}>
          Términos y Aviso Aéreo UAEAC
        </Link>
        <span className="ca-rise text-slate-400" style={{ animationDelay: '0.86s' }}>
          © 2026 {brandName} · Tarifas referenciales en COP
        </span>
      </nav>
    </div>
  );
}
