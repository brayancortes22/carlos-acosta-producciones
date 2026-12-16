import { Link } from 'react-router-dom';

interface BookingConsentSubmitProps {
  consentAccepted: boolean;
  onConsentChange: (accepted: boolean) => void;
  submitting: boolean;
  errorMessage: string | null;
}

export function BookingConsentSubmit({
  consentAccepted,
  onConsentChange,
  submitting,
  errorMessage,
}: BookingConsentSubmitProps) {
  return (
    <>
      <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-[#C6D0DF]">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg">
          <input
            id="consentAccepted"
            name="consentAccepted"
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => onConsentChange(e.target.checked)}
            className="h-5 w-5 rounded border-white/30 bg-[#0B121B] accent-[#E09F4B]"
          />
        </span>
        <span className="pt-1.5">
          Autorizo de manera previa, expresa e informada a Carlos Acosta Producciones para tratar
          mis datos con el fin de coordinar mi cita, conforme a la{' '}
          <Link to="/privacidad" className="inline-flex min-h-[44px] items-center text-[#E09F4B] underline">
            Política de Tratamiento de Datos (Ley 1581 de 2012)
          </Link>{' '}
          y los{' '}
          <Link to="/terminos" className="inline-flex min-h-[44px] items-center text-[#E09F4B] underline">
            Términos de Servicio
          </Link>
          .
        </span>
      </label>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#E09F4B] px-8 py-3.5 text-sm font-bold text-[#0B121B] transition hover:bg-[#EFC27F] disabled:opacity-60"
      >
        {submitting ? 'Verificando disponibilidad y agendando…' : 'Confirmar Solicitud de Cita'}
      </button>
    </>
  );
}
