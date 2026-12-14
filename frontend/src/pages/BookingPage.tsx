import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookingSection } from '../components/BookingSection';
import { BudgetCalculatorInteractive } from '../components/BudgetCalculatorInteractive';
import { PageAtmosphericHeader } from '../components/common/PageAtmosphericHeader';
import { PricingSection } from '../components/PricingSection';
import type { ServiceItem, SiteSettings } from '../types/studio';

interface BookingPageProps {
  services: ServiceItem[];
  settings: SiteSettings;
}

export function BookingPage({ services, settings }: BookingPageProps) {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('service') || services[0]?.slug || 'filmacion-drones';
  const initialEmail = searchParams.get('email') || '';
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [budgetText, setBudgetText] = useState('');
  const [budgetNotes, setBudgetNotes] = useState('');

  useEffect(() => {
    const paramSlug = searchParams.get('service');
    const paramEmail = searchParams.get('email');
    if (paramSlug) {
      setSelectedSlug(paramSlug);
      document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (paramEmail) {
      document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen">
      <PageAtmosphericHeader
        stageNumber="03"
        eyebrow="Tarifas Transparentes & Disponibilidad"
        title="Costos y"
        accentWord="Agendamiento"
        subtitle="Consulta el alcance de cada servicio, arma tu presupuesto combinado interactivo y bloquea tu franja de rodaje sin cruces horarios."
      />

      <PricingSection
        services={services}
        onSelectService={(slug) => {
          setSelectedSlug(slug);
          document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <BudgetCalculatorInteractive
        services={services}
        onApplyBudget={({ primaryServiceSlug, budgetText: nextBudget, detailsSummary }) => {
          setSelectedSlug(primaryServiceSlug);
          setBudgetText(nextBudget);
          setBudgetNotes(detailsSummary);
          document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <BookingSection
        services={services}
        settings={settings}
        preselectedServiceSlug={selectedSlug}
        prefilledEmail={initialEmail}
        prefilledBudget={budgetText}
        prefilledNotes={budgetNotes}
      />
    </div>
  );
}
