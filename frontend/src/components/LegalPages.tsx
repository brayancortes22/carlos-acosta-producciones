import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';

interface LegalPageProps {
  settings: SiteSettings;
  mode: 'privacy' | 'terms';
}

export function LegalPage({ settings, mode }: LegalPageProps) {
  const brand = settings.brand_name || 'Carlos Acosta Producciones';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phone = settings.phone_display || '+57 319 231 63 21';

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-6 pb-20 pt-28 text-[#C6D0DF]">
      <Link
        to="/"
        className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#E09F4B] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al estudio
      </Link>

      {mode === 'privacy' ? (
        <article className="curatorial-card space-y-5 rounded-2xl p-8">
          <h1 className="font-display text-3xl font-bold text-[#F4EFE6]">
            Política de Tratamiento de Datos Personales
          </h1>
          <p className="text-sm leading-relaxed text-[#C6D0DF]">
            En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de la
            República de Colombia, <strong>{brand}</strong>, representado por{' '}
            <strong>{settings.founder_name || 'Carlos Eduardo Acosta'}</strong>, informa que los
            datos suministrados en el formulario de agendamiento (nombre, correo, teléfono, empresa,
            fecha y locación del proyecto) se utilizan exclusivamente para coordinar producciones,
            emitir cotizaciones y responder solicitudes de servicio.
          </p>
          <h2 className="font-display text-lg font-bold text-[#F4EFE6]">
            Derechos ARCO del Titular
          </h2>
          <p className="text-sm leading-relaxed text-[#C6D0DF]">
            El titular podrá conocer, actualizar, rectificar o solicitar la supresión de sus datos en
            cualquier momento escribiendo al correo{' '}
            <a href={`mailto:${email}`} className="text-[#E09F4B] underline">
              {email}
            </a>{' '}
            o al teléfono {phone}. El registro conserva fecha, hora e IP únicamente como evidencia
            de autorización expresa.
          </p>
        </article>
      ) : (
        <article className="curatorial-card space-y-5 rounded-2xl p-8">
          <h1 className="font-display text-3xl font-bold text-[#F4EFE6]">
            Términos y Condiciones de Producción
          </h1>
          <p className="text-sm leading-relaxed text-[#C6D0DF]">
            Las reservas registradas en el portal de <strong>{brand}</strong> constituyen un bloqueo
            tentativo de agenda sujeto a confirmación técnica, verificación climática para vuelos
            con aeronaves no tripuladas (drones) y autorización de espacio aéreo según normativa
            aeronáutica vigente en Colombia.
          </p>
          <p className="text-sm leading-relaxed text-[#C6D0DF]">
            Los valores publicados cuando el estudio habilita visibilidad de precios corresponden a
            tarifas base referenciales en COP y pueden ajustarse según desplazamientos fuera de sede,
            horas adicionales de rodaje o requerimientos especiales de postproducción.
          </p>
        </article>
      )}
    </div>
  );
}
