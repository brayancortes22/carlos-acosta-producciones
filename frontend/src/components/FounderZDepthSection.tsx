import { useEffect, useMemo, useRef, useState } from 'react';
import type { PortfolioItem, SiteSettings } from '../types/studio';
import { buildDiveCases } from './about/aboutCases';
import { FounderBioStrip } from './about/FounderBioStrip';
import { FounderHeroStage, type DiveVisualPhase } from './about/FounderHeroStage';
import { LaptopDiveShowcase } from './about/LaptopDiveShowcase';

interface FounderZDepthSectionProps {
  settings: SiteSettings;
  portfolio: PortfolioItem[];
}

export function FounderZDepthSection({
  settings,
  portfolio,
}: FounderZDepthSectionProps) {
  const [phase, setPhase] = useState<DiveVisualPhase>('hero');
  const [caseIndex, setCaseIndex] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [isSwappingOut, setIsSwappingOut] = useState(false);

  const wordmarkRef = useRef<SVGSVGElement>(null);
  const timersRef = useRef<number[]>([]);
  const touchXRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const cases = useMemo(() => buildDiveCases(portfolio), [portfolio]);
  const founderName = settings.founder_name || 'Carlos Eduardo Acosta';
  const locationLabel = settings.location_label || 'Colombia · Cobertura Nacional';

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const schedule = (fn: () => void, ms: number) => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = window.setTimeout(fn, rm ? 0 : ms);
    timersRef.current.push(id);
  };

  const enterCaseMode = () => {
    if (phase !== 'hero') return;
    clearTimers();
    setPhase('diving');
    schedule(() => {
      setCaseIndex(0);
      setFlashKey((prev) => prev + 1);
      setPhase('case');
    }, 680);
  };

  const returnToHero = () => {
    if (phase !== 'case') return;
    clearTimers();
    setPhase('exiting');
    schedule(() => {
      setPhase('hero');
    }, 460);
  };

  const swapToIndex = (targetIdx: number) => {
    if (phase !== 'case' || isSwappingOut) return;
    clearTimers();
    setIsSwappingOut(true);
    schedule(() => {
      setCaseIndex(targetIdx);
      setFlashKey((prev) => prev + 1);
      setIsSwappingOut(false);
    }, 260);
  };

  const handlePrevCase = () => {
    if (caseIndex === 0) {
      returnToHero();
      return;
    }
    swapToIndex(caseIndex - 1);
  };

  const handleNextCase = () => {
    swapToIndex((caseIndex + 1) % cases.length);
  };

  const handleWordmarkParallax = (event: React.MouseEvent<HTMLDivElement>) => {
    if (phase !== 'hero' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    if (wordmarkRef.current) {
      wordmarkRef.current.style.transform = `translate3d(${(nx * -18).toFixed(1)}px, ${(ny * -10).toFixed(1)}px, 0)`;
    }
  };

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (phase === 'hero' && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      event.preventDefault();
      enterCaseMode();
      return;
    }
    if (phase === 'case') {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNextCase();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevCase();
      } else if (event.key === 'ArrowUp' || event.key === 'Escape') {
        event.preventDefault();
        returnToHero();
      }
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (phase !== 'case' || touchXRef.current === null) return;
    const dx = (event.changedTouches[0]?.clientX ?? touchXRef.current) - touchXRef.current;
    touchXRef.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) handleNextCase();
    else handlePrevCase();
  };

  const handleCaseWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (phase !== 'case' || Math.abs(event.deltaY) < 24) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 560) return;
    if (event.deltaY > 0 && caseIndex < cases.length - 1) {
      wheelLockRef.current = now;
      handleNextCase();
    } else if (event.deltaY < 0 && caseIndex > 0) {
      wheelLockRef.current = now;
      handlePrevCase();
    }
  };

  const showHero = phase === 'hero' || phase === 'diving' || phase === 'exiting';
  const showCase = phase === 'case' || phase === 'exiting';

  return (
    <section id="director" className="relative z-20 mx-auto max-w-7xl px-6 pb-10 pt-2 sm:pb-14">
      <div
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onWheel={handleCaseWheel}
        onMouseMove={handleWordmarkParallax}
        onMouseLeave={() => {
          if (wordmarkRef.current) wordmarkRef.current.style.transform = 'translate3d(0px, 0px, 0)';
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Escenario interactivo de Carlos Acosta y sus producciones"
        className={`ca-dive-stage relative overflow-hidden rounded-3xl border border-[#38BDF8]/25 shadow-[0_24px_64px_rgba(3,9,22,0.65)] focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
          phase === 'case' || phase === 'diving' ? 'is-case' : ''
        }`}
      >
        {showHero && (
          <FounderHeroStage
            settings={settings}
            founderName={founderName}
            locationLabel={locationLabel}
            phase={phase}
            wordmarkRef={wordmarkRef}
            onEnterCase={enterCaseMode}
          />
        )}

        {showCase && (
          <div className={phase === 'exiting' ? 'absolute inset-0 z-10' : ''}>
            <LaptopDiveShowcase
              cases={cases}
              activeIndex={caseIndex}
              flashKey={flashKey}
              isSwappingOut={isSwappingOut}
              isExitingToHero={phase === 'exiting'}
              onPrev={handlePrevCase}
              onNext={handleNextCase}
              onBackToHero={returnToHero}
            />
          </div>
        )}
      </div>

      <FounderBioStrip settings={settings} />
    </section>
  );
}
