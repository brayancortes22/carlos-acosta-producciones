import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/format';

interface WhatsAppFloatingCtaProps {
  whatsappNumber?: string;
}

export function WhatsAppFloatingCta({ whatsappNumber }: WhatsAppFloatingCtaProps) {
  const href = buildWhatsAppUrl(
    whatsappNumber,
    'Hola Carlos, vi tu portafolio y quiero cotizar una producción.',
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="Escribir por WhatsApp a Carlos Acosta Producciones"
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-[48px] min-w-[48px] items-center gap-2 rounded-full bg-[#E09F4B] px-4 py-3 text-sm font-semibold text-[#0B121B] shadow-[0_12px_30px_rgba(0,0,0,0.55)] transition hover:bg-[#EFC27F] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
