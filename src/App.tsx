import { useCallback, useRef, useState } from 'react';
import Header from './components/Header';
import HeroEnquiry from './components/HeroEnquiry';
import ServicesSection from './components/ServicesSection';
import HighlightsStatsSection from './components/HighlightsStatsSection';
import ExperienceGallery from './components/ExperienceGallery';
import PackagesSection from './components/PackagesSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Haircut');
  const [highlightTrigger, setHighlightTrigger] = useState<number>(0);

  const formCardRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToEnquiry = useCallback((serviceOption?: string) => {
    if (serviceOption) {
      setSelectedService(serviceOption);
    }
    setHighlightTrigger((prev) => prev + 1);

    const target = formCardRef.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0D0C]">
      <Header onBookClick={() => scrollToEnquiry()} />

      <main>
        <HeroEnquiry
          selectedService={selectedService}
          formCardRef={formCardRef}
          nameInputRef={nameInputRef}
          highlightTrigger={highlightTrigger}
        />

        <ServicesSection onSelectService={scrollToEnquiry} />

        <HighlightsStatsSection />

        <ExperienceGallery />

        <PackagesSection onSelectService={scrollToEnquiry} />

        <TestimonialsSection />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
