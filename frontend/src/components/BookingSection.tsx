import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck2, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { fetchSlotAvailability, submitAppointment } from '../api/client';
import {
  TIME_SLOT_LABELS,
  type AppointmentItem,
  type ServiceItem,
  type SiteSettings,
  type TimeSlot,
} from '../types/studio';
import { buildWhatsAppUrl } from '../utils/format';

interface BookingSectionProps {
  services: ServiceItem[];
  settings: SiteSettings;
  preselectedServiceSlug: string;
  prefilledEmail?: string;
  prefilledBudget?: string;
  prefilledNotes?: string;
}

const SLOTS: TimeSlot[] = ['manana', 'tarde', 'noche', 'jornada'];

function defaultTomorrowIso(): string {
  return new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
}

export function BookingSection({
  services,
  settings,
  preselectedServiceSlug,
  prefilledEmail,
  prefilledBudget,
  prefilledNotes,
}: BookingSectionProps) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState(prefilledEmail || '');
  const [clientPhone, setClientPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [serviceSlug, setServiceSlug] = useState(
    preselectedServiceSlug || services[0]?.slug || 'filmacion-drones',
  );
  const [eventDate, setEventDate] = useState(defaultTomorrowIso);
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('tarde');
  const [locationCity, setLocationCity] = useState('');
  const [budgetRange, setBudgetRange] = useState(prefilledBudget || '');
  const [notes, setNotes] = useState(prefilledNotes || '');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [occupiedSlots, setOccupiedSlots] = useState<TimeSlot[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [booked, setBooked] = useState<AppointmentItem | null>(null);

  useEffect(() => {
    if (preselectedServiceSlug) {
      setServiceSlug(preselectedServiceSlug);
    }
  }, [preselectedServiceSlug]);

  useEffect(() => {
    if (prefilledEmail) {
      setClientEmail(prefilledEmail);
    }
  }, [prefilledEmail]);

  useEffect(() => {
    if (prefilledBudget) setBudgetRange(prefilledBudget);
  }, [prefilledBudget]);

  useEffect(() => {
    if (prefilledNotes) setNotes(prefilledNotes);
  }, [prefilledNotes]);

  useEffect(() => {
    if (!eventDate) return;
    fetchSlotAvailability(eventDate)
      .then((res) => setOccupiedSlots(res.occupiedSlots))
      .catch(() => setOccupiedSlots([]));
  }, [eventDate]);

  const isSlotBlocked = (slot: TimeSlot): boolean => {
    if (occupiedSlots.includes('jornada')) return true;
    if (slot === 'jornada' && occupiedSlots.length > 0) return true;
    return occupiedSlots.includes(slot);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const { appointment } = await submitAppointment({
        clientName,
        clientEmail,
        clientPhone,
        companyName,
        serviceSlug,
        eventDate,
        timeSlot,
        locationCity,
        budgetRange,
        notes,
        consentAccepted,
        website_url: websiteUrl,
      });
      setBooked(appointment);
      setOccupiedSlots((prev) => [...prev, appointment.timeSlot]);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'No fue posible registrar la cita.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServiceName =
    services.find((s) => s.slug === (booked?.serviceSlug ?? serviceSlug))?.name ?? serviceSlug;

  const whatsappConfirmUrl = booked
    ? buildWhatsAppUrl(
        settings.whatsapp_number,
        `Hola Carlos, agendé una cita (#${booked.id}) para ${selectedServiceName} el ${booked.eventDate} (${TIME_SLOT_LABELS[booked.timeSlot]}) en ${booked.locationCity}. Soy ${booked.clientName}.`,
      )
    : '';

  return (
    <section
      id="agendar"
      className="relative z-20 mx-auto max-w-5xl px-6 pt-10 pb-24"
    >
      <div className="curatorial-card rounded-3xl p-6 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            <CalendarCheck2 className="h-3.5 w-3.5" />
            Agenda Online Anti-Choques
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Agenda tu rodaje, sesión o asesoría
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            El sistema bloquea en tiempo real los horarios ya reservados para evitar cruces de
            producción.
          </p>
        </div>

        {booked ? (
          <div className="rounded-2xl border border-emerald-400/35 bg-emerald-950/25 p-6 text-slate-100">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-emerald-400" />
              <div>
                <h3 className="font-display text-xl font-bold">
                  Solicitud registrada (#{booked.id})
                </h3>
                <p className="text-sm text-slate-300">
                  Bloque reservado para {booked.eventDate} · {TIME_SLOT_LABELS[booked.timeSlot]}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#04060A]"
              >
                <MessageCircle className="h-4 w-4" />
                Enviar confirmación por WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setBooked(null)}
                className="rounded-full border border-white/15 px-5 py-3 text-sm text-slate-200 hover:border-white/40"
              >
                Agendar otra fecha
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot invisible anti-bots */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-9999px',
                opacity: 0,
                pointerEvents: 'none',
              }}
            >
              <label htmlFor="website_url">Sitio web</label>
              <input
                id="website_url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Nombre completo *</span>
                <input
                  id="clientName"
                  name="clientName"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Tu nombre o representante"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Correo electrónico *</span>
                <input
                  id="clientEmail"
                  name="clientEmail"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">WhatsApp / Teléfono *</span>
                <input
                  id="clientPhone"
                  name="clientPhone"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Empresa / Marca</span>
                <input
                  id="companyName"
                  name="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Opcional"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Servicio requerido *</span>
                <select
                  id="serviceSlug"
                  name="serviceSlug"
                  value={serviceSlug}
                  onChange={(e) => setServiceSlug(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/90 px-4 py-3 text-white"
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Ciudad / Locación *</span>
                <input
                  id="locationCity"
                  name="locationCity"
                  required
                  value={locationCity}
                  onChange={(e) => setLocationCity(e.target.value)}
                  placeholder="Ej. Bogotá, Medellín, Villa de Leyva"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Fecha tentativa *</span>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-slate-200">Presupuesto estimado</span>
                <input
                  id="budgetRange"
                  name="budgetRange"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  placeholder="Ej. $500.000 - $1.500.000 COP"
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
                />
              </label>
            </div>

            <div>
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200">
                <Clock className="h-4 w-4 text-[#38BDF8]" />
                Franja horaria disponible *
              </span>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SLOTS.map((slot) => {
                  const blocked = isSlotBlocked(slot);
                  const active = timeSlot === slot && !blocked;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={blocked}
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl border px-4 py-3 text-left text-xs transition ${
                        blocked
                          ? 'cursor-not-allowed border-white/5 bg-white/[0.02] text-slate-500 line-through'
                          : active
                            ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                            : 'border-white/15 bg-[#04060A]/75 text-slate-300 hover:border-[#38BDF8]/50'
                      }`}
                    >
                      <span className="font-semibold block">{TIME_SLOT_LABELS[slot]}</span>
                      <span className="text-[11px] opacity-80">
                        {blocked ? 'Horario ocupado' : 'Disponible para rodaje'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-slate-200">Detalles del proyecto</span>
              <textarea
                id="bookingNotes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cuéntanos si necesitas tomas aéreas en interiores/exteriores, reels verticales, edición rápida, etc."
                className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-3 text-white"
              />
            </label>

            {/* Consentimiento Ley 1581 de 2012 Colombia — jamás premarcado */}
            <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs leading-relaxed text-slate-300">
              <input
                id="consentAccepted"
                name="consentAccepted"
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-[#04060A] accent-[#38BDF8]"
              />
              <span>
                Autorizo de manera previa, expresa e informada a Carlos Acosta Producciones para
                tratar mis datos personales con el fin de gestionar mi cita y cotización audiovisual,
                conforme a la{' '}
                <Link to="/privacidad" className="text-[#38BDF8] underline">
                  Política de Tratamiento de Datos (Ley 1581 de 2012)
                </Link>{' '}
                y los{' '}
                <Link to="/terminos" className="text-[#38BDF8] underline">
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
              className="w-full rounded-full bg-[#38BDF8] px-8 py-4 text-sm font-semibold text-[#04060A] transition hover:bg-[#7DD3FC] disabled:opacity-60"
            >
              {submitting ? 'Verificando disponibilidad y agendando…' : 'Confirmar Solicitud de Cita'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
