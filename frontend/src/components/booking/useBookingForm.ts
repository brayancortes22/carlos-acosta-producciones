import { useEffect, useState } from 'react';
import { fetchSlotAvailability, submitAppointment } from '../../api/client';
import type { AppointmentItem, ServiceItem, TimeSlot } from '../../types/studio';

function defaultTomorrowIso(): string {
  return new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
}

interface UseBookingFormOptions {
  services: ServiceItem[];
  preselectedServiceSlug: string;
  prefilledEmail?: string;
  prefilledBudget?: string;
  prefilledNotes?: string;
}

export function useBookingForm({
  services,
  preselectedServiceSlug,
  prefilledEmail,
  prefilledBudget,
  prefilledNotes,
}: UseBookingFormOptions) {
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
    if (preselectedServiceSlug) setServiceSlug(preselectedServiceSlug);
  }, [preselectedServiceSlug]);

  useEffect(() => {
    if (prefilledEmail) setClientEmail(prefilledEmail);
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
        clientEmail: clientEmail.trim() || undefined,
        clientPhone,
        companyName: companyName.trim() || undefined,
        serviceSlug,
        eventDate,
        timeSlot,
        locationCity: locationCity.trim() || undefined,
        budgetRange: budgetRange.trim() || undefined,
        notes: notes.trim() || undefined,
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

  return {
    fields: {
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
      websiteUrl,
    },
    setters: {
      setClientName,
      setClientEmail,
      setClientPhone,
      setCompanyName,
      setServiceSlug,
      setEventDate,
      setTimeSlot,
      setLocationCity,
      setBudgetRange,
      setNotes,
      setConsentAccepted,
      setWebsiteUrl,
    },
    isSlotBlocked,
    handleSubmit,
    submitting,
    errorMessage,
    booked,
    resetBooked: () => setBooked(null),
  };
}
