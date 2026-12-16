import { CalendarCheck2 } from 'lucide-react';
import {
  TIME_SLOT_LABELS,
  type ServiceItem,
  type SiteSettings,
} from '../types/studio';
import { buildWhatsAppUrl } from '../utils/format';
import { BookingConsentSubmit } from './booking/BookingConsentSubmit';
import { BookingOptionalFields } from './booking/BookingOptionalFields';
import { BookingSlotSelector } from './booking/BookingSlotSelector';
import { BookingSuccessCard } from './booking/BookingSuccessCard';
import { useBookingForm } from './booking/useBookingForm';

interface BookingSectionProps {
  services: ServiceItem[];
  settings: SiteSettings;
  preselectedServiceSlug: string;
  prefilledEmail?: string;
  prefilledBudget?: string;
  prefilledNotes?: string;
}

export function BookingSection({
  services,
  settings,
  preselectedServiceSlug,
  prefilledEmail,
  prefilledBudget,
  prefilledNotes,
}: BookingSectionProps) {
  const {
    fields,
    setters,
    isSlotBlocked,
    handleSubmit,
    submitting,
    errorMessage,
    booked,
    resetBooked,
  } = useBookingForm({
    services,
    preselectedServiceSlug,
    prefilledEmail,
    prefilledBudget,
    prefilledNotes,
  });

  const selectedServiceName =
    services.find((s) => s.slug === (booked?.serviceSlug ?? fields.serviceSlug))?.name ??
    fields.serviceSlug;

  const whatsappConfirmUrl = booked
    ? buildWhatsAppUrl(
        settings.whatsapp_number,
        `Hola Carlos, agendé una cita (#${booked.id}) para ${selectedServiceName} el ${booked.eventDate} (${TIME_SLOT_LABELS[booked.timeSlot]}). Soy ${booked.clientName}.`,
      )
    : '';

  return (
    <section
      id="agendar"
      className="relative z-20 mx-auto max-w-4xl px-6 pb-24 pt-10"
    >
      <div className="curatorial-card rounded-3xl p-6 sm:p-10">
        <div className="mb-7 max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
            <CalendarCheck2 className="h-4 w-4" />
            Reserva Directa
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#F4EFE6] sm:text-4xl">
            Agenda tu rodaje en menos de un minuto
          </h2>
          <p className="mt-2 text-sm text-[#C6D0DF]">
            Completa los 4 datos esenciales y verifica al instante la disponibilidad de la fecha.
          </p>
        </div>

        {booked ? (
          <BookingSuccessCard
            booked={booked}
            whatsappConfirmUrl={whatsappConfirmUrl}
            onBookAnother={resetBooked}
          />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            >
              <label htmlFor="website_url">Sitio web</label>
              <input
                id="website_url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="h-0 w-0 border-0 p-0"
                value={fields.websiteUrl}
                onChange={(e) => setters.setWebsiteUrl(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[#F4EFE6]">Nombre completo *</span>
                <input
                  id="clientName"
                  name="clientName"
                  required
                  value={fields.clientName}
                  onChange={(e) => setters.setClientName(e.target.value)}
                  placeholder="Tu nombre o representante"
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-3 text-[#F4EFE6]"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[#F4EFE6]">WhatsApp / Teléfono *</span>
                <input
                  id="clientPhone"
                  name="clientPhone"
                  required
                  value={fields.clientPhone}
                  onChange={(e) => setters.setClientPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-3 text-[#F4EFE6]"
                />
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[#F4EFE6]">Servicio requerido *</span>
                <select
                  id="serviceSlug"
                  name="serviceSlug"
                  value={fields.serviceSlug}
                  onChange={(e) => setters.setServiceSlug(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/95 px-4 py-3 text-[#F4EFE6]"
                >
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-[#F4EFE6]">Fecha tentativa *</span>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                  value={fields.eventDate}
                  onChange={(e) => setters.setEventDate(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-3 text-[#F4EFE6]"
                />
              </label>
            </div>

            <BookingSlotSelector
              selected={fields.timeSlot}
              isSlotBlocked={isSlotBlocked}
              onSelect={setters.setTimeSlot}
            />

            <BookingOptionalFields
              locationCity={fields.locationCity}
              clientEmail={fields.clientEmail}
              companyName={fields.companyName}
              budgetRange={fields.budgetRange}
              notes={fields.notes}
              onLocationCity={setters.setLocationCity}
              onClientEmail={setters.setClientEmail}
              onCompanyName={setters.setCompanyName}
              onBudgetRange={setters.setBudgetRange}
              onNotes={setters.setNotes}
            />

            <BookingConsentSubmit
              consentAccepted={fields.consentAccepted}
              onConsentChange={setters.setConsentAccepted}
              submitting={submitting}
              errorMessage={errorMessage}
            />
          </form>
        )}
      </div>
    </section>
  );
}
